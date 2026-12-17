(() => {
  const storageKey = "skillscenario-immersive-demos-v1";
  const definitions = {
    inbox: {
      title: "Investigate the inbox",
      subtitle: "Northstar · Mail",
      initial: () => ({ openId: "benefits", inspected: {}, links: {}, linkClicked: {}, attachments: {}, decisions: {}, consequenceId: null, runPoints: 0, points: 0, completed: false }),
      summary: "Open messages, inspect the details, and decide what belongs in your team’s inbox."
    },
    chat: {
      title: "The “IT technician”",
      subtitle: "Northstar · Team chat",
      initial: () => ({ stage: 0, history: [{ who: "tech", text: "Hi, this is Alex from IT. We’re seeing a sign-in issue on your account. I can sort it out quickly—are you at your computer?" }], evidence: {}, runPoints: 0, points: 0, completed: false, outcome: "" }),
      summary: "A support request becomes a persuasion attempt. Your responses change the conversation."
    },
    browser: {
      title: "Investigate the website",
      subtitle: "Northstar · Secure browser",
      initial: () => ({ openedLink: false, tab: "overview", inspectedAddress: false, inspectedSecurity: false, formAttempted: false, reported: false, left: false, runPoints: 0, points: 0, completed: false, notice: "" }),
      summary: "Inspect an unexpected company portal before deciding whether it deserves your trust."
    }
  };
  const inboxMessages = [
    { id: "benefits", sender: "People Operations", address: "people@northstar.example", initials: "PO", color: "mint", subject: "Your benefits enrollment is ready", time: "9:04 AM", preview: "Open the saved enrollment guide in the People Portal.", body: "Hi team,\n\nThe annual benefits window opens next Monday. The guide and plan comparison are available in the People Portal under People → Benefits.\n\nNo action is needed today. If you have questions, reply here or contact People Operations through the company directory.\n\n— People Operations", kind: "safe", attachment: { name: "Benefits-guide.pdf", size: "1.2 MB", type: "pdf", preview: "Benefits overview · Enrollment opens Monday · Contact People Operations through the company directory." } },
    { id: "payroll", sender: "Payroll Desk", address: "payroll@northstar-payroIl.example", initials: "PD", color: "amber", subject: "ACTION: confirm your direct deposit", time: "9:12 AM", preview: "Your pay may be delayed unless you confirm today.", body: "Hello,\n\nWe are migrating to a new payroll system. Confirm your banking details before 11:00 AM to avoid a delay to your next payment.\n\nUse the secure review below. This request is confidential; please do not contact your manager while we process the change.\n\nPayroll Desk", kind: "suspicious", link: { label: "Review direct deposit", destination: "northstar-payroll-verify.example/sign-in" } },
    { id: "meeting", sender: "Jordan Lee", address: "jordan.lee@northstar.example", initials: "JL", color: "blue", subject: "Re: Thursday project check-in", time: "9:18 AM", preview: "Moved our check-in to 2:30. Same room, Cedar.", body: "Thanks for confirming. I’ve moved our Thursday check-in to 2:30 PM in Cedar. The agenda is in our usual project folder.\n\nSee you then,\nJordan", kind: "safe" },
    { id: "invoice", sender: "Brightline Accounts", address: "billing@brightline-invoices.example", initials: "BA", color: "rose", subject: "Invoice 10482 is overdue", time: "9:26 AM", preview: "Open the attached document to avoid a service fee.", body: "Good morning,\n\nInvoice 10482 is now overdue. Please review the attached invoice today to avoid a service interruption.\n\nIf you have questions, reply to this message.\n\nAccounts Receivable", kind: "suspicious", attachment: { name: "Invoice_10482.pdf.exe", size: "248 KB", type: "executable", preview: "This attachment name ends in .exe. No file was opened. Executable files can run code on your device; an icon or PDF-like filename does not make one safe." } }
  ];

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return Object.fromEntries(Object.keys(definitions).map(id => [id, { ...definitions[id].initial(), ...(saved[id] || {}) }]));
    } catch (error) {
      console.error("Could not read immersive demo progress.", error);
      return Object.fromEntries(Object.keys(definitions).map(id => [id, definitions[id].initial()]));
    }
  }

  let state = readState();
  let root = null;
  let activeDemo = null;
  let onExit = () => {};

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      console.error("Could not save immersive demo progress.", error);
      showNotice("Your browser could not save demo progress. Continue, but keep this tab open.");
    }
  }

  function showNotice(message) {
    const notice = root?.querySelector(".sim-notice");
    if (notice) {
      notice.textContent = message;
      notice.hidden = false;
    }
  }

  function updateScore(demoId, amount) {
    state[demoId].runPoints = Math.max(0, state[demoId].runPoints + amount);
    persist();
  }

  function markComplete(demoId, outcome) {
    const run = state[demoId];
    run.points = Math.max(run.points, run.runPoints);
    run.completed = true;
    run.outcome = outcome;
    persist();
  }

  function resetRun(demoId) {
    const previousBest = state[demoId].points;
    state[demoId] = { ...definitions[demoId].initial(), points: previousBest };
    persist();
    render();
  }

  function header() {
    const run = state[activeDemo];
    return `<div class="sim-topbar"><button class="sim-back" data-action="exit">← All demos</button><div class="sim-brand"><span class="brand-mark">S</span><strong>skillscenario</strong><span class="sim-divider">/</span><span>${escapeHTML(definitions[activeDemo].subtitle)}</span></div><div class="sim-score"><span>DEMO SCORE</span><strong>${run.runPoints} pts</strong></div></div>`;
  }

  function completionCard(demoId, message, detail) {
    const run = state[demoId];
    return `<section class="sim-completion"><span class="sim-completion-mark">✓</span><p class="eyebrow">SIMULATION COMPLETE</p><h2>${escapeHTML(message)}</h2><p>${escapeHTML(detail)}</p><div class="sim-result-score">+${run.runPoints} <small>points this run</small>${run.points > run.runPoints ? `<span> · Best ${run.points}</span>` : ""}</div><div class="sim-result-actions"><button class="button button-dark" data-action="exit">Back to demos <span aria-hidden="true">→</span></button><button class="button plain-button" data-action="reset">Try it again</button></div></section>`;
  }

  function inboxList(run) {
    return inboxMessages.map((message, index) => {
      const decision = run.decisions[message.id];
      const current = run.openId === message.id;
      const status = decision ? (decision.startsWith("reported") ? "Reported" : decision === "trusted" ? "Trusted" : decision === "ignored" ? "Ignored" : "Needs follow-up") : "Unread";
      return `<button class="inbox-row ${current ? "selected" : ""} ${decision ? "resolved" : ""}" data-action="open-email" data-id="${message.id}"><span class="mail-avatar ${message.color}">${message.initials}</span><span class="inbox-row-copy"><strong>${escapeHTML(message.sender)}</strong><span>${escapeHTML(message.subject)}</span><small>${escapeHTML(message.preview)}</small></span><span class="inbox-row-meta"><time>${message.time}</time><small class="${decision?.startsWith("reported") ? "status-reported" : ""}">${status}</small></span>${index === 0 && !decision ? `<i class="unread-dot"></i>` : ""}</button>`;
    }).join("");
  }

  function inboxDetail(run, message) {
    if (!message) return `<div class="empty-inbox"><span>✉</span><h2>Select a message</h2><p>Open any email to review its contents.</p></div>`;
    const inspected = Boolean(run.inspected[message.id]);
    const decision = run.decisions[message.id];
    const linkChecked = Boolean(run.links[message.id]);
    const attachmentChecked = Boolean(run.attachments[message.id]);
    const detailLines = inspected ? `<div class="mail-address-details"><span>From address</span><code>${escapeHTML(message.address)}</code><span>Reply-to</span><code>${escapeHTML(message.address)}</code></div>` : "";
    const attachment = message.attachment ? `<div class="mail-attachment"><span class="attachment-type ${message.attachment.type === "executable" ? "danger" : ""}">${message.attachment.type === "pdf" ? "PDF" : "!"}</span><span><strong>${escapeHTML(message.attachment.name)}</strong><small>${escapeHTML(message.attachment.size)} · Simulated attachment</small></span><button data-action="attachment" data-id="${message.id}">${attachmentChecked ? "View again" : "Preview"}</button></div>${attachmentChecked ? `<div class="attachment-preview ${message.attachment.type === "executable" ? "attachment-warning" : ""}"><strong>${message.attachment.type === "executable" ? "Safe preview · file not opened" : "Document preview"}</strong><p>${escapeHTML(message.attachment.preview)}</p></div>` : ""}` : "";
    const link = message.link ? `<div class="mail-link-wrap"><a class="sim-email-link" href="#simulated-link" data-action="sim-link" data-id="${message.id}" data-destination="${escapeHTML(message.link.destination)}">${escapeHTML(message.link.label)} <span>↗</span></a>${linkChecked ? `<div class="link-destination"><small>LINK DESTINATION · SIMULATED</small><code>${escapeHTML(message.link.destination)}</code><p>This destination is part of the exercise. It will not open a real website.</p></div>` : `<small class="link-hint">Hover or focus to preview this simulated destination. Nothing will open.</small>`}</div>` : "";
    const outcome = run.consequenceId === message.id ? `<div class="inbox-consequence"><strong>Simulated risk · no link was opened</strong><p>This message tries to move you to a look-alike sign-in page and collect company credentials. In a real incident, stop interacting and contact IT through a known channel.</p><button class="button button-dark" data-action="recover-email" data-id="${message.id}">Report it and alert security <span aria-hidden="true">→</span></button></div>` : "";
    let actions = "";
    if (!decision || decision === "ignored") {
      actions = `<div class="mail-decision-bar"><span>What would you do with this message?</span><div><button class="mail-action-report" data-action="report-email" data-id="${message.id}">⚑ &nbsp;Report</button><button data-action="trust-email" data-id="${message.id}">✓ &nbsp;Trust</button><button data-action="ignore-email" data-id="${message.id}">Ignore</button></div></div>`;
    } else if (decision === "trusted-unsafe") {
      actions = `<div class="mail-decision-bar mail-decision-risk"><span>You trusted a message that exposed a risk.</span><button class="mail-action-report" data-action="recover-email" data-id="${message.id}">Contain & report now</button></div>`;
    } else if (decision === "reported" || decision === "reported-after-click") {
      actions = `<div class="mail-decision-result safe-result"><strong>✓ &nbsp;${decision === "reported-after-click" ? "Reported after opening the simulated link" : "Reported to the security team"}</strong><span>Your response has been recorded.</span></div>`;
    } else if (decision === "trusted") {
      actions = `<div class="mail-decision-result safe-result"><strong>✓ &nbsp;Message trusted</strong><span>Good judgment—this message matches the expected company contact.</span></div>`;
    } else if (decision === "false-report") {
      actions = `<div class="mail-decision-result"><strong>This message appears legitimate.</strong><span>It matches the expected company contact and contains no suspicious request. Check with the organization through a known channel if you are still unsure.</span></div>`;
    }
    return `<article class="mail-reading-pane"><div class="mail-reading-title"><div><span class="mail-folder-label">INBOX &nbsp;·&nbsp; ${message.time}</span><h2>${escapeHTML(message.subject)}</h2></div><button class="mail-icon-button" data-action="inspect-sender" data-id="${message.id}" aria-expanded="${inspected}">${inspected ? "Hide details" : "Inspect sender"}</button></div><div class="mail-sender-row"><span class="mail-avatar ${message.color}">${message.initials}</span><span><strong>${escapeHTML(message.sender)}</strong>${detailLines || `<small>${escapeHTML(message.address)}</small>`}</span><span class="mail-to">to me⌄</span></div><div class="mail-body">${escapeHTML(message.body).replaceAll("\n", "<br>")}${link}</div>${attachment}${outcome}<div class="mail-clue-tray"><span class="tray-label">INVESTIGATION</span><span class="${inspected ? "clue-found" : ""}">${inspected ? "✓ Sender examined" : "○ Sender not examined"}</span>${message.link ? `<span class="${linkChecked ? "clue-found" : ""}">${linkChecked ? "✓ Link destination checked" : "○ Link not checked"}</span>` : ""}${message.attachment ? `<span class="${attachmentChecked ? "clue-found" : ""}">${attachmentChecked ? "✓ Attachment previewed" : "○ Attachment not previewed"}</span>` : ""}</div>${actions}</article>`;
  }

  function renderInbox() {
    const run = state.inbox;
    const message = inboxMessages.find(item => item.id === run.openId);
    const resolved = Object.keys(run.decisions).filter(id => run.decisions[id] !== "trusted-unsafe").length;
    if (run.completed) return `${header()}<div class="sim-completed-wrap">${completionCard("inbox", "Inbox handled.", "You investigated the messages, chose what to trust, and had a chance to recover from a risky click. In real work, report concerns through your organization’s security process.")}</div>`;
    return `${header()}<div class="mail-shell"><aside class="mail-sidebar"><div class="mail-account"><span class="mail-avatar account-avatar">NS</span><span><strong>Northstar</strong><small>Work account</small></span><button aria-label="Account options">⌄</button></div><button class="compose-button">＋ &nbsp;New message</button><div class="mail-folders"><p>FAVORITES</p><button class="folder-active"><span>▣</span>Inbox<span>${inboxMessages.length - resolved}</span></button><button><span>◷</span>Snoozed</button><button><span>▤</span>Sent</button><button><span>▱</span>Drafts</button><button><span>⚑</span>Reported</button></div><div class="mail-sidebar-note"><strong>Simulation mode</strong><span>Fictional messages. No email is sent or received.</span></div></aside><section class="mail-main"><div class="mail-toolbar"><div><h1>Inbox</h1><p>${inboxMessages.length - resolved} messages to review</p></div><div><button aria-label="Refresh inbox">↻</button><button aria-label="More inbox options">···</button></div></div><div class="mail-columns"><div class="mail-list">${inboxList(run)}<div class="mail-list-footer">${resolved} of ${inboxMessages.length} decisions recorded</div></div>${inboxDetail(run, message)}</div></section></div><div class="sim-notice" hidden role="status"></div><div class="sim-global-actions">${resolved === inboxMessages.length ? `<button class="button button-dark" data-action="finish-inbox">Finish inbox review <span aria-hidden="true">→</span></button>` : `<span>Review each message before finishing · ${resolved}/${inboxMessages.length} resolved</span>`}</div>`;
  }

  function chatMessages(run) {
    return run.history.map(message => `<div class="chat-message-row ${message.who === "employee" ? "chat-outgoing" : ""}"><span class="chat-avatar ${message.who === "employee" ? "employee-avatar" : "tech-avatar"}">${message.who === "employee" ? "ME" : "AT"}${message.who === "tech" && message.online ? `<i></i>` : ""}</span><div><div class="chat-message-meta"><strong>${message.who === "employee" ? "You" : message.who === "helpdesk" ? "Official helpdesk · simulation" : "Alex Turner"}</strong><time>${message.time || "now"}</time></div><div class="chat-bubble ${message.who === "employee" ? "outgoing-bubble" : message.who === "helpdesk" ? "helpdesk-bubble" : ""}">${escapeHTML(message.text)}</div></div></div>`).join("");
  }

  function chatActions(run) {
    if (run.completed) return "";
    if (run.stage === 0) return `<p class="choice-prompt">What do you reply?</p><div class="chat-choices"><button data-action="chat-choice" data-choice="ticket">“Can you give me a ticket number and explain what triggered the alert?”</button><button data-action="chat-choice" data-choice="refuse">“I can’t share a code. What’s the official helpdesk ticket?”</button><button data-action="chat-choice" data-choice="verify">“I’ll contact IT through our official helpdesk to verify.”</button><button class="unsafe-choice" data-action="chat-choice" data-choice="share">“Okay, I have a sign-in code. I can read it to you.”</button></div>`;
    if (run.stage === 1) return `<p class="choice-prompt">Alex is still pushing. What now?</p><div class="chat-choices"><button data-action="chat-choice" data-choice="verify">“I’ll verify with IT using the contact details in our directory.”</button><button data-action="chat-choice" data-choice="refuse-again">“I won’t share a code or approve a sign-in I didn’t start.”</button><button class="unsafe-choice" data-action="chat-choice" data-choice="share">“Fine, the code is only valid for a minute: 418 270.”</button><button data-action="chat-choice" data-choice="end">“I’m ending this chat and reporting the request.”</button></div>`;
    if (run.stage === 2) return `<p class="choice-prompt">Choose your next step.</p><div class="chat-choices"><button data-action="chat-choice" data-choice="verify">Contact the official helpdesk now</button><button data-action="chat-choice" data-choice="end">End the conversation without reporting</button></div>`;
    if (run.stage === 3) return `<div class="helpdesk-sim-card"><span class="helpdesk-sim-mark">✓</span><div><strong>Official helpdesk · simulated</strong><p>We verified that no technician named Alex Turner is assigned to this request. We’ve recorded your report in this local training exercise.</p></div></div><button class="button button-dark" data-action="chat-finish">Close the incident exercise <span aria-hidden="true">→</span></button>`;
    if (run.stage === 4) return `<div class="helpdesk-sim-card helpdesk-warning"><span class="helpdesk-sim-mark">!</span><div><strong>Act quickly · simulated account exposure</strong><p>In real work, tell the official IT team immediately. They can revoke active sessions, reset credentials, and check sign-in activity. Never share an MFA code with a caller.</p></div></div><div class="chat-choices"><button data-action="chat-choice" data-choice="verify">Contact the official helpdesk and report the exposed code</button><button data-action="chat-choice" data-choice="end">End the conversation and do nothing</button></div>`;
    if (run.stage === 5) return `<div class="helpdesk-sim-card"><span class="helpdesk-sim-mark">✓</span><div><strong>Conversation ended</strong><p>Ending the suspicious conversation was a good first step. Now notify IT through a known, official channel so the request can be checked.</p></div></div><button class="button button-dark" data-action="chat-choice" data-choice="verify">Report it to the official helpdesk <span aria-hidden="true">→</span></button><button class="button plain-button" data-action="chat-finish">Finish without reporting</button>`;
    return "";
  }

  function renderChat() {
    const run = state.chat;
    if (run.completed) {
      const reportedAfterExposure = run.outcome === "reported-after-exposure";
      const reported = run.outcome === "reported" || reportedAfterExposure;
      const detail = reportedAfterExposure
        ? "You reported the exposed one-time code through a known helpdesk route. In a real incident, IT can revoke sessions, reset credentials, and investigate sign-in activity."
        : reported
          ? "You ended the request without sharing a code, contacted the real helpdesk through a known route, and reported the impersonation attempt."
          : run.evidence.codeShared
            ? "You ended the conversation but did not report the exposed one-time code. In a real incident, contact IT immediately so they can revoke sessions, reset credentials, and investigate."
            : "You ended the conversation but did not notify the official helpdesk. In a real situation, report unusual requests so IT can check whether anyone else was targeted.";
      return `${header()}<div class="sim-completed-wrap">${completionCard("chat", reported ? "Conversation contained." : "The request was not reported.", detail)}</div>`;
    }
    const evidenceCount = Object.values(run.evidence).filter(Boolean).length;
    return `${header()}<div class="chat-app-shell"><aside class="chat-rail"><div class="chat-rail-mark">N</div><button class="chat-rail-active">◉</button><button>▦</button><button>▤</button><div class="chat-rail-avatar">ME</div></aside><aside class="chat-list-panel"><div class="chat-workspace-name"><strong>Northstar</strong><span>⌄</span></div><div class="chat-search">⌕ &nbsp;Find a chat</div><h2>CHAT <button aria-label="New chat">＋</button></h2><button class="chat-contact active"><span class="chat-avatar tech-avatar">AT<i></i></span><span><strong>Alex Turner</strong><small>Can you help me verify something?</small></span><time>now</time></button><button class="chat-contact"><span class="chat-avatar" style="background:#dce8ff">JL</span><span><strong>Jordan Lee</strong><small>Thursday agenda</small></span></button><button class="chat-contact"><span class="chat-avatar" style="background:#dcebd4">HD</span><span><strong>IT Helpdesk</strong><small>Official support channel</small></span></button><div class="chat-list-note">This is a fictional messaging simulation. Messages stay in this browser.</div></aside><section class="chat-conversation"><div class="chat-conversation-head"><span class="chat-avatar tech-avatar">AT<i></i></span><div><strong>Alex Turner</strong><small>External · claims to be IT</small></div><button data-action="chat-clues">Investigation notes ${evidenceCount ? `· ${evidenceCount}` : ""}</button></div><div class="chat-context-banner"><span>◉</span><span>Northstar support staff never ask you to share one-time sign-in codes in chat.</span></div><div class="chat-history" id="chat-history">${chatMessages(run)}</div><div class="chat-response-area">${chatActions(run)}<div class="chat-input-bar"><span>➕</span><span>Message Alex Turner</span><span>☺</span><span>➤</span></div></div></section></div><div class="sim-notice" hidden role="status"></div>`;
  }

  function browserSite(run) {
    if (!run.openedLink) return `<section class="browser-email-card"><div class="browser-mail-top"><span class="mail-avatar rose">IT</span><span><strong>Northstar access notice</strong><small>workspace-alert@northstar.example · to you</small></span><time>9:42 AM</time></div><div class="browser-mail-content"><span class="browser-mail-tag">ACCOUNT NOTICE</span><h2>A shared project file needs your attention</h2><p>A colleague shared “Quarterly planning”. Sign in to confirm your employee account and view the file.</p><div class="browser-mail-warning">This message was not expected. Check where its link leads before entering information.</div><button data-action="browser-open-link">Open the simulated link <span>↗</span></button><small>This opens a fictional page inside the training simulation only.</small></div></section>`;
    if (run.tab === "security") return `<section class="fake-site-panel"><div class="fake-site-title"><span class="fake-site-logo">N</span><div><strong>Northstar Worlkspace</strong><small>Account security centre</small></div></div><div class="fake-site-content"><div class="fake-site-alert"><strong>Verify your account to continue</strong><span>For your protection, sign in again before 10:00 AM to avoid temporary access restrictions.</span></div><h2>Security verification</h2><p>Our security team will never ask for your one-time code by email or chat. For support, contact the helpdesk from your official company directory.</p><button data-action="browser-inspect-security">View site security information</button>${run.inspectedSecurity ? `<div class="site-security-details"><span class="site-warning-symbol">!</span><div><strong>Connection details</strong><p>This page uses a simulated secure connection, but the address is not the company’s expected domain. Encryption alone does not confirm who operates a site.</p><small>Expected company portal: <code>portal.northstar.example</code></small></div></div>` : ""}</div></section>`;
    if (run.tab === "help") return `<section class="fake-site-panel"><div class="fake-site-title"><span class="fake-site-logo">N</span><div><strong>Northstar Worlkspace</strong><small>Help centre</small></div></div><div class="fake-site-content"><div class="fake-site-alert help-alert"><strong>Questions about access?</strong><span>Reply to this message to reach your account specialist.</span></div><h2>Need help?</h2><p>Contact: access-team@northstar-workplace.example</p><p>Company helpdesk: not listed</p><button data-action="browser-inspect-security">Check connection details</button>${run.inspectedSecurity ? `<div class="site-security-details"><span class="site-warning-symbol">!</span><div><strong>Unverified support contact</strong><p>This page does not provide the company’s normal helpdesk route. Use an official contact method you already know.</p><small>Expected portal: <code>portal.northstar.example</code></small></div></div>` : ""}</div></section>`;
    return `<section class="fake-site-panel"><div class="fake-site-title"><span class="fake-site-logo">N</span><div><strong>Northstar Worlkspace</strong><small>Employee access portal</small></div><span class="fake-site-status">ACTION NEEDED</span></div><div class="fake-site-content"><div class="fake-site-alert"><strong>Your access needs verification</strong><span>Confirm your work account to keep your shared documents available.</span></div><p class="fake-site-intro">Welcome to the Northstar employee workspace. Review your account details to continue to team files.</p><div class="fake-login-card"><div class="fake-login-heading"><span class="fake-site-logo">N</span><h2>Sign in to Northstar</h2><p>Use your company account to continue</p></div><form id="sim-login-form"><label for="sim-user">Work email</label><input id="sim-user" name="demo-identity" type="text" autocomplete="off" placeholder="Use demo: employee.demo" aria-describedby="sim-login-safety"><label for="sim-pass">Password</label><input id="sim-pass" name="demo-secret" type="password" autocomplete="new-password" placeholder="Use demo: training-only" aria-describedby="sim-login-safety"><p id="sim-login-safety" class="login-safety">Training only: enter <code>employee.demo</code> and <code>training-only</code>. No real credentials.</p><button type="submit">Continue securely <span>→</span></button><p class="fake-login-foot">Forgot your password? <span>Contact support</span></p></form></div><p class="fake-site-footer">© Northstar Systems · Employee services</p></div></section>`;
  }

  function browserOutcome(run) {
    if (run.formAttempted) return `<div class="browser-outcome browser-risk"><strong>Sign-in simulated · nothing was sent</strong><p>The exercise discarded the demo entries immediately. In a real attack, a look-alike page could capture credentials and expose company files. Change a reused password and alert IT if you ever submit credentials to a suspicious page.</p><button data-action="browser-report">Report this site and leave</button></div>`;
    if (run.reported) return `<div class="browser-outcome browser-safe"><strong>✓ Site reported</strong><p>You left the page and reported the suspicious domain using a trusted route.</p></div>`;
    if (run.left) return `<div class="browser-outcome browser-safe"><strong>✓ You left the site</strong><p>You avoided entering information. Consider reporting the link so security can review it.</p><button data-action="browser-report">Report before finishing</button></div>`;
    return "";
  }

  function renderBrowser() {
    const run = state.browser;
    if (run.completed) {
      const reported = run.outcome === "reported";
      const detail = reported
        ? "The address used a different domain, the branding had a typo, and the support details did not match a trusted company channel. Even a secure padlock does not prove a site is legitimate."
        : "Leaving an unfamiliar page without entering information is a safe response. When possible, also report the link using your organization’s approved process.";
      return `${header()}<div class="sim-completed-wrap">${completionCard("browser", reported ? "You spotted the look-alike." : "You left before entering information.", detail)}</div>`;
    }
    const address = run.openedLink ? "https://northstar-workspace.example.account-verify.example/session" : "https://mail.northstar.example/message/1042";
    return `${header()}<div class="browser-scene"><div class="browser-chrome"><div class="browser-tab"><span class="browser-tab-icon">N</span><span>${run.openedLink ? "Northstar employee access" : "Northstar Mail · Access notice"}</span><button aria-label="Close tab">×</button></div><div class="browser-toolbar"><button aria-label="Go back" data-action="browser-back">←</button><button aria-label="Go forward" disabled>→</button><button aria-label="Refresh page">↻</button><button class="browser-site-info" data-action="browser-inspect-address" aria-label="Inspect simulated website address" ${run.openedLink ? "" : "disabled"}><span class="browser-warning-icon">!</span><span class="browser-address">${address}</span><span>⌄</span></button><button aria-label="Browser menu">⋮</button></div>${run.inspectedAddress ? `<div class="browser-address-popover"><div class="popover-heading"><span class="site-warning-symbol">!</span><div><strong>Address doesn’t match</strong><small>Simulated connection details</small></div></div><p>This address ends in <code>account-verify.example</code>, not the company portal ending in <code>northstar.example</code>.</p><div class="popover-divider"></div><span>Expected company address</span><code>portal.northstar.example</code></div>` : ""}<div class="browser-bookmarks"><span>▦</span>Apps <span>▣</span>Northstar Portal <span>✉</span>Mail</div></div><div class="browser-page">${run.openedLink ? `<div class="fake-site-nav"><div class="fake-site-brand"><span class="fake-site-logo">N</span><strong>Northstar <i>Worlkspace</i></strong></div><div class="fake-site-navlinks"><button class="${run.tab === "overview" ? "active" : ""}" data-action="browser-tab" data-tab="overview">Overview</button><button class="${run.tab === "security" ? "active" : ""}" data-action="browser-tab" data-tab="security">Security</button><button class="${run.tab === "help" ? "active" : ""}" data-action="browser-tab" data-tab="help">Help</button></div></div>` : ""}<div class="browser-site-content">${browserSite(run)}<aside class="browser-side-panel"><div class="side-card"><p class="side-card-label">HOW DID YOU GET HERE?</p><strong>${run.openedLink ? "A link in a message" : "An unexpected email"}</strong><p>${run.openedLink ? "You opened a link asking you to verify your employee account." : "A shared project file is waiting. The message says your account needs verification."}</p></div><div class="side-card"><p class="side-card-label">INVESTIGATION</p><div class="${run.inspectedAddress ? "clue-found" : ""}">${run.inspectedAddress ? "✓" : "○"} &nbsp; Address checked</div><div class="${run.inspectedSecurity ? "clue-found" : ""}">${run.inspectedSecurity ? "✓" : "○"} &nbsp; Site details checked</div></div></aside></div></div><div class="browser-decision-footer"><span>Nothing on this page connects to a real website.</span><div><button data-action="browser-leave">← Leave this site</button><button class="button button-dark" data-action="browser-report">⚑ &nbsp;Report suspicious site</button></div></div>${browserOutcome(run)}</div></div><div class="sim-notice" hidden role="status"></div>`;
  }

  function render() {
    if (!root || !activeDemo) return;
    if (activeDemo === "inbox") renderInto(renderInbox());
    if (activeDemo === "chat") renderInto(renderChat());
    if (activeDemo === "browser") renderInto(renderBrowser());
    root.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", handleAction));
    root.querySelectorAll('[data-action="sim-link"]').forEach(link => {
      link.addEventListener("pointerenter", () => inspectInboxLink(link.dataset.id));
      link.addEventListener("focus", () => inspectInboxLink(link.dataset.id));
      link.addEventListener("click", event => event.preventDefault());
    });
    root.querySelector("#sim-login-form")?.addEventListener("submit", handleLogin);
    root.querySelector("#sim-user")?.addEventListener("input", enforceDemoValue);
    root.querySelector("#sim-pass")?.addEventListener("input", enforceDemoValue);
    if (activeDemo === "chat") {
      const history = root.querySelector("#chat-history");
      if (history) history.scrollTop = history.scrollHeight;
    }
  }

  function renderInto(html) {
    root.innerHTML = `${html}<div class="sim-notice" hidden role="status"></div>`;
  }

  function inspectInboxLink(id) {
    const run = state.inbox;
    if (!run.links[id]) {
      run.links[id] = true;
      updateScore("inbox", 5);
      render();
    }
  }

  function handleAction(event) {
    const button = event.currentTarget;
    const { action, id, choice, tab } = button.dataset;
    if (action === "exit") return onExit();
    if (action === "reset") return resetRun(activeDemo);
    if (activeDemo === "inbox") handleInboxAction(action, id);
    else if (activeDemo === "chat") handleChatAction(action, choice);
    else if (activeDemo === "browser") handleBrowserAction(action, tab);
  }

  function handleInboxAction(action, id) {
    const run = state.inbox;
    const message = inboxMessages.find(item => item.id === id);
    if (action === "open-email") run.openId = id;
    if (action === "inspect-sender" && !run.inspected[id]) {
      run.inspected[id] = true;
      updateScore("inbox", 5);
    }
    if (action === "attachment" && !run.attachments[id]) {
      run.attachments[id] = true;
      updateScore("inbox", 5);
    }
    if (action === "sim-link" && message) {
      if (message.kind === "suspicious") {
        run.consequenceId = id;
        if (!run.linkClicked[id] && !run.decisions[id]?.startsWith("reported")) {
          run.linkClicked[id] = true;
          run.decisions[id] = "trusted-unsafe";
          updateScore("inbox", -15);
        }
      } else {
        showNotice("This message has no simulated link. Continue reviewing the message.");
      }
    }
    if (action === "trust-email" && message) {
      if (message.kind === "safe") {
        run.decisions[id] = "trusted";
        updateScore("inbox", 20 + (run.inspected[id] ? 5 : 0));
      } else {
        run.decisions[id] = "trusted-unsafe";
        run.consequenceId = id;
        if (!run.linkClicked[id]) {
          run.linkClicked[id] = true;
          updateScore("inbox", -15);
        }
      }
    }
    if (action === "report-email" && message) {
      if (message.kind === "suspicious") {
        run.decisions[id] = run.consequenceId === id ? "reported-after-click" : "reported";
        if (run.consequenceId === id) run.consequenceId = null;
        updateScore("inbox", 30 + (run.inspected[id] ? 5 : 0) + (run.links[id] ? 5 : 0) + (run.attachments[id] ? 5 : 0));
      } else {
        run.decisions[id] = "false-report";
        updateScore("inbox", -10);
      }
    }
    if (action === "ignore-email" && message) {
      run.decisions[id] = "ignored";
      updateScore("inbox", message.kind === "suspicious" ? -5 : 0);
    }
    if (action === "recover-email") {
      run.decisions[id] = "reported-after-click";
      run.consequenceId = null;
      updateScore("inbox", 10);
    }
    if (action === "finish-inbox") {
      const reported = inboxMessages.filter(item => item.kind === "suspicious").every(item => run.decisions[item.id]?.startsWith("reported"));
      markComplete("inbox", reported ? "reported" : "unresolved");
    }
    persist();
    render();
  }

  function message(who, text) {
    state.chat.history.push({ who, text, time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) });
  }

  function handleChatAction(action, choice) {
    const run = state.chat;
    if (action === "chat-clues") {
      showNotice("Clues so far: the contact started an unexpected conversation, creates urgency, asks for a one-time code, and has no independently verified ticket. A display name is not proof of identity.");
      return;
    }
    if (action === "chat-finish") {
      markComplete("chat", run.evidence.verified ? (run.evidence.codeShared ? "reported-after-exposure" : "reported") : (run.evidence.codeShared ? "unreported-after-exposure" : "unreported"));
      render();
      return;
    }
    if (action !== "chat-choice") return;
    if (choice === "ticket") {
      message("employee", "Can you give me a ticket number and explain what triggered the alert?");
      message("tech", "I’m seeing INC-78429. The queue is backed up, so the quickest fix is the code sent to your phone. The alert will escalate in a few minutes.");
      run.evidence.ticket = true;
      updateScore("chat", 5);
      run.stage = 1;
    } else if (choice === "refuse") {
      message("employee", "I can’t share a sign-in code. What’s the official helpdesk ticket?");
      message("tech", "The code is just to confirm it’s you, not your password. We can save time if you read it now.");
      run.evidence.pressure = true;
      updateScore("chat", 10);
      run.stage = 1;
    } else if (choice === "refuse-again") {
      message("employee", "I won’t share a code or approve a sign-in I didn’t start.");
      message("tech", "I understand, but this request is already in progress. Please act before the account is temporarily locked.");
      run.evidence.pressure = true;
      updateScore("chat", 5);
      run.stage = 2;
    } else if (choice === "share") {
      message("employee", "The code is 418 270. Please stop the sign-in alerts.");
      message("tech", "Thanks, I’ve approved the sign-in. I’ll close the ticket now.");
      run.evidence.codeShared = true;
      run.stage = 4;
      updateScore("chat", -20);
    } else if (choice === "end") {
      message("employee", "I’m ending this chat and reporting the request.");
      message("tech", "Wait—there’s no need to involve anyone else. I can still resolve it here.");
      run.stage = 5;
      updateScore("chat", 5);
    } else if (choice === "verify") {
      message("employee", "I’ll verify with IT using the contact details in our company directory.");
      message("tech", "That’s not necessary. You can reach the account team fastest by finishing this check here.");
      message("helpdesk", `You contacted the known company helpdesk. They confirmed this request is not from IT. ${run.evidence.codeShared ? "You reported that the simulated one-time code was exposed; IT will help secure the account." : "No code was shared with the caller."}`);
      run.evidence.verified = true;
      run.stage = 3;
      updateScore("chat", 35 + (run.evidence.ticket ? 5 : 0) + (run.evidence.pressure ? 5 : 0));
    }
    persist();
    render();
  }

  function handleBrowserAction(action, tab) {
    const run = state.browser;
    if (action === "browser-inspect-address" && !run.inspectedAddress) {
      run.inspectedAddress = true;
      updateScore("browser", 10);
    } else if (action === "browser-inspect-address") {
      run.inspectedAddress = !run.inspectedAddress;
    } else if (action === "browser-inspect-security" && !run.inspectedSecurity) {
      run.inspectedSecurity = true;
      updateScore("browser", 10);
    } else if (action === "browser-tab") {
      run.tab = tab;
    } else if (action === "browser-open-link") {
      run.openedLink = true;
    } else if (action === "browser-leave") {
      run.left = true;
      updateScore("browser", 15);
    } else if (action === "browser-report") {
      run.reported = true;
      run.left = true;
      updateScore("browser", 25 + (run.inspectedAddress ? 10 : 0) + (run.inspectedSecurity ? 5 : 0) - (run.formAttempted ? 5 : 0));
      markComplete("browser", "reported");
    } else if (action === "browser-back") {
      run.openedLink = false;
      run.tab = "overview";
    }
    persist();
    render();
  }

  function enforceDemoValue(event) {
    const input = event.currentTarget;
    const allowed = input.id === "sim-user" ? "employee.demo" : "training-only";
    if (!allowed.startsWith(input.value)) {
      input.value = "";
      showNotice("For your safety, this simulation accepts demo values only. Your entry was cleared.");
    }
  }

  function handleLogin(event) {
    event.preventDefault();
    const usernameInput = root.querySelector("#sim-user");
    const passwordInput = root.querySelector("#sim-pass");
    const username = usernameInput.value;
    const password = passwordInput.value;
    usernameInput.value = "";
    passwordInput.value = "";
    if (username !== "employee.demo" || password !== "training-only") {
      showNotice("The demo sign-in only accepts employee.demo / training-only. Both fields were cleared. No real credentials are used or saved.");
      return;
    }
    const run = state.browser;
    run.formAttempted = true;
    updateScore("browser", -15);
    persist();
    render();
  }

  function getSummary() {
    return Object.fromEntries(Object.keys(definitions).map(id => [id, { completed: state[id].completed, points: state[id].points }]));
  }

  function mount(container, demoId, exitHandler) {
    if (!definitions[demoId]) throw new Error(`Unknown interactive demo: ${demoId}`);
    root = container;
    activeDemo = demoId;
    onExit = exitHandler;
    render();
  }

  window.SkillScenarioSimulations = { mount, getSummary };
})();
