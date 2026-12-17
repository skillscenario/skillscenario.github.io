const categories = [
  { id: "phishing", name: "Phishing & suspicious email", short: "Phishing & email", icon: "✉", color: "icon-lilac", hint: "Spot the telltale signs" },
  { id: "passwords", name: "Passwords & account security", short: "Passwords & accounts", icon: "⌑", color: "icon-blue", hint: "Protect every login" },
  { id: "social", name: "Social engineering", short: "Social engineering", icon: "♧", color: "icon-peach", hint: "Verify before you trust" },
  { id: "browsing", name: "Safe browsing & suspicious links", short: "Safe browsing", icon: "↗", color: "icon-yellow", hint: "Navigate with care" },
  { id: "data", name: "Data protection & privacy", short: "Data protection", icon: "▤", color: "icon-green", hint: "Handle information safely" },
  { id: "devices", name: "Device & workplace security", short: "Devices & workplace", icon: "▣", color: "icon-lilac", hint: "Keep your workspace secure" }
];

const scenarios = [
  { id: 1, category: "phishing", type: "email", title: "The payroll update", scene: "A message arrives just before payday. It says your direct-deposit details need to be confirmed today.", prompt: "What is the safest next step?", email: { from: "Payroll Support <payroll@northstar-payroIl.com>", to: "You", subject: "Urgent: confirm your direct deposit", body: "We are updating our payroll system. Confirm your banking details within 2 hours or your next payment may be delayed.", link: "northstar-payroIl.com/confirm" }, clues: ["The sender uses a look-alike domain: the second “l” in payroIl is a capital I.", "The message creates urgency and asks for sensitive banking details.", "Verify through a known company payroll channel instead of using this link."], options: [{ id: "report", text: "Report it through the company’s phishing process and check with payroll using a known contact." }, { id: "click", text: "Open the link because the message mentions your upcoming pay." }, { id: "reply", text: "Reply and ask the sender to confirm your employee number." }], correct: "report", explanation: "Payroll details are sensitive, and urgency is a common pressure tactic. Report the message and verify any real payroll change through a trusted channel you already know." },
  { id: 2, category: "phishing", type: "email", title: "A shared document from a client", scene: "A regular client supposedly shared a contract. The email looks familiar, but the sign-in page is unexpected.", prompt: "How do you check the request safely?", email: { from: "Maya Chen <maya.chen@client-fileshare.net>", to: "You", subject: "Shared: Q3 contract final", body: "Please sign in to view the latest copy. This link will expire in 30 minutes.", link: "client-fileshare.net/open/contract" }, clues: ["The sender domain differs from the client’s normal email domain.", "An unexpected sign-in page could be collecting your work credentials.", "Contact the client through the email address or phone number already on file."], options: [{ id: "verify", text: "Contact Maya using the existing client contact details and ask if she sent it." }, { id: "sign-in", text: "Sign in with your work account to check whether the file is real." }, { id: "forward", text: "Forward it to a teammate and ask them to open the document." }], correct: "verify", explanation: "A familiar display name does not prove who sent a message. Confirm unexpected sharing requests through a separate, trusted contact method; never enter work credentials on a page reached from a suspicious email." },
  { id: 3, category: "phishing", type: "email", title: "The invoice attachment", scene: "A supplier sends an invoice you were not expecting. The file name ends in “.pdf.exe”.", prompt: "What should you do with the attachment?", email: { from: "Accounts <billing@vendor-invoices.example>", to: "You", subject: "Invoice 10482 — overdue", body: "Please open the attached invoice immediately to avoid late fees. Attachment: Invoice_10482.pdf.exe", link: "" }, clues: ["The double extension can disguise an executable as a document.", "You were not expecting this invoice, and the message threatens a fee.", "Confirm the invoice with the supplier using a known number or address."], options: [{ id: "delete", text: "Do not open it. Report the message and verify the invoice with the supplier through a known channel." }, { id: "preview", text: "Preview the file to check whether it looks like a normal invoice." }, { id: "rename", text: "Rename the file so it ends in .pdf, then open it." }], correct: "delete", explanation: "The .exe ending means the file may run a program; renaming it does not make it safe. Report the unexpected attachment and confirm invoices through a trusted contact." },
  { id: 4, category: "phishing", type: "email", title: "The meeting recording", scene: "A calendar invite appears to come from your manager. It asks you to review a recording before the meeting.", prompt: "Which detail is the strongest reason to pause?", email: { from: "Jordan Lee <jordan.lee@acme-corp.co>", to: "You", subject: "Recording: confidential leadership sync", body: "I could not make the meeting. Review the recording and sign in to see the action items.", link: "acme-corp.co-meeting.video/watch" }, clues: ["The company domain in the sender address is acme-corp.co, not the usual acme-corp.com.", "The link domain combines company-looking words but is not the company site.", "Verify with your manager using your usual chat or phone contact."], options: [{ id: "domain", text: "The sender and link use domains that are close to, but not the same as, your company’s." }, { id: "recording", text: "The subject says “confidential,” which means the recording is protected." }, { id: "calendar", text: "A calendar invitation always confirms the sender’s identity." }], correct: "domain", explanation: "Small differences in a domain name are easy to miss. Invitations can be spoofed or compromised too. Confirm unusual requests directly with the person using a trusted channel." },
  { id: 5, category: "phishing", type: "decision", title: "A QR code in the break room", scene: "A printed notice says the office Wi-Fi is changing. It has a QR code and asks staff to sign in with their company account.", prompt: "Choose your first move.", options: [{ id: "ask", text: "Ask facilities or IT through a known company contact whether the notice is genuine." }, { id: "scan", text: "Scan the code and enter your credentials if the page has the company logo." }, { id: "photo", text: "Take a picture and send it to the whole team so they can decide." }], correct: "ask", explanation: "QR codes can hide a destination just like shortened links. Verify a new sign-in process with IT or facilities using contact details you already trust before scanning or entering credentials." },
  { id: 6, category: "phishing", type: "multi", title: "Spot the clues in a delivery notice", scene: "You receive an unexpected message about a delayed work delivery. Select every warning sign you can see.", prompt: "Select all that apply.", options: [{ id: "sender", text: "The sender address does not match the delivery company’s official domain." }, { id: "urgency", text: "It threatens that the package will be returned unless you act in 20 minutes." }, { id: "fee", text: "It asks for a small card payment to reschedule delivery." }, { id: "expected", text: "You were already expecting a delivery from this sender." }], correct: ["sender", "urgency", "fee"], explanation: "Mismatched senders, artificial deadlines, and unexpected payment requests are all warning signs. If a shipment may be real, check its status on the carrier’s official site using a tracking number you already have." },
  { id: 7, category: "phishing", type: "link", title: "Benefits enrollment is closing", scene: "An email claims you will lose your health benefits unless you enroll today. The button text says “Review my plan.”", prompt: "Inspect the destination, then decide what to do.", linkData: [{ label: "Button text", value: "Review my plan" }, { label: "Actual destination", value: "benefits-acme-hr.login-check.example/employee" }, { label: "Expected company portal", value: "benefits.acme.example" }], options: [{ id: "report", text: "Do not use the link. Verify with HR through the company directory and report the message." }, { id: "use", text: "Use the button because the displayed text says “Review my plan.”" }, { id: "personal", text: "Open it in a personal browser window to avoid risk to your work account." }], correct: "report", explanation: "The visible button label does not reveal the true destination, which is not the expected benefits portal. Confirm enrollment notices with HR through a known channel." },
  { id: 8, category: "phishing", type: "order", title: "Report a suspicious message", scene: "You clicked a link in an unexpected email and entered your work password. You now suspect the message was fake.", prompt: "Put your response steps in the safest order.", options: ["Change your password using the official company sign-in page; update any reused password elsewhere.", "Contact IT/security immediately using a known channel and explain what you entered.", "Follow IT’s instructions, including checking sign-in activity and reporting the message."], correct: [1, 0, 2], explanation: "Act quickly and tell IT what happened so they can protect the account. Change the password from the legitimate sign-in page, especially anywhere it was reused, then follow the incident-response guidance." },
  { id: 9, category: "passwords", type: "credential", title: "One password, many places", scene: "A team member uses the same password for email, the scheduling tool, and a shopping site. The shopping site reports a data breach.", prompt: "Choose the best way to protect their work accounts.", options: [{ id: "unique", text: "Use a unique, long password for each account and store them in an approved password manager." }, { id: "variation", text: "Keep the same password but add the service name at the end." }, { id: "rotate", text: "Change every password to a short phrase that is easy to remember." }], correct: "unique", explanation: "A password exposed in one breach can be tried on other services. Unique passwords prevent one compromised account from unlocking others; an approved password manager helps you use them safely." },
  { id: 10, category: "passwords", type: "decision", title: "An MFA prompt you did not start", scene: "Your phone shows a sign-in approval request while you are not logging in. A second prompt follows.", prompt: "What should you do now?", options: [{ id: "deny", text: "Deny the request, report it to IT, and change your password if IT advises." }, { id: "approve", text: "Approve one prompt so the repeated alerts stop." }, { id: "ignore", text: "Ignore all future prompts; no action is needed unless one succeeds." }], correct: "deny", explanation: "Unexpected MFA prompts can mean someone has your password and is trying to sign in. Deny them, report the activity promptly, and follow IT’s advice—never approve a login you did not initiate." },
  { id: 11, category: "passwords", type: "decision", title: "A teammate needs your access", scene: "A coworker is locked out before a deadline and asks to borrow your login “just for five minutes.”", prompt: "How do you help without putting the account at risk?", options: [{ id: "support", text: "Do not share your password. Help them use the approved account-recovery or access-request process." }, { id: "share", text: "Share it in a direct message and change it after the deadline." }, { id: "stay", text: "Sign in for them and leave your session open at their desk." }], correct: "support", explanation: "Passwords and MFA approvals are personal. Sharing access makes actions hard to attribute and can expose company data. Use the approved recovery or access-grant process instead." },
  { id: 12, category: "passwords", type: "multi", title: "Choose the stronger passphrase", scene: "You are setting a password for a work account. Select all the habits that improve account security.", prompt: "Select every good practice.", options: [{ id: "unique", text: "Make the password unique to this account." }, { id: "long", text: "Use a long, hard-to-guess passphrase." }, { id: "manager", text: "Store it in the company-approved password manager." }, { id: "reuse", text: "Reuse a familiar personal password so it is easier to recall." }], correct: ["unique", "long", "manager"], explanation: "Unique, long passwords are harder to guess and limit the impact of other breaches. An approved password manager makes them practical to use without writing them down or reusing them." },
  { id: 13, category: "passwords", type: "order", title: "Secure a new work account", scene: "You are setting up an account for a new company tool that contains internal project information.", prompt: "Arrange the setup steps in a safe order.", options: ["Create a unique password in the approved password manager.", "Enable the company-approved multi-factor authentication method.", "Reach the tool from your company’s official app catalog or a trusted bookmark."], correct: [2, 0, 1], explanation: "Start from a trusted source so you know you are on the real service, then create a unique password and turn on the required second factor." },
  { id: 14, category: "social", type: "decision", title: "The urgent call from “IT”", scene: "A caller says they are from IT and needs your one-time login code to stop a suspicious sign-in.", prompt: "What is the safest response?", options: [{ id: "verify", text: "Do not share the code. End the call and contact IT through the official helpdesk channel." }, { id: "code", text: "Read the code aloud because the caller knows your name." }, { id: "partial", text: "Share only the first few digits so IT can identify the request." }], correct: "verify", explanation: "One-time codes are for you to enter into a sign-in you initiated, not to share with a caller. Hang up and contact IT using a known, official support channel." },
  { id: 15, category: "social", type: "email", title: "A request from the CEO", scene: "An email from your CEO asks you to buy gift cards for a client before an important meeting.", prompt: "What should you do before taking action?", email: { from: "Morgan Reed <morgan.reed@acme-exec.co>", to: "You", subject: "Quick favor — keep this discreet", body: "I am in a meeting. Please buy four gift cards and send the codes right away. I will reimburse you.", link: "" }, clues: ["The sender domain is similar to, but different from, the company’s usual domain.", "Urgency, secrecy, and gift-card codes are common fraud signals.", "Verify the request by calling or messaging the CEO through an established company channel."], options: [{ id: "confirm", text: "Verify through a separate, known company channel and report the unusual request." }, { id: "buy", text: "Buy the cards now; the CEO has promised reimbursement." }, { id: "forward", text: "Forward the email to the CEO and reply to the sender with the codes if confirmed." }], correct: "confirm", explanation: "Impersonation scams often combine urgency, secrecy, and an unusual payment method. Verify independently with the real person and follow company purchasing procedures." },
  { id: 16, category: "social", type: "decision", title: "Someone follows you through the door", scene: "A person carrying boxes says they forgot their badge and asks you to hold the secure office door open.", prompt: "How can you handle this politely and securely?", options: [{ id: "badge", text: "Ask them to use the visitor or badge process, and contact reception if needed." }, { id: "hold", text: "Let them in because carrying boxes makes it difficult to show a badge." }, { id: "askname", text: "Ask their name and let them in if they know a coworker’s name." }], correct: "badge", explanation: "A friendly explanation is not proof of authorization. Avoid letting someone follow you through a controlled door; direct them to reception or the normal visitor process." },
  { id: 17, category: "social", type: "multi", title: "Verify the “new supplier”", scene: "A caller claims to be from a regular supplier and asks you to change the bank details on an upcoming invoice.", prompt: "Select all safe verification steps.", options: [{ id: "known", text: "Call the supplier using the number already in your approved records." }, { id: "procedure", text: "Follow the company’s payment-change approval process." }, { id: "caller", text: "Use the callback number the caller gives you." }, { id: "urgent", text: "Pause the payment until the change is independently confirmed." }], correct: ["known", "procedure", "urgent"], explanation: "Payment-detail changes need independent verification and the normal approval process. Do not rely on contact information supplied in the unexpected request." },
  { id: 18, category: "social", type: "order", title: "An unexpected visitor asks for help", scene: "A visitor says their host is unavailable and asks you to escort them to a restricted work area.", prompt: "Arrange the appropriate response.", options: ["Contact reception or the host using the company directory to confirm.", "Follow the visitor procedure and escort them only if authorized.", "Politely keep the visitor in the public or reception area."], correct: [2, 0, 1], explanation: "Keep restricted areas secure while you verify. Use known contact details, then follow the visitor process instead of relying on the visitor’s own explanation." },
  { id: 19, category: "browsing", type: "link", title: "A tiny typo in the web address", scene: "A search result for your company’s document portal looks familiar, but one letter in the address may be different.", prompt: "Inspect the addresses. Which one is the expected company portal?", linkData: [{ label: "Search result A", value: "portal.acrne.example" }, { label: "Search result B", value: "portal.acme.example" }, { label: "Search result C", value: "acme.portal-login.example" }], options: [{ id: "b", text: "Search result B — portal.acme.example" }, { id: "a", text: "Search result A — portal.acrne.example" }, { id: "c", text: "Search result C — acme.portal-login.example" }], correct: "b", explanation: "In result A, the “m” has been replaced by “rn”; result C is a different domain entirely. Use a saved company bookmark or official app catalog rather than a sponsored or unfamiliar result." },
  { id: 20, category: "browsing", type: "link", title: "The “required” browser update", scene: "A pop-up on an unfamiliar website says your browser is out of date and offers a download button.", prompt: "Choose the safest way to update.", linkData: [{ label: "Pop-up offer", value: "fast-browser-update-download.example" }, { label: "Trusted source", value: "Your browser’s built-in update screen or approved company software portal" }], options: [{ id: "settings", text: "Use the browser’s built-in update function or the company’s approved software portal." }, { id: "download", text: "Download the installer from the pop-up to close the warning." }, { id: "extension", text: "Install the extension the pop-up recommends." }], correct: "settings", explanation: "Unexpected update pop-ups can distribute unwanted or harmful software. Update from the browser’s own settings or through your organization’s approved software process." },
  { id: 21, category: "browsing", type: "multi", title: "Check before you download", scene: "You need a utility to open a work file. Select all the checks to make before downloading software.", prompt: "Select every safe check.", options: [{ id: "approved", text: "Check whether the software is available through the company’s approved app catalog." }, { id: "source", text: "Confirm the download comes from the official publisher." }, { id: "reviews", text: "Treat a high number of anonymous five-star reviews as proof it is safe." }, { id: "permission", text: "Ask IT if you are unsure or if installation requires special access." }], correct: ["approved", "source", "permission"], explanation: "Use approved software sources and confirm the publisher. Reviews alone cannot establish that a download is safe; ask IT when you are unsure." },
  { id: 22, category: "browsing", type: "decision", title: "A document link from chat", scene: "A coworker sends an unfamiliar file-sharing link in chat and says “open this before it disappears.”", prompt: "What should you do?", options: [{ id: "ask", text: "Verify the message with the coworker in a separate known channel and use the approved file-sharing service." }, { id: "incognito", text: "Open it in a private browser window so it cannot affect your account." }, { id: "personal", text: "Open it on a personal device instead of your work computer." }], correct: "ask", explanation: "A familiar chat account can be compromised, and private browsing does not make a malicious link safe. Confirm unexpected links and use the company’s approved sharing tools." },
  { id: 23, category: "data", type: "decision", title: "Sharing a client spreadsheet", scene: "An external consultant needs a spreadsheet containing client contact information for a project.", prompt: "What is the best first step?", options: [{ id: "policy", text: "Check whether the sharing is authorized, minimize the data, and use the approved access-controlled sharing method." }, { id: "attach", text: "Attach the full spreadsheet to a personal email so the consultant can open it." }, { id: "public", text: "Upload it to a public link so the consultant does not need an account." }], correct: "policy", explanation: "Confirm the recipient is authorized and share only what the work requires. Use an approved tool with restricted access and appropriate protections; public links and personal email can expose sensitive information." },
  { id: 24, category: "data", type: "multi", title: "Choose the right file-sharing settings", scene: "You need to share a project document with two named partners. Select all the safer settings.", prompt: "Select every appropriate setting.", options: [{ id: "named", text: "Grant access only to the named, authorized people." }, { id: "least", text: "Give them the minimum access they need for the task." }, { id: "expiry", text: "Set an expiry or review date when the tool supports it." }, { id: "anyone", text: "Choose “anyone with the link” for convenience." }], correct: ["named", "least", "expiry"], explanation: "Named recipients, least-privilege access, and an expiry or review date reduce accidental exposure. Avoid broad links when specific people need access." },
  { id: 25, category: "data", type: "order", title: "You sent information to the wrong person", scene: "You notice that a work email containing confidential information went to the wrong external recipient.", prompt: "Put your next actions in a safe order.", options: ["Preserve the relevant details and follow the incident-response instructions.", "Notify your manager or privacy/security contact immediately and report what was sent, to whom, and when.", "Follow the company’s guidance to contain the exposure, such as requesting deletion or revoking access."], correct: [1, 2, 0], explanation: "Report the incident promptly so the right people can assess and contain it. Do not hide or independently delete evidence; follow your organization’s instructions and preserve the details they need." },
  { id: 26, category: "data", type: "decision", title: "A sensitive topic in the subject line", scene: "You are emailing a report containing employee health information to an authorized HR colleague.", prompt: "Which approach is safest?", options: [{ id: "approved", text: "Use the approved secure channel, verify the recipient, and keep sensitive details out of the subject line." }, { id: "subject", text: "Put the employee’s full name and diagnosis in the subject so it is easy to find." }, { id: "personal", text: "Send it to your personal email first to make sure the formatting is right." }], correct: "approved", explanation: "Sensitive personal information should be shared only with authorized people through approved protected channels. Keep unnecessary sensitive detail out of message subjects and personal accounts." },
  { id: 27, category: "devices", type: "decision", title: "Your work laptop is missing", scene: "After leaving a café, you realize your company laptop is no longer with you.", prompt: "What should you do first?", options: [{ id: "report", text: "Contact IT/security promptly using a known channel and follow the lost-device process." }, { id: "wait", text: "Wait until the end of the day in case it turns up." }, { id: "post", text: "Post the laptop’s details and your contact information publicly online." }], correct: "report", explanation: "Report a missing work device right away so IT can protect company data and accounts. Follow their guidance on tracking, remote lock or wipe, and any required incident report." },
  { id: 28, category: "devices", type: "multi", title: "Step away from your desk", scene: "You are leaving your workstation for a quick meeting. Select every action that helps protect it.", prompt: "Select all the good habits.", options: [{ id: "lock", text: "Lock the screen before you leave." }, { id: "papers", text: "Put sensitive papers away from public view." }, { id: "badge", text: "Keep your access badge with you." }, { id: "leave", text: "Leave the session open because you will only be gone a few minutes." }], correct: ["lock", "papers", "badge"], explanation: "Locking your screen, securing sensitive papers, and keeping your badge with you reduce opportunities for unauthorized access—even during a short absence." },
  { id: 29, category: "devices", type: "order", title: "Secure your workspace at closing time", scene: "You are the last person leaving a shared work area for the day.", prompt: "Arrange these end-of-day steps.", options: ["Check that the work area and any shared equipment are left according to office procedure.", "Store sensitive papers and removable media securely.", "Lock or sign out of your computer and secure your work device."], correct: [1, 2, 0], explanation: "Secure information and devices, then check the area against your office’s closing procedure. Follow any additional requirements your organization has for shared spaces." },
  { id: 30, category: "devices", type: "decision", title: "An unknown USB drive", scene: "You find an unmarked USB drive in the office parking lot. A colleague suggests plugging it in to identify the owner.", prompt: "What is the safest response?", options: [{ id: "it", text: "Do not connect it. Give it to IT or security and follow their lost-media process." }, { id: "plug", text: "Connect it to your work computer, but do not open any files." }, { id: "personal", text: "Plug it into a personal computer instead." }], correct: "it", explanation: "Unknown removable media can contain malicious software, even if you do not open a visible file. Do not connect it to any device; hand it to IT/security." }
];

const assessment = [
  { q: "You receive an unexpected password-reset email. What is the safest first step?", options: ["Use the link in the message to see where it goes.", "Open the official company sign-in page from a bookmark and check your account.", "Reply and ask the sender to confirm."], answer: 1 },
  { q: "A caller asks you to read out a one-time MFA code. What do you do?", options: ["Share it if they know your manager’s name.", "Share only the first half.", "Do not share it; contact IT through the official helpdesk."], answer: 2 },
  { q: "Why should work passwords be unique?", options: ["A breach at one service should not expose other accounts.", "Unique passwords are easier for coworkers to remember.", "They remove the need for multi-factor authentication."], answer: 0 },
  { q: "A colleague sends an unexpected file link in chat. What is a good next step?", options: ["Open it in private browsing.", "Confirm with the colleague using a known channel.", "Forward it to a group to ask who recognizes it."], answer: 1 },
  { q: "A visitor asks you to let them follow you through a secure door. You should:", options: ["Let them in if they seem trustworthy.", "Ask them to use reception or the visitor process.", "Let them in if they know someone in the office."], answer: 1 },
  { q: "Which is the safest way to share a document with an external partner?", options: ["Use an approved tool and grant access only to authorized recipients.", "Use a public link so the partner cannot be locked out.", "Send it from your personal email."], answer: 0 },
  { q: "You discover you sent confidential information to the wrong recipient. What should you do?", options: ["Report it promptly using the company process.", "Delete the sent message and tell no one.", "Wait to see if the recipient replies."], answer: 0 },
  { q: "Where should you get a browser update?", options: ["From a pop-up that says the update is urgent.", "From the browser’s built-in update feature or approved software portal.", "From a download site with many positive reviews."], answer: 1 },
  { q: "An email from a senior leader requests gift cards and says to keep it secret. What is the safest response?", options: ["Buy them quickly to meet the deadline.", "Verify with the leader through a known channel and report the unusual request.", "Reply to the email asking for a personal address."], answer: 1 },
  { q: "You see an unexpected MFA approval request. You should:", options: ["Deny it and report it to IT/security.", "Approve it once to stop the alerts.", "Ignore it and approve the next one."], answer: 0 },
  { q: "Which action best protects your workstation when you step away?", options: ["Leave it open if you will be back soon.", "Lock your screen and secure sensitive papers.", "Turn the monitor off but leave the session unlocked."], answer: 1 },
  { q: "You find an unknown USB drive. What is the safest choice?", options: ["Plug it in without opening files.", "Try it on a personal computer.", "Give it to IT/security without connecting it."], answer: 2 },
  { q: "A link’s visible text looks correct, but the actual destination is unfamiliar. What should you do?", options: ["Do not use it; verify through a trusted source.", "Use it if the message includes the company logo.", "Forward it to a coworker to test."], answer: 0 },
  { q: "A supplier requests a bank-detail change over an unexpected call. How should you verify it?", options: ["Call back using a number already in approved records.", "Call the number the caller texts you.", "Approve it if the invoice is due today."], answer: 0 },
  { q: "What should you do if your work device is lost?", options: ["Report it promptly to IT/security and follow their process.", "Wait a day to see if it turns up.", "Post your login details online so someone can return it."], answer: 0 }
];

const storageKey = "skillscenario-training-v1";
const freshState = () => ({ completed: {}, answers: {}, assessment: null, certificate: null });
let state = freshState();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
  if (saved && typeof saved === "object") state = { ...freshState(), ...saved };
} catch {
  state = freshState();
}

const content = document.querySelector("#app-content");
let currentView = "home";
let currentScenario = null;
let currentCategory = null;
let draftChoice = [];
let feedbackVisible = false;
let orderDraft = [];
let orderScenarioId = null;
let assessmentDraft = {};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    const note = document.querySelector("#save-note");
    if (note) note.textContent = "Progress saved on this device";
  } catch (error) {
    console.error("Could not save training progress.", error);
    const note = document.querySelector("#save-note");
    if (note) note.textContent = "Progress could not be saved";
    showNotice("Your browser could not save this update. Check your storage settings before leaving this page.");
  }
}

function categoryScenarios(categoryId) {
  return scenarios.filter(item => item.category === categoryId);
}

function completionCount() {
  return Object.keys(state.completed).filter(id => scenarios.some(scenario => scenario.id === Number(id))).length;
}

function earnedPoints() {
  return Object.values(state.completed).reduce((sum, item) => sum + (Number(item.score) || 0), 0);
}

function updateProgress() {
  const count = completionCount();
  const percentage = Math.round(count / scenarios.length * 100);
  const label = document.querySelector("#sidebar-progress-label");
  const bar = document.querySelector("#sidebar-progress-bar");
  if (label) label.textContent = `${percentage}%`;
  if (bar) bar.style.width = `${percentage}%`;
}

function renderNavigation() {
  const target = document.querySelector("#sidebar-categories");
  target.innerHTML = categories.map(category => {
    const done = categoryScenarios(category.id).filter(scenario => state.completed[scenario.id]).length;
    return `<button class="sidebar-link" data-category="${category.id}"><span class="side-icon">${category.icon}</span>${escapeHTML(category.short)}<span class="side-count">${done}/${categoryScenarios(category.id).length}</span></button>`;
  }).join("");
  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.view)));
  target.querySelectorAll("[data-category]").forEach(button => button.addEventListener("click", () => renderHome(button.dataset.category)));
  const mobile = document.querySelector("#mobile-nav");
  mobile.addEventListener("change", () => navigate(mobile.value));
  updateProgress();
}

function markActiveNavigation() {
  document.querySelectorAll(".sidebar-link").forEach(button => button.classList.remove("active"));
  const viewButton = document.querySelector(`[data-view="${currentView}"]`);
  const categoryButton = currentView === "category" ? document.querySelector(`[data-category="${currentCategory}"]`) : null;
  (categoryButton || viewButton)?.classList.add("active");
  const mobile = document.querySelector("#mobile-nav");
  if (mobile && currentView !== "category" && ["home", "demos", "assessment", "certificate"].includes(currentView)) mobile.value = currentView;
}

function navigate(view) {
  currentView = view;
  currentScenario = null;
  if (view === "home") renderHome();
  else if (view === "demos") renderDemos();
  else if (view === "assessment") renderAssessment();
  else if (view === "certificate") renderCertificate();
  markActiveNavigation();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showNotice(message) {
  const previous = content.querySelector(".app-notice");
  if (previous) previous.remove();
  const notice = document.createElement("div");
  notice.className = "app-notice";
  notice.setAttribute("role", "status");
  notice.textContent = message;
  content.prepend(notice);
}

function renderHome(categoryFilter = null) {
  currentView = categoryFilter ? "category" : "home";
  currentCategory = categoryFilter;
  currentScenario = null;
  const done = completionCount();
  const percent = Math.round(done / scenarios.length * 100);
  const earned = earnedPoints();
  const title = categoryFilter ? categories.find(item => item.id === categoryFilter)?.name : "";
  const list = categoryFilter ? categoryScenarios(categoryFilter) : scenarios;
  const groups = categoryFilter ? [categories.find(item => item.id === categoryFilter)] : categories;
  content.innerHTML = `
    <section class="welcome-panel">
      <p class="eyebrow">${categoryFilter ? "LEARNING PATH" : "CYBERSECURITY AWARENESS · STARTER PACKAGE"}</p>
      <h1>${categoryFilter ? escapeHTML(title) : "Security skills for the moments that matter."}</h1>
      <p>${categoryFilter ? escapeHTML(groups[0].hint) + " with short, hands-on decisions and practical feedback." : "Build confidence through realistic situations—not another slide deck. Work at your own pace; your progress stays in this browser."}</p>
      <div class="welcome-actions"><button class="button button-dark" id="start-training">${done ? "Continue training" : "Start your first scenario"} <span aria-hidden="true">→</span></button><span class="completion-chip">✓ &nbsp;Instant feedback · No account needed</span></div>
    </section>
    <section class="demo-promo">
      <div class="demo-promo-copy"><p class="eyebrow">A new way to learn · Try the demos</p><h2>Step into the situation.</h2><p>Explore a corporate inbox, handle an unexpected IT chat, or investigate a suspicious website. These three simulations are built to feel like the real workday.</p></div>
      <button class="button button-dark" id="open-demos">Explore 3 interactive simulations <span aria-hidden="true">→</span></button>
    </section>
    <div class="dashboard-stats"><div class="stat-card"><small>Scenarios</small><strong>${done}<span> / 30</span></strong><span>completed</span></div><div class="stat-card"><small>Points earned</small><strong>${earned}</strong><span>from completed scenarios</span></div><div class="stat-card"><small>Progress</small><strong>${percent}%</strong><span>across all learning paths</span></div></div>
    ${!categoryFilter ? `<div class="category-grid">${categories.map(category => {
      const count = categoryScenarios(category.id).filter(scenario => state.completed[scenario.id]).length;
      return `<button class="category-card" data-open-category="${category.id}"><span class="category-card-head"><span class="curriculum-icon ${category.color}">${category.icon}</span><span>${count}/${categoryScenarios(category.id).length}</span></span><b>${escapeHTML(category.name)}</b><small>${escapeHTML(category.hint)}</small></button>`;
    }).join("")}</div>` : ""}
    <div class="subheading-row" ${categoryFilter ? `id="category-${categoryFilter}"` : ""}><h2>${categoryFilter ? "Scenarios in this path" : "All scenarios"}</h2><span>${list.length} practical challenges</span></div>
    <div class="scenario-list">${list.map((scenario, index) => {
      const completed = state.completed[scenario.id];
      return `<button class="scenario-row ${completed ? "completed" : ""}" data-scenario="${scenario.id}"><span class="scenario-num">${completed ? "✓" : String(index + 1).padStart(2, "0")}</span><span><b>${escapeHTML(scenario.title)}</b><small>${escapeHTML(scenario.scene.slice(0, 88))}${scenario.scene.length > 88 ? "…" : ""}</small></span><span class="scenario-status">${completed ? `${completed.score} pts` : "Start →"}</span></button>`;
    }).join("")}</div>
    ${!categoryFilter ? `<div class="subheading-row"><h2>Final assessment</h2><span>15 questions · 80% to pass</span></div><button class="scenario-row" data-go-assessment><span class="scenario-num">✓</span><span><b>Put your skills to the test</b><small>Complete all 30 scenarios first to unlock the assessment.</small></span><span class="scenario-status">${state.assessment?.passed ? "Passed" : "15 Qs"}</span></button>` : ""}`;
  content.querySelector("#start-training").addEventListener("click", () => {
    const next = scenarios.find(scenario => !state.completed[scenario.id]);
    if (next) openScenario(next.id);
    else navigate("assessment");
  });
  content.querySelector("#open-demos").addEventListener("click", () => navigate("demos"));
  content.querySelectorAll("[data-open-category]").forEach(button => button.addEventListener("click", () => renderHome(button.dataset.openCategory)));
  content.querySelectorAll("[data-scenario]").forEach(button => button.addEventListener("click", () => openScenario(Number(button.dataset.scenario))));
  content.querySelector("[data-go-assessment]")?.addEventListener("click", () => navigate("assessment"));
  markActiveNavigation();
  updateProgress();
}

function renderDemos() {
  currentView = "demos";
  currentScenario = null;
  currentCategory = null;
  const demos = window.SkillScenarioSimulations.getSummary();
  content.innerHTML = `
    <div class="view-label">IMMERSIVE LEARNING · THREE INTERACTIVE DEMOS</div>
    <section class="welcome-panel demo-welcome">
      <p class="eyebrow">YOUR WORKDAY, REIMAGINED</p>
      <h1>Don’t just learn the signs. Experience the situation.</h1>
      <p>These simulations put you inside familiar work tools. Explore before deciding, see realistic consequences, and practice the safe response in a space where it’s okay to make a mistake.</p>
      <div class="welcome-actions"><span class="completion-chip">✓ &nbsp;Fictional environments · No real links, messages, or credentials</span></div>
    </section>
    <div class="demo-cards">
      <article class="demo-card demo-mail-card"><div class="demo-card-top"><span class="demo-app-icon">✉</span><span class="demo-mode">INBOX SIMULATION</span><span class="demo-card-score">${demos.inbox.completed ? `${demos.inbox.points} pts · Complete` : `${demos.inbox.points} pts`}</span></div><h2>Investigate the inbox</h2><p>Open a working mailbox, verify senders, inspect links and a suspicious attachment, then report or trust each message.</p><div class="demo-feature-row"><span>4 messages</span><span>Links & attachments</span><span>Multiple outcomes</span></div><button class="button button-dark" data-launch-demo="inbox">Enter the inbox <span aria-hidden="true">→</span></button></article>
      <article class="demo-card demo-chat-card"><div class="demo-card-top"><span class="demo-app-icon">◉</span><span class="demo-mode">WORKPLACE CHAT</span><span class="demo-card-score">${demos.chat.completed ? `${demos.chat.points} pts · Complete` : `${demos.chat.points} pts`}</span></div><h2>The “IT technician”</h2><p>Handle a persistent support request as it adapts to your replies. Challenge the identity, verify independently, and protect your account.</p><div class="demo-feature-row"><span>Branching conversation</span><span>Natural responses</span><span>Safe escalation</span></div><button class="button button-dark" data-launch-demo="chat">Open the conversation <span aria-hidden="true">→</span></button></article>
      <article class="demo-card demo-browser-card"><div class="demo-card-top"><span class="demo-app-icon">⌕</span><span class="demo-mode">BROWSER SIMULATION</span><span class="demo-card-score">${demos.browser.completed ? `${demos.browser.points} pts · Complete` : `${demos.browser.points} pts`}</span></div><h2>Investigate the website</h2><p>Explore a look-alike company portal, inspect its address and security details, and make a decision before interacting with its demo-only sign-in.</p><div class="demo-feature-row"><span>Interactive browser</span><span>Fake login</span><span>No real credentials</span></div><button class="button button-dark" data-launch-demo="browser">Inspect the website <span aria-hidden="true">→</span></button></article>
    </div>
    <div class="demo-privacy-note"><strong>Your existing training stays right where it is.</strong><span>The original 30 scenarios, scores, final assessment, and certificate are unchanged. Demo points are tracked separately in this browser.</span></div>`;
  content.querySelectorAll("[data-launch-demo]").forEach(button => button.addEventListener("click", () => {
    window.SkillScenarioSimulations.mount(content, button.dataset.launchDemo, () => navigate("demos"));
    markActiveNavigation();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));
  markActiveNavigation();
}

function emailMarkup(email, clues, opened) {
  if (!email) return "";
  return `<div class="email-card"><div class="email-line"><span>From</span><span>${escapeHTML(email.from)}</span></div><div class="email-line"><span>To</span><span>${escapeHTML(email.to)}</span></div><div class="email-line"><span>Subject</span><span><strong>${escapeHTML(email.subject)}</strong></span></div><div class="email-message">${escapeHTML(email.body)}${email.link ? `<br><br><span class="email-link">${escapeHTML(email.link)}</span>` : ""}</div></div><button type="button" class="inspect-toggle" id="toggle-clues">${opened ? "Hide inspection notes" : "Inspect message details"}</button>${opened ? `<ul class="clue-list">${clues.map(clue => `<li>${escapeHTML(clue)}</li>`).join("")}</ul>` : ""}`;
}

function interactionMarkup(scenario) {
  let custom = "";
  if (scenario.type === "email") {
    custom = emailMarkup(scenario.email, scenario.clues || [], Boolean(window.showEmailClues));
  } else if (scenario.type === "link") {
    custom = `<div class="link-inspector">${scenario.linkData.map((item, index) => `<div class="email-line"><span>${escapeHTML(item.label)}</span><span class="${index ? "simulated-url" : ""}">${escapeHTML(item.value)}</span></div>`).join("")}<p class="scenario-context" style="margin:10px 0 0">Displayed text and actual web address can be different. Check the full destination before trusting a link.</p></div>`;
  } else if (scenario.type === "credential") {
    custom = `<div class="email-card"><div class="email-line"><span>Account</span><span>Work accounts across several services</span></div><div class="email-line"><span>Risk</span><span>One unrelated service reports a data breach</span></div><div class="email-message">A password manager can create and remember unique passwords without reusing a work password on another site.</div></div>`;
  } else if (scenario.type === "order") {
    if (orderDraft.length !== scenario.options.length) orderDraft = scenario.options.map((_, index) => index);
    custom += `<div class="sequence-list">${orderDraft.map((optionIndex, position) => `<div class="sequence-item"><span>${position + 1}. ${escapeHTML(scenario.options[optionIndex])}</span><button type="button" data-move="${position}" data-direction="-1" aria-label="Move step up" ${position === 0 ? "disabled" : ""}>↑</button><button type="button" data-move="${position}" data-direction="1" aria-label="Move step down" ${position === orderDraft.length - 1 ? "disabled" : ""}>↓</button></div>`).join("")}</div>`;
  }
  const multi = scenario.type === "multi";
  const selected = draftChoice;
  const options = scenario.type === "order" ? "" : scenario.options.map((option, index) => {
    const id = typeof option === "string" ? String(index) : option.id;
    const text = typeof option === "string" ? option : option.text;
    const isSelected = selected.includes(id);
    let resultClass = "";
    if (feedbackVisible) {
      const correct = Array.isArray(scenario.correct) ? scenario.correct.includes(id) : scenario.correct === id;
      resultClass = correct ? "correct" : isSelected ? "incorrect" : "";
    }
    return `<button type="button" class="option-button ${multi ? "multi" : ""} ${isSelected ? "selected" : ""} ${resultClass}" data-option="${escapeHTML(id)}" aria-pressed="${isSelected}" ${feedbackVisible ? "disabled" : ""}><span class="option-mark">${isSelected ? "✓" : ""}</span><span>${escapeHTML(text)}</span></button>`;
  }).join("");
  if (scenario.type !== "order") custom += `<div class="option-list ${multi ? "multi" : ""}" role="group" aria-label="${multi ? "Choose all that apply" : "Choose one answer"}">${options}</div>`;
  custom += `<button type="button" class="button button-dark submit-answer" id="check-answer" ${feedbackVisible || (scenario.type !== "order" && !selected.length) ? "disabled" : ""}>Check my answer <span aria-hidden="true">→</span></button>`;
  if (feedbackVisible) {
    const result = state.completed[scenario.id];
    custom += `<div class="feedback-panel ${result.correct ? "" : "incorrect-feedback"}" role="status"><strong>${result.correct ? "That’s right — nice work." : "Not quite. Here’s the safer move."}</strong><p>${escapeHTML(scenario.explanation)}</p><span class="points-earned">+${result.score} points</span></div>`;
  }
  return `<div class="interaction-box"><h2>${escapeHTML(scenario.prompt)}</h2>${custom}</div>`;
}

function openScenario(id) {
  const scenario = scenarios.find(item => item.id === id);
  if (!scenario) return;
  if (currentScenario !== id) window.showEmailClues = false;
  currentView = "scenario";
  currentScenario = id;
  currentCategory = scenario.category;
  draftChoice = state.answers[id] || [];
  feedbackVisible = Boolean(state.completed[id]);
  if (orderScenarioId !== id) {
    orderDraft = state.answers[id]?.map(Number) || scenario.options.map((_, optionIndex) => optionIndex);
    orderScenarioId = id;
  }
  const index = scenarios.findIndex(item => item.id === id);
  content.innerHTML = `<div class="view-label">${escapeHTML(categories.find(category => category.id === scenario.category).name)} · SCENARIO ${String(index + 1).padStart(2, "0")} OF 30</div><div class="scenario-panel"><div class="scenario-progress">${scenarios.map((_, progressIndex) => `<i class="${progressIndex < index ? "done" : ""} ${progressIndex === index ? "current" : ""}"></i>`).join("")}</div><h1>${escapeHTML(scenario.title)}</h1><p class="scenario-context">${escapeHTML(scenario.scene)}</p>${interactionMarkup(scenario)}<div class="scenario-controls"><button type="button" class="subtle-button" id="scenario-back">← Back to ${currentCategory ? "path" : "overview"}</button>${feedbackVisible ? `<button type="button" class="button button-dark" id="scenario-next">${index === scenarios.length - 1 ? "Go to assessment" : "Next scenario"} <span aria-hidden="true">→</span></button>` : ""}</div></div>`;
  if (scenario.type === "email") {
    document.querySelector("#toggle-clues").addEventListener("click", () => {
      window.showEmailClues = !window.showEmailClues;
      openScenario(id);
    });
  }
  content.querySelectorAll("[data-option]").forEach(button => button.addEventListener("click", () => {
    if (multiScenario(scenario)) {
      draftChoice = draftChoice.includes(button.dataset.option) ? draftChoice.filter(item => item !== button.dataset.option) : [...draftChoice, button.dataset.option];
    } else {
      draftChoice = [button.dataset.option];
    }
    state.answers[id] = draftChoice;
    saveState();
    openScenario(id);
  }));
  content.querySelectorAll("[data-move]").forEach(button => button.addEventListener("click", () => {
    const position = Number(button.dataset.move);
    const target = position + Number(button.dataset.direction);
    [orderDraft[position], orderDraft[target]] = [orderDraft[target], orderDraft[position]];
    openScenario(id);
  }));
  content.querySelector("#check-answer")?.addEventListener("click", checkScenario);
  content.querySelector("#scenario-back").addEventListener("click", () => renderHome(currentCategory));
  content.querySelector("#scenario-next")?.addEventListener("click", () => {
    const next = scenarios[index + 1];
    if (next) openScenario(next.id);
    else navigate("assessment");
  });
  markActiveNavigation();
}

function multiScenario(scenario) {
  return scenario.type === "multi";
}

function checkScenario() {
  const scenario = scenarios.find(item => item.id === currentScenario);
  if (!scenario || feedbackVisible) return;
  let correct;
  if (scenario.type === "order") {
    correct = orderDraft.every((value, index) => value === scenario.correct[index]);
    state.answers[scenario.id] = orderDraft.map(String);
  } else if (Array.isArray(scenario.correct)) {
    correct = draftChoice.length === scenario.correct.length && scenario.correct.every(value => draftChoice.includes(value));
  } else {
    correct = draftChoice[0] === scenario.correct;
  }
  state.completed[scenario.id] = { score: correct ? 100 : 0, correct };
  feedbackVisible = true;
  saveState();
  renderNavigation();
  openScenario(scenario.id);
}

function renderAssessment() {
  currentView = "assessment";
  currentScenario = null;
  currentCategory = null;
  assessmentDraft = {};
  if (completionCount() < scenarios.length) {
    content.innerHTML = `<div class="view-label">FINAL ASSESSMENT</div><section class="welcome-panel"><p class="eyebrow">ALMOST THERE</p><h1>Finish your learning paths first.</h1><p>The 15-question assessment unlocks after all 30 scenarios are complete. You can return to any scenario and review the explanations.</p><div class="welcome-actions"><button class="button button-dark" id="return-training">Continue training <span aria-hidden="true">→</span></button></div></section><div class="app-notice">${completionCount()} of 30 scenarios completed.</div>`;
    content.querySelector("#return-training").addEventListener("click", () => navigate("home"));
    markActiveNavigation();
    return;
  }
  if (state.assessment) {
    content.innerHTML = `<div class="view-label">FINAL ASSESSMENT</div><div class="assessment-result"><div class="result-score">${state.assessment.score}/${assessment.length}</div><h1>${state.assessment.passed ? "Assessment passed" : "A little more practice will help."}</h1><p>${state.assessment.passed ? "You’ve shown a solid grasp of the everyday security habits covered in this training." : "Review the scenarios and explanations, then retake the assessment when you’re ready. You need 12 correct answers to pass."}</p><button class="button button-dark" id="take-assessment-again">${state.assessment.passed ? "Retake assessment" : "Try again"} <span aria-hidden="true">→</span></button>${state.assessment.passed ? `<button class="button plain-button" id="assessment-certificate">View certificate</button>` : ""}</div><div class="subheading-row"><h2>Assessment review</h2><span>Correct answers are highlighted</span></div><div id="assessment-questions"></div>`;
    content.querySelector("#take-assessment-again").addEventListener("click", startAssessment);
    content.querySelector("#assessment-certificate")?.addEventListener("click", () => navigate("certificate"));
    renderAssessmentQuestions();
    markActiveNavigation();
    return;
  }
  content.innerHTML = `<div class="view-label">FINAL ASSESSMENT</div><section class="welcome-panel"><p class="eyebrow">15 QUESTIONS · 80% TO PASS</p><h1>Ready to put your skills to the test?</h1><p>Choose the safest response in each situation. You’ll see your score when you submit. You can review the training and retake the assessment at any time.</p><div class="welcome-actions"><button class="button button-dark" id="begin-assessment">Begin assessment <span aria-hidden="true">→</span></button></div></section>`;
  content.querySelector("#begin-assessment").addEventListener("click", startAssessment);
  markActiveNavigation();
}

function startAssessment() {
  const questions = assessment.map((item, questionIndex) => `<section class="assessment-question"><h2>${questionIndex + 1}. ${escapeHTML(item.q)}</h2><div class="option-list" role="group" aria-label="Question ${questionIndex + 1}">${item.options.map((option, optionIndex) => `<button type="button" class="option-button ${assessmentDraft[questionIndex] === optionIndex ? "selected" : ""}" data-question="${questionIndex}" data-answer="${optionIndex}" aria-pressed="${assessmentDraft[questionIndex] === optionIndex}"><span class="option-mark">${assessmentDraft[questionIndex] === optionIndex ? "✓" : ""}</span><span>${escapeHTML(option)}</span></button>`).join("")}</div></section>`).join("");
  content.innerHTML = `<div class="view-label">FINAL ASSESSMENT</div><div class="assessment-footer"><span>15 questions · Choose one answer for each</span><span>Pass mark: 12/15</span></div><form id="assessment-form">${questions}<button class="button button-dark" type="submit">Submit answers <span aria-hidden="true">→</span></button></form>`;
  content.querySelectorAll("[data-question]").forEach(button => button.addEventListener("click", () => {
    const questionIndex = Number(button.dataset.question);
    const answerIndex = Number(button.dataset.answer);
    const scrollY = window.scrollY;
    assessmentDraft[questionIndex] = answerIndex;
    startAssessment();
    content.querySelector(`[data-question="${questionIndex}"][data-answer="${answerIndex}"]`)?.focus({ preventScroll: true });
    window.scrollTo(0, scrollY);
  }));
  content.querySelector("#assessment-form").addEventListener("submit", event => {
    event.preventDefault();
    if (Object.keys(assessmentDraft).length !== assessment.length) {
      showNotice(`Please answer all ${assessment.length} questions before submitting. ${assessment.length - Object.keys(assessmentDraft).length} remain.`);
      return;
    }
    const score = assessment.reduce((sum, item, index) => sum + (assessmentDraft[index] === item.answer ? 1 : 0), 0);
    state.assessment = { score, passed: score >= 12, responses: { ...assessmentDraft }, date: new Date().toISOString() };
    saveState();
    renderAssessment();
  });
}

function renderCertificate() {
  currentView = "certificate";
  currentScenario = null;
  currentCategory = null;
  const eligible = completionCount() === scenarios.length && state.assessment?.passed;
  if (!eligible) {
    content.innerHTML = `<div class="view-label">COMPLETION CERTIFICATE</div><section class="welcome-panel"><p class="eyebrow">YOUR FINISH LINE</p><h1>Your certificate is one step away.</h1><p>Complete all 30 scenarios and pass the final assessment with at least 12 correct answers to unlock your completion certificate.</p><div class="welcome-actions"><button class="button button-dark" id="certificate-next">${completionCount() < scenarios.length ? "Continue scenarios" : "Take final assessment"} <span aria-hidden="true">→</span></button></div></section><div class="app-notice">${completionCount()} of 30 scenarios completed · Assessment ${state.assessment?.passed ? "passed" : state.assessment ? "not passed" : "not yet taken"}.</div>`;
    content.querySelector("#certificate-next").addEventListener("click", () => completionCount() < scenarios.length ? navigate("home") : navigate("assessment"));
    markActiveNavigation();
    return;
  }
  content.innerHTML = `<div class="view-label">COMPLETION CERTIFICATE</div><div class="scenario-panel"><h1>Your learning deserves a moment.</h1><p class="scenario-context">Add your name and company to create a certificate. It is generated in this browser; nothing is sent to a server.</p><form class="certificate-form" id="certificate-form"><input id="learner-name" name="learner" autocomplete="name" maxlength="80" placeholder="Learner name" required><input id="company-name" name="company" maxlength="100" placeholder="Company (optional)"><button class="button button-dark" type="submit">Create certificate <span aria-hidden="true">→</span></button></form><div id="certificate-result"></div></div>`;
  content.querySelector("#certificate-form").addEventListener("submit", event => {
    event.preventDefault();
    const learner = content.querySelector("#learner-name").value.trim();
    const company = content.querySelector("#company-name").value.trim();
    if (!learner) return;
    state.certificate = { learner, company, date: new Date().toISOString() };
    saveState();
    showCertificateDocument();
  });
  if (state.certificate) {
    content.querySelector("#learner-name").value = state.certificate.learner;
    content.querySelector("#company-name").value = state.certificate.company;
    showCertificateDocument();
  }
  markActiveNavigation();
}

function showCertificateDocument() {
  if (!state.certificate) return;
  const { learner, company, date } = state.certificate;
  const result = content.querySelector("#certificate-result");
  if (!result) return;
  result.innerHTML = `<div class="certificate-view" id="print-certificate"><a class="brand" href="index.html"><span class="brand-mark">S</span><span>skillscenario<span class="brand-period">.</span></span></a><p class="eyebrow">CYBERSECURITY AWARENESS TRAINING</p><h1>Certificate of Completion</h1><p>This certificate is presented to</p><div class="certificate-name">${escapeHTML(learner)}</div><p>for completing 30 interactive cybersecurity scenarios and passing the final assessment.</p><div class="certificate-meta"><span>${company ? `Company: ${escapeHTML(company)}` : "SkillScenario Cybersecurity Starter"}</span><span>Score: ${state.assessment.score}/15</span><span>${new Date(date).toLocaleDateString()}</span></div><p>Keep building good security habits, one decision at a time.</p></div><div class="certificate-actions"><button class="button button-dark" id="download-certificate">Download certificate <span aria-hidden="true">↓</span></button><button class="button plain-button" id="print-certificate-button">Print / save as PDF</button></div>`;
  result.querySelector("#download-certificate").addEventListener("click", downloadCertificate);
  result.querySelector("#print-certificate-button").addEventListener("click", () => window.print());
}

function downloadCertificate() {
  const cert = state.certificate;
  const date = new Date(cert.date).toLocaleDateString();
  const companyMarkup = cert.company ? `<p>Company: ${escapeHTML(cert.company)}</p>` : "";
  const documentHTML = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>SkillScenario Certificate</title><style>body{margin:0;padding:40px;font-family:Arial,sans-serif;color:#1d2722;background:#f6f7f4}.certificate{max-width:780px;margin:6vh auto;padding:75px 40px;border:8px double #cfddbd;background:white;text-align:center}.brand{font-weight:bold;font-size:20px}.label{margin-top:42px;color:#56793d;font-size:12px;letter-spacing:2px}.name{margin:30px auto 18px;padding-bottom:12px;border-bottom:1px solid #b5c3a9;font-size:32px;font-weight:bold}.meta{margin-top:28px;color:#596957;font-size:14px}p{line-height:1.6;color:#596957}@media print{body{padding:0;background:white}.certificate{margin:0 auto;min-height:80vh;display:flex;flex-direction:column;justify-content:center}}</style><main class="certificate"><div class="brand">SkillScenario.</div><div class="label">CYBERSECURITY AWARENESS TRAINING</div><h1>Certificate of Completion</h1><p>This certificate is presented to</p><div class="name">${escapeHTML(cert.learner)}</div><p>for completing 30 interactive cybersecurity scenarios and passing the final assessment.</p>${companyMarkup}<div class="meta">Assessment score: ${state.assessment.score}/15 · Completed ${escapeHTML(date)}</div></main></html>`;
  const blob = new Blob([documentHTML], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "skillscenario-certificate.html";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function bindAssessmentAnswers() {
  content.querySelectorAll("[data-question]").forEach(button => button.addEventListener("click", () => {
    assessmentDraft[Number(button.dataset.question)] = Number(button.dataset.answer);
    renderAssessmentQuestions();
  }));
}

function renderAssessmentQuestions() {
  const target = content.querySelector("#assessment-questions");
  if (!target) return;
  target.innerHTML = assessment.map((item, questionIndex) => `<section class="assessment-question"><h2>${questionIndex + 1}. ${escapeHTML(item.q)}</h2><div class="option-list" role="group" aria-label="Question ${questionIndex + 1}">${item.options.map((option, optionIndex) => {
    const selected = state.assessment?.responses?.[questionIndex] === optionIndex;
    const correct = state.assessment?.responses && optionIndex === item.answer;
    const wrong = state.assessment?.responses?.[questionIndex] === optionIndex && !correct;
    return `<button type="button" class="option-button ${selected ? "selected" : ""} ${correct ? "correct" : ""} ${wrong ? "incorrect" : ""}" data-question="${questionIndex}" data-answer="${optionIndex}" aria-pressed="${selected}" ${state.assessment?.responses ? "disabled" : ""}><span class="option-mark">${selected || correct ? "✓" : ""}</span><span>${escapeHTML(option)}</span></button>`;
  }).join("")}</div></section>`).join("");
  bindAssessmentAnswers();
}

renderNavigation();
if (window.location.hash.startsWith("#category-")) {
  const categoryId = window.location.hash.slice("#category-".length);
  if (categories.some(category => category.id === categoryId)) {
    renderHome(categoryId);
    window.setTimeout(() => document.getElementById(`category-${categoryId}`)?.scrollIntoView({ behavior: "instant" }), 0);
  } else renderHome();
} else {
  renderHome();
}
