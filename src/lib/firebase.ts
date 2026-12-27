import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

export const firebaseConfig = {
  apiKey: 'AIzaSyBBAVFiwc7rGiuBLReK9dfRfvQVEJdpGTo',
  authDomain: 'sultana-61ee6.firebaseapp.com',
  projectId: 'sultana-61ee6',
  storageBucket: 'sultana-61ee6.firebasestorage.app',
  messagingSenderId: '391549056511',
  appId: '1:391549056511:web:df125d3c1120df9e1923ca',
  measurementId: 'G-S9QD1LJG2R',
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics is optional in restricted environments or when blocked.
    });
}

export type Lang = 'en' | 'bn';

export function formatAuthError(error: unknown, lang: Lang): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
  const host = typeof window !== 'undefined' ? window.location.hostname : 'username.github.io';

  const messagesEn: Record<string, string> = {
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with that email address.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/invalid-credential': 'Incorrect email or password. Please check and try again.',
    'auth/email-already-in-use': 'An account already exists with this email address.',
    'auth/weak-password': 'Password should be at least 6 characters long.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
    'auth/network-request-failed': 'Network error. Check your internet connection.',
    'auth/popup-closed-by-user': 'Sign-in window was closed before completing.',
    'auth/popup-blocked': 'Browser blocked the sign-in popup. Please allow popups and retry.',
    'auth/unauthorized-domain': `This domain (${host}) is not authorized in Firebase yet. Go to Firebase Console → Authentication → Settings → Authorized domains and add "${host}".`,
    'auth/operation-not-allowed':
      'This sign-in method is not enabled in Firebase Console → Authentication → Sign-in method.',
    'auth/configuration-not-found':
      'Firebase Authentication is not configured yet for this project. Enable it in Firebase Console → Authentication.',
    'auth/api-key-not-valid':
      'The Firebase API key is invalid. Check your firebaseConfig values.',
    'auth/account-exists-with-different-credential':
      'An account already exists with the same email using a different sign-in method.',
    'auth/internal-error':
      'Authentication failed due to an internal error. Please retry or check your Firebase Console settings.',
    'auth/requires-recent-login':
      'For security, please sign out and sign in again before making this change.',
  };

  const messagesBn: Record<string, string> = {
    'auth/invalid-email': 'সঠিক ইমেইল ঠিকানা লিখুন।',
    'auth/user-disabled': 'এই অ্যাকাউন্টটি নিষ্ক্রিয় করা হয়েছে।',
    'auth/user-not-found': 'এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি।',
    'auth/wrong-password': 'পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।',
    'auth/invalid-credential': 'ইমেইল অথবা পাসওয়ার্ড ভুল। দয়া করে যাচাই করে আবার চেষ্টা করুন।',
    'auth/email-already-in-use': 'এই ইমেইল দিয়ে আগেই একটি অ্যাকাউন্ট খোলা হয়েছে।',
    'auth/weak-password': 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।',
    'auth/too-many-requests': 'অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ অপেক্ষা করে আবার চেষ্টা করুন।',
    'auth/network-request-failed': 'ইন্টারনেট সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
    'auth/popup-closed-by-user': 'সাইন-ইন সম্পন্ন হওয়ার আগেই উইন্ডোটি বন্ধ করা হয়েছে।',
    'auth/popup-blocked': 'ব্রাউজার পপ-আপ ব্লক করেছে। অনুগ্রহ করে পপ-আপ অনুমতি দিয়ে চেষ্টা করুন।',
    'auth/unauthorized-domain': `এই ডোমেইনটি (${host}) এখনো Firebase-এ অনুমোদিত নয়। Firebase Console → Authentication → Settings → Authorized domains-এ গিয়ে "${host}" যোগ করুন।`,
    'auth/operation-not-allowed':
      'এই সাইন-ইন পদ্ধতিটি Firebase Console → Authentication → Sign-in method থেকে চালু করা নেই।',
    'auth/configuration-not-found':
      'এই প্রজেক্টে Firebase Authentication এখনো সেটআপ করা নেই। Firebase Console → Authentication থেকে চালু করুন।',
    'auth/api-key-not-valid':
      'Firebase API key সঠিক নয়। আপনার firebaseConfig যাচাই করুন।',
    'auth/account-exists-with-different-credential':
      'এই ইমেইল দিয়ে অন্য একটি সাইন-ইন পদ্ধতিতে অ্যাকাউন্ট খোলা আছে।',
    'auth/internal-error':
      'অভ্যন্তরীণ ত্রুটির কারণে লগইন হয়নি। আবার চেষ্টা করুন বা Firebase Console সেটিংস চেক করুন।',
    'auth/requires-recent-login':
      'নিরাপত্তার জন্য এই পরিবর্তনটি করার আগে লগআউট করে পুনরায় সাইন-ইন করুন।',
  };

  const table = lang === 'bn' ? messagesBn : messagesEn;
  if (code && table[code]) {
    return table[code];
  }

  if (error instanceof Error && error.message) {
    return error.message.replace(/^Firebase:\s*/i, '');
  }

  return lang === 'bn'
    ? 'কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।'
    : 'Something went wrong. Please try again.';
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframes
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}
