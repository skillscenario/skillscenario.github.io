const licenseForm = document.querySelector("#license-form");

licenseForm?.addEventListener("submit", event => {
  event.preventDefault();
  const company = document.querySelector("#license-company").value.trim();
  const status = document.querySelector("#license-status");
  if (!company) {
    status.textContent = "Enter your company name to create the license document.";
    return;
  }

  const safeCompany = escapeHTML(company);
  const issuedDate = new Date().toLocaleDateString();
  const documentHTML = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>SkillScenario Company License</title><style>body{margin:0;padding:40px;font-family:Arial,sans-serif;color:#1d2722;background:#f6f7f4}.license{max-width:800px;margin:6vh auto;padding:52px 46px;border:1px solid #dfe5d8;border-radius:12px;background:white;box-shadow:0 12px 40px #27332412}.brand{font-size:21px;font-weight:bold}.label{margin-top:37px;color:#56793d;font-size:11px;font-weight:bold;letter-spacing:1.5px}.company{margin:18px 0 25px;font-size:24px;font-weight:bold}.terms{padding:18px;border-radius:8px;background:#f6f8f3}.terms h2{font-size:15px}.terms p,li{font-size:13px;line-height:1.7}.issued{margin-top:25px;color:#697469;font-size:11px}@media print{body{padding:0;background:#fff}.license{margin:0 auto;box-shadow:none}}</style><main class="license"><div class="brand">SkillScenario.</div><div class="label">COMPANY LICENSE · CYBERSECURITY STARTER</div><h1>Company Use License</h1><p>This document records the company license details entered by the purchaser.</p><div class="company">${safeCompany}</div><section class="terms"><h2>License grant</h2><p>SkillScenario grants the company named above a non-exclusive, non-transferable right to use the SkillScenario Cybersecurity Starter training package for training its own employees.</p><ul><li>The package includes 30 interactive training scenarios and a 15-question final assessment.</li><li>The company may invite its employees to complete the training for internal workforce development.</li><li>The company may not resell, sublicense, publicly redistribute, or remove SkillScenario attribution from the package.</li><li>This license does not include hosted reporting, employee tracking, software support, or customization.</li></ul></section><p class="issued">License document created ${escapeHTML(issuedDate)}. Retain the Stripe receipt as proof of purchase. This document is a customer-generated record and is not independently verified by the static SkillScenario website.</p></main></html>`;
  const blob = new Blob([documentHTML], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "skillscenario-company-license.html";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Your company license document has been downloaded. Keep it with your Stripe receipt.";
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
