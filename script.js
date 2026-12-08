const J = [
    { id: 1, t: "Senior Frontend Engineer", d: "Engineering", l: "Karachi", ty: "Full-time", lv: "Senior", rm: true, s: [4500, 6500], ago: 2, sum: "Lead the design system and customer web apps.", res: ["Own the architecture of our React web apps", "Mentor 3 to 4 engineers", "Work closely with design and product"], req: ["5+ years with JavaScript and React", "Strong accessibility knowledge", "Experience with testing and CI"] },
    { id: 2, t: "Backend Developer", d: "Engineering", l: "Lahore", ty: "Full-time", lv: "Mid", rm: false, s: [3000, 4500], ago: 5, sum: "Build fast and reliable APIs for our payments platform.", res: ["Design and ship REST and event APIs", "Improve performance and monitoring", "Review code and write documentation"], req: ["3+ years with Node.js or Python", "Solid SQL skills", "Comfortable with cloud services"] },
    { id: 3, t: "UI/UX Designer", d: "Design", l: "Islamabad", ty: "Full-time", lv: "Mid", rm: true, s: [2800, 4200], ago: 1, sum: "Shape simple and beautiful product experiences.", res: ["Run user research and usability tests", "Create flows, prototypes and UI kits", "Partner with engineers on delivery"], req: ["3+ years in product design", "Strong portfolio", "Fluent in Figma"] },
    { id: 4, t: "Marketing Intern", d: "Marketing", l: "Karachi", ty: "Internship", lv: "Entry", rm: false, s: [400, 600], ago: 8, sum: "Help run campaigns and grow our social channels.", res: ["Draft posts and newsletters", "Track campaign results", "Support events"], req: ["Currently studying or recent graduate", "Good writing skills", "Curious and organised"] },
    { id: 5, t: "Customer Support Specialist", d: "Operations", l: "Hyderabad", ty: "Part-time", lv: "Entry", rm: true, s: [900, 1300], ago: 3, sum: "Be the friendly voice that solves customer problems.", res: ["Answer chats and emails", "Escalate bugs with clear notes", "Update help articles"], req: ["Clear English and Urdu communication", "Patient and empathetic", "Basic computer skills"] },
    { id: 6, t: "Data Analyst", d: "Operations", l: "Lahore", ty: "Contract", lv: "Mid", rm: true, s: [3200, 4000], ago: 12, sum: "Turn raw data into decisions for the leadership team.", res: ["Build dashboards and weekly reports", "Clean and model data", "Present insights to teams"], req: ["2+ years with SQL", "Experience with BI tools", "Strong attention to detail"] },
    { id: 7, t: "Product Manager", d: "Product", l: "Islamabad", ty: "Full-time", lv: "Senior", rm: false, s: [5000, 7000], ago: 6, sum: "Own the roadmap for our core mobile product.", res: ["Define goals and priorities", "Write clear specs", "Measure results after launch"], req: ["5+ years in product roles", "Data-driven mindset", "Excellent communication"] },
    { id: 8, t: "HR Coordinator", d: "People", l: "Karachi", ty: "Full-time", lv: "Entry", rm: false, s: [1200, 1800], ago: 4, sum: "Support hiring, onboarding and employee care.", res: ["Schedule interviews", "Prepare offer paperwork", "Keep HR records accurate"], req: ["1+ year in HR or admin", "Organised and discreet", "Good with spreadsheets"] }
];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const uniq = k => ["All", ...new Set(J.map(j => j[k]))];
$("dp").innerHTML = uniq("d").map(x => `<option>${x}</option>`).join("");
$("lc").innerHTML = uniq("l").map(x => `<option>${x}</option>`).join("");
$("tp").innerHTML = ["Full-time", "Part-time", "Contract", "Internship"].map(x => `<label class="chk"><input type="checkbox" value="${x}"> ${x}</label>`).join("");
const open = new Set(), apps = []; let lastBtn = null, file = null;
const say = m => { $("live").textContent = ""; setTimeout(() => $("live").textContent = m, 50) };

function render() {
    const q = $("q").value.trim().toLowerCase(), ty = [...document.querySelectorAll("#tp input:checked")].map(x => x.value);
    let l = J.filter(j => ($("dp").value == "All" || j.d == $("dp").value) && ($("lc").value == "All" || j.l == $("lc").value) && ($("lv").value == "All" || j.lv == $("lv").value) && (!ty.length || ty.includes(j.ty)) && (!$("rm").checked || j.rm) && (!q || (j.t + " " + j.sum + " " + j.req.join(" ")).toLowerCase().includes(q)));
    const s = $("so").value; l.sort(s == "sal" ? (a, b) => b.s[1] - a.s[1] : s == "az" ? (a, b) => a.t.localeCompare(b.t) : (a, b) => a.ago - b.ago);
    $("ct").textContent = l.length + (l.length == 1 ? " open role" : " open roles");
    $("list").innerHTML = l.length ? l.map(j => {
        const o = open.has(j.id), ap = apps.some(a => a.j == j.id); return `<article class="job"><div class="jh"><div>
  <h3><button class="tg" aria-expanded="${o}" aria-controls="d${j.id}" data-tg="${j.id}">${j.t}</button></h3>
  <div class="tags"><span class="tag">${j.d}</span><span class="tag">📍 ${j.l}</span><span class="tag">${j.ty}</span><span class="tag">${j.lv} level</span>${j.rm ? '<span class="tag r">Remote OK</span>' : ""}</div></div>
  <div style="text-align:right"><div class="sal">$${j.s[0].toLocaleString()} to $${j.s[1].toLocaleString()}<span class="hint"> /mo</span></div><div class="hint">Posted ${j.ago == 1 ? "yesterday" : j.ago + " days ago"}</div>
  <button class="btn" style="margin-top:8px" data-ap="${j.id}" ${ap ? "disabled" : ""}>${ap ? "Applied ✓" : "Apply now"}</button></div></div>
  <div class="det" id="d${j.id}" role="region" aria-label="${j.t} details" ${o ? "" : "hidden"}><p>${j.sum}</p><h4>What you will do</h4><ul>${j.res.map(x => `<li>${x}</li>`).join("")}</ul><h4>What we look for</h4><ul>${j.req.map(x => `<li>${x}</li>`).join("")}</ul><h4>Benefits</h4><p>Health cover, flexible hours, learning budget and paid leave.</p></div></article>`
    }).join("") : '<div class="empty">No roles match your filters. Try clearing some filters.</div>';
}
["dp", "lc", "lv", "so", "rm"].forEach(i => $(i).onchange = render); $("tp").onchange = render; $("q").oninput = render;
$("clr").onclick = () => { ["dp", "lc", "lv"].forEach(i => $(i).selectedIndex = 0); $("rm").checked = false; $("q").value = ""; document.querySelectorAll("#tp input").forEach(x => x.checked = false); render() };
$("list").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tg) { const id = +b.dataset.tg; open.has(id) ? open.delete(id) : open.add(id); const o = open.has(id); b.setAttribute("aria-expanded", o); $("d" + id).hidden = !o }
    if (b.dataset.ap) { lastBtn = b; openForm(J.find(j => j.id == b.dataset.ap)) }
};

// ---------- Application form ----------
const fld = (id, lb, type, req, ex = "", hint = "") => `<div class="f"><label for="${id}">${lb}${req ? ' <span class="req" aria-hidden="true">*</span>' : ' <span class="hint">(optional)</span>'}</label><input id="${id}" type="${type}" ${req ? 'required aria-required="true"' : ""} aria-describedby="${id}-e${hint ? " " + id + "-h" : ""}" ${ex}>${hint ? `<div class="hint" id="${id}-h">${hint}</div>` : ""}<div class="er" id="${id}-e"></div></div>`;
const IDS = ["fn", "ln", "em", "ph", "city", "exp", "link", "sal", "rs", "au", "cn", "cv"];
const LBL = { fn: "First name", ln: "Last name", em: "Email", ph: "Phone", city: "City", exp: "Experience", link: "Profile link", sal: "Expected salary", rs: "Resume", au: "Work authorisation", cn: "Consent", cv: "Cover letter" };
let job = null;
function openForm(j) {
    job = j; file = null; $("mt").textContent = "Apply for " + j.t;
    $("mb").innerHTML = `<div id="sm"></div>
  <form id="af" novalidate>
   <p class="hint" style="margin-bottom:12px">Fields marked <span class="req">*</span> are required.</p>
   <fieldset class="sec"><legend>1. About you</legend><div class="g2">${fld("fn", "First name", "text", 1, 'autocomplete="given-name"')}${fld("ln", "Last name", "text", 1, 'autocomplete="family-name"')}${fld("em", "Email", "email", 1, 'autocomplete="email"')}${fld("ph", "Phone", "tel", 1, 'autocomplete="tel" placeholder="+92 300 1234567"')}${fld("city", "City", "text", 1, 'autocomplete="address-level2"')}
   <div class="f"><label for="exp">Years of experience <span class="req" aria-hidden="true">*</span></label><select id="exp" required aria-required="true" aria-describedby="exp-e"><option value="">Select…</option><option>Less than 1 year</option><option>1 to 3 years</option><option>3 to 5 years</option><option>5 to 10 years</option><option>10+ years</option></select><div class="er" id="exp-e"></div></div></div></fieldset>
   <fieldset class="sec"><legend>2. Profile and expectations</legend><div class="g2">${fld("link", "LinkedIn or portfolio link", "url", 0, 'placeholder="https://"')}${fld("sal", "Expected salary (USD / month)", "number", 0, 'min="0" step="50"')}${fld("st", "Earliest start date", "date", 0)}</div></fieldset>
   <fieldset class="sec"><legend>3. Resume and cover letter</legend>
    <div class="f"><span class="lb" id="rl">Resume <span class="req" aria-hidden="true">*</span></span>
     <div class="rs"><input type="file" id="rs" class="vh" accept=".pdf,.doc,.docx" tabindex="-1" aria-hidden="true"><button type="button" class="btn alt" id="rb" aria-describedby="rl rs-h rs-e">Attach resume</button><span id="fn-out" aria-live="polite">No file chosen</span><button type="button" class="btn alt" id="rx" hidden>Remove</button></div>
     <div class="hint" id="rs-h">PDF, DOC or DOCX, up to 5 MB.</div><div class="er" id="rs-e"></div></div>
    <div class="f"><label for="cv">Cover letter <span class="hint">(optional, up to 800 characters)</span></label><textarea id="cv" rows="4" maxlength="800" aria-describedby="cv-e cv-c"></textarea><div class="hint" id="cv-c">0 / 800</div><div class="er" id="cv-e"></div></div></fieldset>
   <fieldset class="sec"><legend>4. Confirmation</legend>
    <fieldset class="f" id="au" style="border:0;padding:0" aria-describedby="au-e"><legend class="lb">Are you legally allowed to work in the job location? <span class="req" aria-hidden="true">*</span></legend>
     <label class="chk" style="font-weight:400"><input type="radio" name="au" value="Yes" style="width:auto"> Yes</label><label class="chk" style="font-weight:400"><input type="radio" name="au" value="No" style="width:auto"> No</label><div class="er" id="au-e"></div></fieldset>
    <div class="f"><label class="chk" style="font-weight:400"><input type="checkbox" id="cn" style="width:auto" required aria-required="true" aria-describedby="cn-e"> I confirm the details are correct and I agree to the processing of my data for this application. <span class="req" aria-hidden="true">*</span></label><div class="er" id="cn-e"></div></div></fieldset>
   <div class="acts"><button type="button" class="btn alt" id="cc">Cancel</button><button class="btn" type="submit">Review application</button></div>
  </form><div id="rv" hidden></div>`;
    wire(); $("dlg").showModal(); $("fn").focus();
}
function wire() {
    const f = $("af");
    $("rb").onclick = () => $("rs").click();
    $("rs").onchange = e => { file = e.target.files[0] || null; showFile(); check("rs") };
    $("rx").onclick = () => { file = null; $("rs").value = ""; showFile(); check("rs"); $("rb").focus() };
    $("cv").oninput = e => $("cv-c").textContent = e.target.value.length + " / 800";
    $("cc").onclick = () => $("dlg").close();
    f.addEventListener("focusout", e => { const id = e.target.id; if (IDS.includes(id) && id != "rs") check(id) });
    f.addEventListener("change", e => { if (e.target.name == "au") check("au"); if (e.target.id == "cn") check("cn") });
    f.onsubmit = e => {
        e.preventDefault(); const bad = IDS.filter(i => check(i));
        if (bad.length) { $("sm").innerHTML = `<div class="sum" role="alert" tabindex="-1" id="sx"><b>Please fix ${bad.length} ${bad.length > 1 ? "fields" : "field"} before continuing:</b><ul>${bad.map(i => `<li><a href="#" data-go="${i}">${LBL[i]}: ${err[i]}</a></li>`).join("")}</ul></div>`; $("sx").focus(); return }
        $("sm").innerHTML = ""; review()
    };
    $("sm").onclick = e => { const a = e.target.closest("[data-go]"); if (a) { e.preventDefault(); focusField(a.dataset.go) } };
}
function showFile() { $("fn-out").textContent = file ? file.name + " (" + (file.size / 1024 < 1024 ? Math.round(file.size / 1024) + " KB" : (file.size / 1048576).toFixed(1) + " MB") + ")" : "No file chosen"; $("rx").hidden = !file; $("rb").textContent = file ? "Replace resume" : "Attach resume" }
function focusField(i) { const el = { rs: $("rb"), au: document.querySelector('[name="au"]') }[i] || $(i); el.focus() }
const err = {};
function rule(i) {
    const v = id => ($(id).value || "").trim();
    switch (i) {
        case "fn": return v("fn").length < 2 ? "Enter your first name." : "";
        case "ln": return v("ln").length < 2 ? "Enter your last name." : "";
        case "em": return !v("em") ? "Enter your email address." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("em")) ? "Enter a valid email, like name@example.com." : "";
        case "ph": return !v("ph") ? "Enter your phone number." : !/^[+\d\s()-]+$/.test(v("ph")) || v("ph").replace(/\D/g, "").length < 7 || v("ph").replace(/\D/g, "").length > 15 ? "Enter a valid phone number (7 to 15 digits)." : "";
        case "city": return !v("city") ? "Enter your city." : "";
        case "exp": return !$("exp").value ? "Select your years of experience." : "";
        case "link": if (!v("link")) return ""; try { const u = new URL(v("link")); return /^https?:$/.test(u.protocol) ? "" : "Link must start with http or https." } catch (e) { return "Enter a full link, like https://linkedin.com/in/you." }
        case "sal": return v("sal") && (+v("sal") < 0 || isNaN(+v("sal"))) ? "Enter a positive number." : "";
        case "rs": if (!file) return "Attach your resume."; if (!/\.(pdf|docx?)$/i.test(file.name)) return "Use a PDF, DOC or DOCX file."; return file.size > 5 * 1048576 ? "File is larger than 5 MB." : "";
        case "au": return !document.querySelector('[name="au"]:checked') ? "Choose Yes or No." : "";
        case "cn": return !$("cn").checked ? "You must confirm to continue." : "";
        case "cv": return $("cv").value.length > 800 ? "Cover letter is too long." : "";
    }
}
function check(i) {
    const m = rule(i); err[i] = m; const e = $(i + "-e"); if (e) e.textContent = m;
    const inp = i == "rs" ? $("rb") : $(i); if (inp && i != "au") inp.setAttribute("aria-invalid", m ? "true" : "false"); return m
}
function review() {
    const g = id => esc($(id).value || "—"), au = document.querySelector('[name="au"]:checked').value;
    const rows = [["Position", esc(job.t)], ["Name", g("fn") + " " + g("ln")], ["Email", g("em")], ["Phone", g("ph")], ["City", g("city")], ["Experience", g("exp")], ["Profile link", g("link")], ["Expected salary", $("sal").value ? "$" + esc($("sal").value) + " / month" : "—"], ["Start date", g("st")], ["Resume", esc(file.name)], ["Work authorised", au], ["Cover letter", $("cv").value ? esc($("cv").value).slice(0, 160) + ($("cv").value.length > 160 ? "…" : "") : "—"]];
    $("af").hidden = true; $("rv").hidden = false; $("mt").textContent = "Review your application";
    $("rv").innerHTML = `<p class="hint" style="margin-bottom:10px">Check your details. You can go back and edit.</p><dl class="rv">${rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl><div class="acts"><button class="btn alt" id="ed">Edit details</button><button class="btn" id="sb">Submit application</button></div>`;
    $("ed").onclick = () => { $("rv").hidden = true; $("af").hidden = false; $("mt").textContent = "Apply for " + job.t; $("fn").focus() };
    $("sb").onclick = submit; $("ed").focus();
}
function submit() {
    $("rv").innerHTML = '<div class="spin" role="status"></div><p style="text-align:center">Submitting your application…</p>'; say("Submitting your application");
    setTimeout(() => {
        const id = "APP-" + Math.floor(100000 + Math.random() * 900000), a = { id, j: job.id, t: job.t, s: "Received" }; apps.push(a);
        $("mt").textContent = "Application received";
        $("rv").innerHTML = `<div role="status"><p>✅ Thank you, <b>${esc($("fn").value.trim())}</b>. We sent a confirmation to <b>${esc($("em").value.trim())}</b>.</p><p style="margin:10px 0 4px">Your reference number:</p><span class="ref">${id}</span>
    <ol class="stepper" aria-label="Application progress"><li class="done">Received</li><li class="now">Under review</li><li>Interview</li><li>Decision</li></ol><p class="hint">Most applicants hear back within 5 working days.</p></div><div class="acts"><button class="btn" id="dn">Done</button></div>`;
        $("dn").onclick = () => $("dlg").close(); $("dn").focus(); say("Application received. Reference " + id);
        render(); renderApps();
        setTimeout(() => { a.s = "Under review"; renderApps(); say("Update: your application for " + a.t + " is now under review") }, 6000);
    }, 1400);
}
function renderApps() { $("al").innerHTML = apps.map(a => `<div class="app"><div><b>${esc(a.t)}</b><div class="hint">Reference ${a.id}</div></div><span class="st ${a.s != "Received" ? "rv" : ""}">${a.s}</span></div>`).join("") }
$("cl").onclick = () => $("dlg").close();
$("dlg").addEventListener("close", () => { if (lastBtn && document.contains(lastBtn)) lastBtn.focus(); else $("jobs").focus() });
$("dlg").addEventListener("click", e => { if (e.target == $("dlg")) $("dlg").close() });
render();