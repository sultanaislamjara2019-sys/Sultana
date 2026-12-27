import { firebaseConfig } from './firebase';

export type ExportFileName = 'index.html' | 'style.css' | 'app.js';

export function getStandaloneFiles(): Record<ExportFileName, string> {
  const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sultana — Firebase Authentication</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&display=swap"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="site-header">
    <a href="#" class="brand">Sultana</a>
    <nav class="header-actions">
      <button type="button" id="langToggle" class="btn-text">বাংলা</button>
      <button type="button" id="headerSignOut" class="btn-outline hidden">Sign Out</button>
    </nav>
  </header>

  <main class="container">
    <!-- Loading View -->
    <section id="loadingView" class="card center-card">
      <p class="muted" id="loadingText">Checking sign-in status...</p>
    </section>

    <!-- Authentication View -->
    <section id="authView" class="auth-layout hidden">
      <div class="auth-intro">
        <h1 id="heroTitle">Secure account access built on Firebase</h1>
        <p id="heroSubtitle" class="lead">
          Sign in with your email address or Google account. Hosted live on GitHub Pages and connected directly to your Firebase project.
        </p>
        <div class="meta-line">
          <span>Project: ${firebaseConfig.projectId}</span>
          <span>·</span>
          <span>Email &amp; Google Auth</span>
        </div>
      </div>

      <div class="card auth-card">
        <div class="tabs" role="tablist">
          <button type="button" class="tab active" data-tab="signin" id="tabSignin">Sign In</button>
          <button type="button" class="tab" data-tab="signup" id="tabSignup">Create Account</button>
          <button type="button" class="tab" data-tab="reset" id="tabReset">Reset</button>
        </div>

        <div id="alertBox" class="alert hidden" role="alert"></div>

        <form id="authForm" novalidate>
          <div id="nameGroup" class="field hidden">
            <label for="fullName" id="labelName">Full name</label>
            <input type="text" id="fullName" placeholder="Sultana Islam" autocomplete="name" />
          </div>

          <div class="field">
            <label for="email" id="labelEmail">Email address</label>
            <input type="email" id="email" placeholder="name@example.com" autocomplete="email" required />
          </div>

          <div id="passwordGroup" class="field">
            <label for="password" id="labelPassword">Password</label>
            <div class="password-wrap">
              <input type="password" id="password" placeholder="At least 6 characters" autocomplete="current-password" />
              <button type="button" id="togglePassword" class="btn-inline">Show</button>
            </div>
          </div>

          <button type="submit" id="submitBtn" class="btn-primary full">Sign In</button>
        </form>

        <div id="googleSection">
          <div class="divider"><span id="orText">or continue with</span></div>
          <button type="button" id="googleBtn" class="btn-outline full">Continue with Google</button>
        </div>
      </div>
    </section>

    <!-- Authenticated Member Dashboard -->
    <section id="dashboardView" class="dashboard hidden">
      <div class="card">
        <div class="dash-top">
          <div>
            <p class="eyebrow" id="memberLabel">Member Workspace</p>
            <h2 id="welcomeHeading">Welcome back</h2>
            <p class="muted" id="userEmailText"></p>
          </div>
          <div class="verify-block">
            <span id="verifyStatus" class="status-text"></span>
            <button type="button" id="sendVerifyBtn" class="btn-outline hidden">Send Verification Email</button>
            <button type="button" id="refreshBtn" class="btn-outline">Refresh Status</button>
          </div>
        </div>

        <div id="dashAlert" class="alert hidden" role="alert"></div>

        <div class="details-grid">
          <div class="detail-row">
            <span class="detail-label" id="lblDetailName">Display name</span>
            <span class="detail-value" id="detailName">—</span>
          </div>
          <div class="detail-row">
            <span class="detail-label" id="lblDetailEmail">Email</span>
            <span class="detail-value" id="detailEmail">—</span>
          </div>
          <div class="detail-row">
            <span class="detail-label" id="lblDetailProvider">Sign-in method</span>
            <span class="detail-value" id="detailProvider">—</span>
          </div>
          <div class="detail-row">
            <span class="detail-label" id="lblDetailUid">User ID</span>
            <span class="detail-value mono" id="detailUid">—</span>
          </div>
          <div class="detail-row">
            <span class="detail-label" id="lblDetailCreated">Created on</span>
            <span class="detail-value mono" id="detailCreated">—</span>
          </div>
          <div class="detail-row">
            <span class="detail-label" id="lblDetailLast">Last sign-in</span>
            <span class="detail-value mono" id="detailLast">—</span>
          </div>
        </div>
      </div>

      <div class="two-col">
        <form id="profileForm" class="card">
          <h3 id="profileTitle">Update Display Name</h3>
          <div class="field">
            <label for="newName" id="lblNewName">Display name</label>
            <input type="text" id="newName" placeholder="Your name" />
          </div>
          <button type="submit" id="saveNameBtn" class="btn-primary">Save Name</button>
        </form>

        <form id="passwordForm" class="card">
          <h3 id="passwordTitle">Change Password</h3>
          <div class="field">
            <label for="newPassword" id="lblNewPassword">New password</label>
            <input type="password" id="newPassword" placeholder="At least 6 characters" />
          </div>
          <button type="submit" id="updatePasswordBtn" class="btn-outline">Update Password</button>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <span>Sultana Portal</span>
    <span>Firebase Project: ${firebaseConfig.projectId}</span>
  </footer>

  <script type="module" src="./app.js"></script>
</body>
</html>
`;

  const styleCss = `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --border: #e2e8f0;
  --accent: #1e40af;
  --accent-hover: #1e3a8a;
  --error-bg: #fef2f2;
  --error-text: #991b1b;
  --error-border: #fecaca;
  --ok-bg: #f0fdf4;
  --ok-text: #166534;
  --ok-border: #bbf7d0;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "DM Sans", "Hind Siliguri", system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

h1, h2, h3 {
  font-family: "Plus Jakarta Sans", "Hind Siliguri", system-ui, sans-serif;
  letter-spacing: -0.02em;
}

.hidden {
  display: none !important;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  word-break: break-all;
}

.site-header {
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
}

.brand {
  font-family: "Plus Jakarta Sans", system-ui, sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--text);
  text-decoration: none;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.container {
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  flex: 1;
}

.auth-layout {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3.5rem;
  align-items: center;
}

.auth-intro h1 {
  font-size: clamp(2rem, 4vw, 3.25rem);
  line-height: 1.12;
  margin-bottom: 1rem;
  text-wrap: balance;
}

.lead {
  color: var(--muted);
  font-size: 1.05rem;
  max-width: 52ch;
  margin-bottom: 1.5rem;
}

.meta-line {
  display: flex;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.75rem;
}

.center-card {
  max-width: 420px;
  margin: 4rem auto;
  text-align: center;
}

.tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.25rem;
  background: var(--bg);
  padding: 0.25rem;
  border-radius: 8px;
  margin-bottom: 1.25rem;
}

.tab {
  border: none;
  background: transparent;
  padding: 0.55rem 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--muted);
  border-radius: 6px;
  cursor: pointer;
}

.tab.active {
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
}

.field label {
  font-size: 0.875rem;
  font-weight: 500;
}

.field input {
  width: 100%;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.95rem;
  font-family: inherit;
  color: var(--text);
  background: var(--surface);
}

.field input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
  border-color: var(--accent);
}

.password-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.password-wrap input {
  padding-right: 4rem;
}

.btn-inline {
  position: absolute;
  right: 0.75rem;
  background: none;
  border: none;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary,
.btn-outline,
.btn-text {
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  padding: 0.7rem 1.15rem;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.btn-primary {
  background: var(--accent);
  color: #ffffff;
  border: 1px solid var(--accent);
}

.btn-primary:hover {
  background: var(--accent-hover);
}

.btn-outline {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
}

.btn-outline:hover {
  background: var(--bg);
}

.btn-text {
  background: transparent;
  color: var(--muted);
  border: none;
  padding: 0.5rem 0.75rem;
}

.btn-text:hover {
  color: var(--text);
}

.full {
  width: 100%;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  color: var(--muted);
  font-size: 0.8rem;
  margin: 1.25rem 0;
}

.divider::before,
.divider::after {
  content: "";
  flex: 1;
  border-bottom: 1px solid var(--border);
}

.divider span {
  padding: 0 0.75rem;
}

.alert {
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  border: 1px solid transparent;
}

.alert.error {
  background: var(--error-bg);
  color: var(--error-text);
  border-color: var(--error-border);
}

.alert.success {
  background: var(--ok-bg);
  color: var(--ok-text);
  border-color: var(--ok-border);
}

.dashboard {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.dash-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.eyebrow {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 0.25rem;
}

.muted {
  color: var(--muted);
  font-size: 0.92rem;
}

.verify-block {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.status-text {
  font-size: 0.875rem;
  font-weight: 600;
}

.details-grid {
  border-top: 1px solid var(--border);
}

.detail-row {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 1rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--border);
  font-size: 0.92rem;
}

.detail-label {
  color: var(--muted);
}

.two-col {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.two-col h3 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.site-footer {
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 1.5rem;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.85rem;
  color: var(--muted);
}

@media (max-width: 820px) {
  .auth-layout,
  .two-col {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .detail-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
`;

  const appJs = `import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-analytics.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  updatePassword,
  signOut,
  reload,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "${firebaseConfig.apiKey}",
  authDomain: "${firebaseConfig.authDomain}",
  projectId: "${firebaseConfig.projectId}",
  storageBucket: "${firebaseConfig.storageBucket}",
  messagingSenderId: "${firebaseConfig.messagingSenderId}",
  appId: "${firebaseConfig.appId}",
  measurementId: "${firebaseConfig.measurementId}"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

isSupported().then((ok) => {
  if (ok) getAnalytics(app);
}).catch(() => {});

let mode = "signin";
let lang = localStorage.getItem("sultana_lang") || "en";

const $ = (id) => document.getElementById(id);

const texts = {
  en: {
    toggle: "বাংলা",
    loading: "Checking sign-in status...",
    heroTitle: "Secure account access built on Firebase",
    heroSubtitle: "Sign in with your email address or Google account. Hosted live on GitHub Pages and connected directly to your Firebase project.",
    tabSignin: "Sign In",
    tabSignup: "Create Account",
    tabReset: "Reset",
    labelName: "Full name",
    labelEmail: "Email address",
    labelPassword: "Password",
    show: "Show",
    hide: "Hide",
    signInBtn: "Sign In",
    signUpBtn: "Create Account",
    resetBtn: "Send Reset Link",
    orText: "or continue with",
    googleBtn: "Continue with Google",
    signOut: "Sign Out",
    memberLabel: "Member Workspace",
    verified: "Email verified",
    unverified: "Email not verified",
    sendVerify: "Send Verification Email",
    refresh: "Refresh Status",
    profileTitle: "Update Display Name",
    passwordTitle: "Change Password",
    saveName: "Save Name",
    updatePassword: "Update Password",
    resetSent: "Password reset link sent. Check your inbox.",
    verifySent: "Verification email sent. Open the link then click Refresh Status.",
    nameSaved: "Display name updated.",
    pwSaved: "Password updated successfully.",
  },
  bn: {
    toggle: "English",
    loading: "সাইন-ইন অবস্থা যাচাই করা হচ্ছে...",
    heroTitle: "Firebase দিয়ে নিরাপদ অ্যাকাউন্ট লগইন পোর্টাল",
    heroSubtitle: "ইমেইল অথবা Google দিয়ে সাইন ইন করুন এবং GitHub Pages-এ লাইভ ব্যবহার করুন।",
    tabSignin: "সাইন ইন",
    tabSignup: "নতুন অ্যাকাউন্ট",
    tabReset: "রিসেট",
    labelName: "পূর্ণ নাম",
    labelEmail: "ইমেইল ঠিকানা",
    labelPassword: "পাসওয়ার্ড",
    show: "দেখুন",
    hide: "লুকান",
    signInBtn: "সাইন ইন করুন",
    signUpBtn: "অ্যাকাউন্ট খুলুন",
    resetBtn: "রিসেট লিংক পাঠান",
    orText: "অথবা",
    googleBtn: "Google দিয়ে চালিয়ে যান",
    signOut: "সাইন আউট",
    memberLabel: "মেম্বার ওয়ার্কস্পেস",
    verified: "ইমেইল ভেরিফায়েড",
    unverified: "ইমেইল ভেরিফাই করা হয়নি",
    sendVerify: "ভেরিফিকেশন ইমেইল পাঠান",
    refresh: "স্ট্যাটাস রিফ্রেশ",
    profileTitle: "নাম পরিবর্তন করুন",
    passwordTitle: "পাসওয়ার্ড পরিবর্তন করুন",
    saveName: "নাম সংরক্ষণ",
    updatePassword: "পাসওয়ার্ড আপডেট",
    resetSent: "রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।",
    verifySent: "ভেরিফিকেশন ইমেইল পাঠানো হয়েছে।",
    nameSaved: "নাম সফলভাবে আপডেট হয়েছে।",
    pwSaved: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।",
  }
};

function showAlert(el, message, type = "error") {
  el.textContent = message;
  el.className = "alert " + type;
  el.classList.remove("hidden");
}

function clearAlert(el) {
  el.classList.add("hidden");
  el.textContent = "";
}

function applyLanguage() {
  const t = texts[lang];
  $("langToggle").textContent = t.toggle;
  $("loadingText").textContent = t.loading;
  $("heroTitle").textContent = t.heroTitle;
  $("heroSubtitle").textContent = t.heroSubtitle;
  $("tabSignin").textContent = t.tabSignin;
  $("tabSignup").textContent = t.tabSignup;
  $("tabReset").textContent = t.tabReset;
  $("labelName").textContent = t.labelName;
  $("labelEmail").textContent = t.labelEmail;
  $("labelPassword").textContent = t.labelPassword;
  $("orText").textContent = t.orText;
  $("googleBtn").textContent = t.googleBtn;
  $("headerSignOut").textContent = t.signOut;
  $("memberLabel").textContent = t.memberLabel;
  $("sendVerifyBtn").textContent = t.sendVerify;
  $("refreshBtn").textContent = t.refresh;
  $("profileTitle").textContent = t.profileTitle;
  $("passwordTitle").textContent = t.passwordTitle;
  $("saveNameBtn").textContent = t.saveName;
  $("updatePasswordBtn").textContent = t.updatePassword;
  updateSubmitLabel();
  if (auth.currentUser) renderDashboard(auth.currentUser);
}

function updateSubmitLabel() {
  const t = texts[lang];
  if (mode === "signin") $("submitBtn").textContent = t.signInBtn;
  else if (mode === "signup") $("submitBtn").textContent = t.signUpBtn;
  else $("submitBtn").textContent = t.resetBtn;
}

function setMode(nextMode) {
  mode = nextMode;
  clearAlert($("alertBox"));
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === mode);
  });
  $("nameGroup").classList.toggle("hidden", mode !== "signup");
  $("passwordGroup").classList.toggle("hidden", mode === "reset");
  $("googleSection").classList.toggle("hidden", mode === "reset");
  updateSubmitLabel();
}

function renderDashboard(user) {
  const t = texts[lang];
  $("welcomeHeading").textContent = (lang === "bn" ? "স্বাগতম, " : "Welcome back, ") + (user.displayName || user.email || "Member");
  $("userEmailText").textContent = user.email || "";
  $("detailName").textContent = user.displayName || "—";
  $("detailEmail").textContent = user.email || "—";
  $("detailProvider").textContent = user.providerData[0]?.providerId || "password";
  $("detailUid").textContent = user.uid;
  $("detailCreated").textContent = user.metadata.creationTime || "—";
  $("detailLast").textContent = user.metadata.lastSignInTime || "—";
  $("newName").value = user.displayName || "";
  $("verifyStatus").textContent = user.emailVerified ? t.verified : t.unverified;
  $("sendVerifyBtn").classList.toggle("hidden", user.emailVerified);
}

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.tab));
});

$("langToggle").addEventListener("click", () => {
  lang = lang === "en" ? "bn" : "en";
  localStorage.setItem("sultana_lang", lang);
  applyLanguage();
});

$("togglePassword").addEventListener("click", () => {
  const input = $("password");
  const isPw = input.type === "password";
  input.type = isPw ? "text" : "password";
  $("togglePassword").textContent = isPw ? texts[lang].hide : texts[lang].show;
});

$("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearAlert($("alertBox"));
  const email = $("email").value.trim();
  const password = $("password").value;
  const fullName = $("fullName").value.trim();

  if (!email || (mode !== "reset" && !password)) {
    showAlert($("alertBox"), lang === "bn" ? "সব প্রয়োজনীয় ঘর পূরণ করুন।" : "Please fill in all required fields.");
    return;
  }

  try {
    if (mode === "signin") {
      await signInWithEmailAndPassword(auth, email, password);
    } else if (mode === "signup") {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (fullName) await updateProfile(cred.user, { displayName: fullName });
    } else {
      await sendPasswordResetEmail(auth, email);
      showAlert($("alertBox"), texts[lang].resetSent, "success");
    }
  } catch (err) {
    showAlert($("alertBox"), err.message.replace(/^Firebase:\\s*/i, ""));
  }
});

$("googleBtn").addEventListener("click", async () => {
  clearAlert($("alertBox"));
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    showAlert($("alertBox"), err.message.replace(/^Firebase:\\s*/i, ""));
  }
});

$("headerSignOut").addEventListener("click", () => signOut(auth));

$("sendVerifyBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  try {
    await sendEmailVerification(auth.currentUser);
    showAlert($("dashAlert"), texts[lang].verifySent, "success");
  } catch (err) {
    showAlert($("dashAlert"), err.message.replace(/^Firebase:\\s*/i, ""));
  }
});

$("refreshBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  await reload(auth.currentUser);
  renderDashboard(auth.currentUser);
});

$("profileForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  try {
    await updateProfile(auth.currentUser, { displayName: $("newName").value.trim() });
    renderDashboard(auth.currentUser);
    showAlert($("dashAlert"), texts[lang].nameSaved, "success");
  } catch (err) {
    showAlert($("dashAlert"), err.message.replace(/^Firebase:\\s*/i, ""));
  }
});

$("passwordForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  const nextPw = $("newPassword").value;
  if (nextPw.length < 6) {
    showAlert($("dashAlert"), lang === "bn" ? "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" : "Password must be at least 6 characters.");
    return;
  }
  try {
    await updatePassword(auth.currentUser, nextPw);
    $("newPassword").value = "";
    showAlert($("dashAlert"), texts[lang].pwSaved, "success");
  } catch (err) {
    showAlert($("dashAlert"), err.message.replace(/^Firebase:\\s*/i, ""));
  }
});

onAuthStateChanged(auth, (user) => {
  $("loadingView").classList.add("hidden");
  if (user) {
    $("authView").classList.add("hidden");
    $("dashboardView").classList.remove("hidden");
    $("headerSignOut").classList.remove("hidden");
    renderDashboard(user);
  } else {
    $("dashboardView").classList.add("hidden");
    $("headerSignOut").classList.add("hidden");
    $("authView").classList.remove("hidden");
  }
});

applyLanguage();
`;

  return {
    'index.html': indexHtml,
    'style.css': styleCss,
    'app.js': appJs,
  };
}

export function triggerFileDownload(filename: ExportFileName, content: string): void {
  const mime =
    filename === 'index.html'
      ? 'text/html;charset=utf-8'
      : filename === 'style.css'
      ? 'text/css;charset=utf-8'
      : 'text/javascript;charset=utf-8';

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
