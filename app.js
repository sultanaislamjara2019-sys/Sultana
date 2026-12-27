import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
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
  deleteUser,
  reload,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBAVFiwc7rGiuBLReK9dfRfvQVEJdpGTo",
  authDomain: "sultana-61ee6.firebaseapp.com",
  projectId: "sultana-61ee6",
  storageBucket: "sultana-61ee6.firebasestorage.app",
  messagingSenderId: "391549056511",
  appId: "1:391549056511:web:df125d3c1120df9e1923ca",
  measurementId: "G-S9QD1LJG2R",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

isSupported()
  .then((supported) => {
    if (supported) getAnalytics(app);
  })
  .catch(() => {});

const $ = (id) => document.getElementById(id);

let authMode = "signin";
let dashTab = "account";
let lang = localStorage.getItem("sultana_lang") === "bn" ? "bn" : "en";
let isPasswordVisible = false;

const copy = {
  en: {
    navOverview: "Overview",
    navFeatures: "Features",
    navSetup: "Setup",
    headerSignIn: "Sign In",
    headerSignOut: "Sign Out",
    loadingText: "Checking sign-in status...",
    heroTitle: "Secure account access built on Firebase",
    heroSubtitle:
      "Sign in with email or Google, manage your profile, verify your email address, and keep private notes in a clean member workspace.",
    tabSignin: "Sign In",
    tabSignup: "Create Account",
    tabReset: "Reset Password",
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
    switchToSignup: "New here? Create an account",
    switchToSignin: "Already have an account? Sign in",
    photoCaptionTitle: "Connected project",
    photoCaptionMeta: "sultana-61ee6 · Email & Google Auth",
    capHeading: "Everything required for real user authentication",
    capSubheading:
      "Built purely with HTML, CSS, and JavaScript—ready to run directly on GitHub Pages with no build tools.",
    feat1Title: "Email & Google Sign-In",
    feat1Body:
      "Full account creation, login, password reset, and Google sign-in powered by official Firebase Authentication.",
    feat2Title: "Protected Member Workspace",
    feat2Body:
      "Signed-in users can verify their email, update their name and password, copy their UID, and save private notes.",
    feat3Title: "Direct GitHub Pages Hosting",
    feat3Body:
      "Uses only index.html, style.css, and app.js so GitHub Pages serves your live website instantly.",
    setupHeading: "Firebase setup for your live URL",
    setupSubheading:
      "Make sure your live hostname is authorized in Firebase Console so Google Sign-In works smoothly.",
    domainNoteTitle: "Authorized domain",
    domainNoteBody:
      "Open Firebase Console → Authentication → Settings → Authorized domains and add the domain below:",
    copyDomain: "Copy domain",
    copied: "Copied",
    memberLabel: "Member Workspace",
    welcomePrefix: "Welcome back",
    dashLangToggle: "বাংলা",
    sendVerify: "Send Verification Email",
    refresh: "Refresh Status",
    dtabAccount: "Account",
    dtabSecurity: "Profile & Security",
    dtabNotes: "Personal Notes",
    accountDetailsHeading: "Account Details",
    lblDetailName: "Display name",
    lblDetailEmail: "Email address",
    lblDetailStatus: "Verification",
    lblDetailProvider: "Sign-in method",
    lblDetailUid: "User ID",
    lblDetailCreated: "Created on",
    lblDetailLast: "Last sign-in",
    copyUid: "Copy",
    verified: "Email verified",
    unverified: "Email not verified",
    profileTitle: "Display Name",
    lblNewName: "Display name",
    saveNameBtn: "Save Name",
    passwordTitle: "Change Password",
    lblNewPassword: "New password",
    updatePasswordBtn: "Update Password",
    resetSectionTitle: "Password Reset Email",
    sendResetEmailBtn: "Send Reset Email",
    dangerTitle: "Delete Account",
    dangerBody:
      "Permanently remove this account from Firebase Authentication. This cannot be undone.",
    openDeleteModalBtn: "Delete Account",
    notePlaceholder: "Write a quick note or reminder...",
    addNoteBtn: "Add Note",
    notesEmpty: "No notes yet. Add your first note above.",
    removeNote: "Remove",
    deleteModalTitle: "Delete your account?",
    deleteModalBody:
      "Your Firebase Authentication account will be permanently deleted.",
    cancelBtn: "Cancel",
    confirmDeleteBtn: "Yes, Delete Account",
    footerRights: "© 2026 Sultana Portal",
    backToTop: "Back to top",
    missingFields: "Please fill in all required fields.",
    shortPassword: "Password must be at least 6 characters.",
    resetSent: "Password reset link sent. Check your inbox and spam folder.",
    verifySent: "Verification email sent. Open the link then click Refresh Status.",
    verifyRefreshed: "Account verification status refreshed.",
    nameSaved: "Display name updated successfully.",
    pwSaved: "Password updated successfully.",
  },
  bn: {
    navOverview: "পরিচিতি",
    navFeatures: "সুবিধাসমূহ",
    navSetup: "সেটআপ",
    headerSignIn: "সাইন ইন",
    headerSignOut: "সাইন আউট",
    loadingText: "সাইন-ইন অবস্থা যাচাই করা হচ্ছে...",
    heroTitle: "Firebase দিয়ে নিরাপদ অ্যাকাউন্ট লগইন পোর্টাল",
    heroSubtitle:
      "ইমেইল অথবা Google দিয়ে সাইন ইন করুন, প্রোফাইল ও পাসওয়ার্ড পরিচালনা করুন এবং নিজের ব্যক্তিগত নোট সংরক্ষণ করুন।",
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
    switchToSignup: "নতুন ব্যবহারকারী? অ্যাকাউন্ট খুলুন",
    switchToSignin: "আগে থেকেই অ্যাকাউন্ট আছে? সাইন ইন করুন",
    photoCaptionTitle: "সংযুক্ত প্রজেক্ট",
    photoCaptionMeta: "sultana-61ee6 · ইমেইল ও Google অথেনটিকেশন",
    capHeading: "আসল Firebase Authentication-এর সম্পূর্ণ সুবিধা",
    capSubheading:
      "সম্পূর্ণ HTML, CSS ও JavaScript দিয়ে তৈরি—কোনো বিল্ড টুল ছাড়াই সরাসরি GitHub Pages-এ চলবে।",
    feat1Title: "ইমেইল ও Google সাইন-ইন",
    feat1Body:
      "অফিশিয়াল Firebase Authentication ব্যবহার করে অ্যাকাউন্ট তৈরি, লগইন, পাসওয়ার্ড রিসেট ও Google সাইন-ইন।",
    feat2Title: "সুরক্ষিত মেম্বার ড্যাশবোর্ড",
    feat2Body:
      "লগইনের পর ইমেইল ভেরিফাই, নাম ও পাসওয়ার্ড পরিবর্তন, UID কপি এবং ব্যক্তিগত নোট সংরক্ষণের সুবিধা।",
    feat3Title: "সরাসরি GitHub Pages হোস্টিং",
    feat3Body:
      "শুধু index.html, style.css এবং app.js থাকায় GitHub Pages-এ সাথে সাথেই লাইভ চলবে।",
    setupHeading: "আপনার লাইভ URL-এর জন্য Firebase সেটআপ",
    setupSubheading:
      "Google সাইন-ইন চালু রাখতে Firebase Console-এ আপনার লাইভ ডোমেইনটি যোগ করুন।",
    domainNoteTitle: "অনুমোদিত ডোমেইন",
    domainNoteBody:
      "Firebase Console → Authentication → Settings → Authorized domains-এ গিয়ে নিচের ডোমেইনটি যোগ করুন:",
    copyDomain: "ডোমেইন কপি করুন",
    copied: "কপি হয়েছে",
    memberLabel: "মেম্বার ওয়ার্কস্পেস",
    welcomePrefix: "স্বাগতম",
    dashLangToggle: "English",
    sendVerify: "ভেরিফিকেশন ইমেইল পাঠান",
    refresh: "স্ট্যাটাস রিফ্রেশ",
    dtabAccount: "অ্যাকাউন্ট",
    dtabSecurity: "প্রোফাইল ও নিরাপত্তা",
    dtabNotes: "ব্যক্তিগত নোট",
    accountDetailsHeading: "অ্যাকাউন্টের তথ্য",
    lblDetailName: "নাম",
    lblDetailEmail: "ইমেইল ঠিকানা",
    lblDetailStatus: "ভেরিফিকেশন",
    lblDetailProvider: "সাইন-ইন পদ্ধতি",
    lblDetailUid: "ইউজার আইডি",
    lblDetailCreated: "তৈরির তারিখ",
    lblDetailLast: "সর্বশেষ সাইন-ইন",
    copyUid: "কপি",
    verified: "ইমেইল ভেরিফায়েড",
    unverified: "ইমেইল ভেরিফাই করা হয়নি",
    profileTitle: "প্রদর্শিত নাম",
    lblNewName: "প্রদর্শিত নাম",
    saveNameBtn: "নাম সংরক্ষণ করুন",
    passwordTitle: "পাসওয়ার্ড পরিবর্তন",
    lblNewPassword: "নতুন পাসওয়ার্ড",
    updatePasswordBtn: "পাসওয়ার্ড আপডেট করুন",
    resetSectionTitle: "পাসওয়ার্ড রিসেট ইমেইল",
    sendResetEmailBtn: "রিসেট ইমেইল পাঠান",
    dangerTitle: "অ্যাকাউন্ট মুছে ফেলুন",
    dangerBody:
      "Firebase Authentication থেকে এই অ্যাকাউন্টটি স্থায়ীভাবে মুছে ফেলা হবে।",
    openDeleteModalBtn: "অ্যাকাউন্ট ডিলিট করুন",
    notePlaceholder: "একটি নোট বা রিমাইন্ডার লিখুন...",
    addNoteBtn: "নোট যোগ করুন",
    notesEmpty: "এখনো কোনো নোট নেই। উপরে একটি নোট যোগ করুন।",
    removeNote: "মুছুন",
    deleteModalTitle: "অ্যাকাউন্টটি মুছে ফেলবেন?",
    deleteModalBody:
      "আপনার Firebase Authentication অ্যাকাউন্ট স্থায়ীভাবে মুছে যাবে।",
    cancelBtn: "বাতিল",
    confirmDeleteBtn: "হ্যাঁ, মুছে ফেলুন",
    footerRights: "© ২০২৬ Sultana Portal",
    backToTop: "উপরে যান",
    missingFields: "সব প্রয়োজনীয় ঘর পূরণ করুন।",
    shortPassword: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
    resetSent: "পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। ইনবক্স ও স্প্যাম ফোল্ডার চেক করুন।",
    verifySent: "ভেরিফিকেশন ইমেইল পাঠানো হয়েছে। লিংকে ক্লিক করে স্ট্যাটাস রিফ্রেশ করুন।",
    verifyRefreshed: "ভেরিফিকেশন স্ট্যাটাস আপডেট হয়েছে।",
    nameSaved: "নাম সফলভাবে আপডেট হয়েছে।",
    pwSaved: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।",
  },
};

function formatAuthError(err) {
  const code = err && err.code ? String(err.code) : "";
  const host = window.location.hostname || "sultanaislamjara2019-sys.github.io";
  const messagesEn = {
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/invalid-credential": "Incorrect email or password. Please check and try again.",
    "auth/user-not-found": "No account found with that email address.",
    "auth/wrong-password": "Incorrect password. Please try again.",
    "auth/email-already-in-use": "An account already exists with this email address.",
    "auth/weak-password": "Password must be at least 6 characters long.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
    "auth/popup-closed-by-user": "Sign-in window was closed before completing.",
    "auth/popup-blocked": "Browser blocked the popup. Please allow popups and retry.",
    "auth/unauthorized-domain":
      'This domain ("' +
      host +
      '") is not authorized yet. Add it in Firebase Console → Authentication → Settings → Authorized domains.',
    "auth/operation-not-allowed":
      "Enable this sign-in method in Firebase Console → Authentication → Sign-in method.",
    "auth/requires-recent-login":
      "For security, please sign out and sign in again before making this change.",
  };
  const messagesBn = {
    "auth/invalid-email": "সঠিক ইমেইল ঠিকানা লিখুন।",
    "auth/invalid-credential": "ইমেইল অথবা পাসওয়ার্ড ভুল। আবার চেষ্টা করুন।",
    "auth/user-not-found": "এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি।",
    "auth/wrong-password": "পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।",
    "auth/email-already-in-use": "এই ইমেইল দিয়ে আগেই একটি অ্যাকাউন্ট খোলা আছে।",
    "auth/weak-password": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
    "auth/too-many-requests": "অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
    "auth/popup-closed-by-user": "সাইন-ইন সম্পন্ন হওয়ার আগেই উইন্ডোটি বন্ধ হয়েছে।",
    "auth/popup-blocked": "ব্রাউজার পপ-আপ ব্লক করেছে। পপ-আপ অনুমতি দিয়ে চেষ্টা করুন।",
    "auth/unauthorized-domain":
      'এই ডোমেইনটি ("' +
      host +
      '") অনুমোদিত নয়। Firebase Console → Authentication → Settings → Authorized domains-এ এটি যোগ করুন।',
    "auth/operation-not-allowed":
      "Firebase Console → Authentication → Sign-in method থেকে এই পদ্ধতিটি চালু করুন।",
    "auth/requires-recent-login":
      "নিরাপত্তার জন্য এই পরিবর্তনের আগে লগআউট করে পুনরায় সাইন-ইন করুন।",
  };
  const table = lang === "bn" ? messagesBn : messagesEn;
  if (code && table[code]) return table[code];
  return (err && err.message ? err.message : "Something went wrong.").replace(/^Firebase:\s*/i, "");
}

function showAlert(el, message, type = "error") {
  el.textContent = message;
  el.className = "alert " + type;
  el.classList.remove("hidden");
}

function clearAlert(el) {
  el.textContent = "";
  el.classList.add("hidden");
}

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  return ok;
}

function updateLanguage() {
  const t = copy[lang];
  $("navOverview").textContent = t.navOverview;
  $("navFeatures").textContent = t.navFeatures;
  $("navSetup").textContent = t.navSetup;
  $("headerActionBtn").textContent = auth.currentUser ? t.headerSignOut : t.headerSignIn;
  $("loadingText").textContent = t.loadingText;
  $("heroTitle").textContent = t.heroTitle;
  $("heroSubtitle").textContent = t.heroSubtitle;
  $("tabSignin").textContent = t.tabSignin;
  $("tabSignup").textContent = t.tabSignup;
  $("tabReset").textContent = t.tabReset;
  $("labelName").textContent = t.labelName;
  $("labelEmail").textContent = t.labelEmail;
  $("labelPassword").textContent = t.labelPassword;
  $("togglePasswordBtn").textContent = isPasswordVisible ? t.hide : t.show;
  $("orDividerText").textContent = t.orText;
  $("googleBtnText").textContent = t.googleBtn;
  $("photoCaptionTitle").textContent = t.photoCaptionTitle;
  $("photoCaptionMeta").textContent = t.photoCaptionMeta;
  $("capHeading").textContent = t.capHeading;
  $("capSubheading").textContent = t.capSubheading;
  $("feat1Title").textContent = t.feat1Title;
  $("feat1Body").textContent = t.feat1Body;
  $("feat2Title").textContent = t.feat2Title;
  $("feat2Body").textContent = t.feat2Body;
  $("feat3Title").textContent = t.feat3Title;
  $("feat3Body").textContent = t.feat3Body;
  $("setupHeading").textContent = t.setupHeading;
  $("setupSubheading").textContent = t.setupSubheading;
  $("domainNoteTitle").textContent = t.domainNoteTitle;
  $("domainNoteBody").textContent = t.domainNoteBody;
  $("copyHostBtn").textContent = t.copyDomain;
  $("memberLabel").textContent = t.memberLabel;
  $("dashLangBtn").textContent = t.dashLangToggle;
  $("sendVerifyBtn").textContent = t.sendVerify;
  $("refreshBtn").textContent = t.refresh;
  $("dashSignOutBtn").textContent = t.headerSignOut;
  $("dtabAccount").textContent = t.dtabAccount;
  $("dtabSecurity").textContent = t.dtabSecurity;
  $("dtabNotes").textContent = t.dtabNotes;
  $("accountDetailsHeading").textContent = t.accountDetailsHeading;
  $("lblDetailName").textContent = t.lblDetailName;
  $("lblDetailEmail").textContent = t.lblDetailEmail;
  $("lblDetailStatus").textContent = t.lblDetailStatus;
  $("lblDetailProvider").textContent = t.lblDetailProvider;
  $("lblDetailUid").textContent = t.lblDetailUid;
  $("lblDetailCreated").textContent = t.lblDetailCreated;
  $("lblDetailLast").textContent = t.lblDetailLast;
  $("copyUidBtn").textContent = t.copyUid;
  $("profileTitle").textContent = t.profileTitle;
  $("lblNewName").textContent = t.lblNewName;
  $("saveNameBtn").textContent = t.saveNameBtn;
  $("passwordTitle").textContent = t.passwordTitle;
  $("lblNewPassword").textContent = t.lblNewPassword;
  $("updatePasswordBtn").textContent = t.updatePasswordBtn;
  $("resetSectionTitle").textContent = t.resetSectionTitle;
  $("sendResetEmailBtn").textContent = t.sendResetEmailBtn;
  $("dangerTitle").textContent = t.dangerTitle;
  $("dangerBody").textContent = t.dangerBody;
  $("openDeleteModalBtn").textContent = t.openDeleteModalBtn;
  $("noteInput").placeholder = t.notePlaceholder;
  $("addNoteBtn").textContent = t.addNoteBtn;
  $("notesEmpty").textContent = t.notesEmpty;
  $("deleteModalTitle").textContent = t.deleteModalTitle;
  $("deleteModalBody").textContent = t.deleteModalBody;
  $("cancelDeleteBtn").textContent = t.cancelBtn;
  $("confirmDeleteBtn").textContent = t.confirmDeleteBtn;
  $("footerRights").textContent = t.footerRights;
  $("footerLangBtn").textContent = lang === "en" ? "বাংলা" : "English";
  $("backToTopLink").textContent = t.backToTop;

  $("langEnBtn").classList.toggle("active", lang === "en");
  $("langBnBtn").classList.toggle("active", lang === "bn");

  updateAuthModeUI();
  if (auth.currentUser) {
    renderDashboard(auth.currentUser);
  }
}

function setLang(next) {
  lang = next;
  localStorage.setItem("sultana_lang", lang);
  updateLanguage();
}

function updateAuthModeUI() {
  const t = copy[lang];
  document.querySelectorAll(".tab").forEach((btn) => {
    const active = btn.dataset.mode === authMode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  $("nameGroup").classList.toggle("hidden", authMode !== "signup");
  $("passwordGroup").classList.toggle("hidden", authMode === "reset");
  $("googleSection").classList.toggle("hidden", authMode === "reset");
  if (authMode === "signin") {
    $("authSubmitBtn").textContent = t.signInBtn;
    $("switchModeBtn").textContent = t.switchToSignup;
  } else if (authMode === "signup") {
    $("authSubmitBtn").textContent = t.signUpBtn;
    $("switchModeBtn").textContent = t.switchToSignin;
  } else {
    $("authSubmitBtn").textContent = t.resetBtn;
    $("switchModeBtn").textContent = t.switchToSignin;
  }
}

function setAuthMode(nextMode) {
  authMode = nextMode;
  clearAlert($("authAlert"));
  updateAuthModeUI();
}

function setDashTab(nextTab) {
  dashTab = nextTab;
  clearAlert($("dashAlert"));
  document.querySelectorAll(".dash-tab").forEach((btn) => {
    const active = btn.dataset.dtab === dashTab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  $("panelAccount").classList.toggle("hidden", dashTab !== "account");
  $("panelSecurity").classList.toggle("hidden", dashTab !== "security");
  $("panelNotes").classList.toggle("hidden", dashTab !== "notes");
}

function getNotesKey(uid) {
  return "sultana_notes_" + uid;
}

function loadNotes(uid) {
  try {
    const raw = localStorage.getItem(getNotesKey(uid));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveNotes(uid, notes) {
  try {
    localStorage.setItem(getNotesKey(uid), JSON.stringify(notes));
  } catch {
    // Ignore storage errors
  }
}

function renderNotes(uid) {
  const list = $("notesList");
  const notes = loadNotes(uid);
  list.innerHTML = "";
  $("notesEmpty").classList.toggle("hidden", notes.length > 0);
  notes.forEach((note) => {
    const li = document.createElement("li");
    li.className = "note-item";

    const content = document.createElement("div");
    const p = document.createElement("p");
    p.textContent = note.text;
    const time = document.createElement("p");
    time.className = "note-time mono";
    time.textContent = note.createdAt;
    content.appendChild(p);
    content.appendChild(time);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-sm";
    removeBtn.textContent = copy[lang].removeNote;
    removeBtn.addEventListener("click", () => {
      const updated = loadNotes(uid).filter((item) => item.id !== note.id);
      saveNotes(uid, updated);
      renderNotes(uid);
    });

    li.appendChild(content);
    li.appendChild(removeBtn);
    list.appendChild(li);
  });
}

function renderDashboard(user) {
  const t = copy[lang];
  const display = user.displayName || (user.email ? user.email.split("@")[0] : "Member");
  $("welcomeHeading").textContent = t.welcomePrefix + ", " + display;
  $("detailName").textContent = user.displayName || "—";
  $("detailEmail").textContent = user.email || "—";
  $("detailStatus").textContent = user.emailVerified ? t.verified : t.unverified;
  $("detailProvider").textContent =
    user.providerData[0] && user.providerData[0].providerId === "google.com"
      ? "Google"
      : "Email / Password";
  $("detailUid").textContent = user.uid;
  $("detailCreated").textContent = user.metadata.creationTime || "—";
  $("detailLast").textContent = user.metadata.lastSignInTime || "—";
  $("newDisplayName").value = user.displayName || "";
  $("resetSectionEmail").textContent = user.email || "";
  $("sendVerifyBtn").classList.toggle("hidden", user.emailVerified);
  renderNotes(user.uid);
}

// Show live hostname
const hostText = window.location.hostname || "sultanaislamjara2019-sys.github.io";
$("currentHostCode").textContent = hostText;

// Event Listeners
$("langEnBtn").addEventListener("click", () => setLang("en"));
$("langBnBtn").addEventListener("click", () => setLang("bn"));
$("dashLangBtn").addEventListener("click", () => setLang(lang === "en" ? "bn" : "en"));
$("footerLangBtn").addEventListener("click", () => setLang(lang === "en" ? "bn" : "en"));

$("headerActionBtn").addEventListener("click", () => {
  if (auth.currentUser) {
    signOut(auth);
  } else {
    $("authSection").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => $("email").focus(), 300);
  }
});

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => setAuthMode(btn.dataset.mode));
});

$("switchModeBtn").addEventListener("click", () => {
  setAuthMode(authMode === "signin" ? "signup" : "signin");
});

$("togglePasswordBtn").addEventListener("click", () => {
  isPasswordVisible = !isPasswordVisible;
  $("password").type = isPasswordVisible ? "text" : "password";
  $("togglePasswordBtn").textContent = isPasswordVisible ? copy[lang].hide : copy[lang].show;
});

$("authForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  clearAlert($("authAlert"));
  const email = $("email").value.trim();
  const password = $("password").value;
  const fullName = $("fullName").value.trim();
  const t = copy[lang];

  if (!email || (authMode !== "reset" && !password)) {
    showAlert($("authAlert"), t.missingFields);
    return;
  }
  if (authMode !== "reset" && password.length < 6) {
    showAlert($("authAlert"), t.shortPassword);
    return;
  }

  $("authSubmitBtn").disabled = true;
  try {
    if (authMode === "signin") {
      await signInWithEmailAndPassword(auth, email, password);
    } else if (authMode === "signup") {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (fullName) {
        await updateProfile(cred.user, { displayName: fullName });
      }
    } else {
      await sendPasswordResetEmail(auth, email);
      showAlert($("authAlert"), t.resetSent, "success");
    }
  } catch (err) {
    showAlert($("authAlert"), formatAuthError(err));
  } finally {
    $("authSubmitBtn").disabled = false;
  }
});

$("googleBtn").addEventListener("click", async () => {
  clearAlert($("authAlert"));
  $("googleBtn").disabled = true;
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    showAlert($("authAlert"), formatAuthError(err));
  } finally {
    $("googleBtn").disabled = false;
  }
});

$("copyHostBtn").addEventListener("click", async () => {
  const ok = await copyText(hostText);
  if (ok) {
    $("copyHostBtn").textContent = copy[lang].copied;
    setTimeout(() => {
      $("copyHostBtn").textContent = copy[lang].copyDomain;
    }, 1800);
  }
});

// Dashboard listeners
document.querySelectorAll(".dash-tab").forEach((btn) => {
  btn.addEventListener("click", () => setDashTab(btn.dataset.dtab));
});

$("dashSignOutBtn").addEventListener("click", () => signOut(auth));

$("copyUidBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  const ok = await copyText(auth.currentUser.uid);
  if (ok) {
    $("copyUidBtn").textContent = copy[lang].copied;
    setTimeout(() => {
      $("copyUidBtn").textContent = copy[lang].copyUid;
    }, 1800);
  }
});

$("sendVerifyBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  try {
    await sendEmailVerification(auth.currentUser);
    showAlert($("dashAlert"), copy[lang].verifySent, "success");
  } catch (err) {
    showAlert($("dashAlert"), formatAuthError(err));
  }
});

$("refreshBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  try {
    await reload(auth.currentUser);
    renderDashboard(auth.currentUser);
    showAlert($("dashAlert"), copy[lang].verifyRefreshed, "success");
  } catch (err) {
    showAlert($("dashAlert"), formatAuthError(err));
  }
});

$("profileForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  try {
    await updateProfile(auth.currentUser, { displayName: $("newDisplayName").value.trim() });
    await reload(auth.currentUser);
    renderDashboard(auth.currentUser);
    showAlert($("dashAlert"), copy[lang].nameSaved, "success");
  } catch (err) {
    showAlert($("dashAlert"), formatAuthError(err));
  }
});

$("passwordForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  const nextPw = $("newPassword").value;
  if (nextPw.length < 6) {
    showAlert($("dashAlert"), copy[lang].shortPassword);
    return;
  }
  try {
    await updatePassword(auth.currentUser, nextPw);
    $("newPassword").value = "";
    showAlert($("dashAlert"), copy[lang].pwSaved, "success");
  } catch (err) {
    showAlert($("dashAlert"), formatAuthError(err));
  }
});

$("sendResetEmailBtn").addEventListener("click", async () => {
  if (!auth.currentUser || !auth.currentUser.email) return;
  clearAlert($("dashAlert"));
  try {
    await sendPasswordResetEmail(auth, auth.currentUser.email);
    showAlert($("dashAlert"), copy[lang].resetSent, "success");
  } catch (err) {
    showAlert($("dashAlert"), formatAuthError(err));
  }
});

$("noteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!auth.currentUser) return;
  const text = $("noteInput").value.trim();
  if (!text) return;
  const notes = loadNotes(auth.currentUser.uid);
  notes.unshift({
    id: String(Date.now()),
    text,
    createdAt: new Date().toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
  saveNotes(auth.currentUser.uid, notes);
  $("noteInput").value = "";
  renderNotes(auth.currentUser.uid);
});

$("openDeleteModalBtn").addEventListener("click", () => {
  $("deleteModal").classList.remove("hidden");
});

$("cancelDeleteBtn").addEventListener("click", () => {
  $("deleteModal").classList.add("hidden");
});

$("confirmDeleteBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  clearAlert($("dashAlert"));
  try {
    await deleteUser(auth.currentUser);
    $("deleteModal").classList.add("hidden");
  } catch (err) {
    $("deleteModal").classList.add("hidden");
    showAlert($("dashAlert"), formatAuthError(err));
  }
});

// Fallback images if assets fail to load
$("heroImg").addEventListener("error", () => {
  $("heroImg").style.display = "none";
});
$("studioImg").addEventListener("error", () => {
  $("studioImg").style.display = "none";
});

// Auth State Observer with safety timeout
const loadingTimeout = setTimeout(() => {
  $("loadingView").classList.add("hidden");
  if (!auth.currentUser) {
    $("publicView").classList.remove("hidden");
  }
}, 4000);

onAuthStateChanged(
  auth,
  (user) => {
    clearTimeout(loadingTimeout);
    $("loadingView").classList.add("hidden");
    if (user) {
      $("publicView").classList.add("hidden");
      $("dashboardView").classList.remove("hidden");
      $("headerActionBtn").textContent = copy[lang].headerSignOut;
      renderDashboard(user);
    } else {
      $("dashboardView").classList.add("hidden");
      $("publicView").classList.remove("hidden");
      $("headerActionBtn").textContent = copy[lang].headerSignIn;
    }
  },
  () => {
    clearTimeout(loadingTimeout);
    $("loadingView").classList.add("hidden");
    $("publicView").classList.remove("hidden");
  }
);

updateLanguage();
