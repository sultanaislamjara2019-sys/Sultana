import type { Lang } from './firebase';

export const copy: Record<
  Lang,
  {
    brand: string;
    nav: {
      overview: string;
      security: string;
      deploy: string;
      export: string;
      signIn: string;
    };
    hero: {
      headline: string;
      subtitle: string;
      photoCaptionTitle: string;
      photoCaptionMeta: string;
    };
    auth: {
      tabs: {
        signin: string;
        signup: string;
        reset: string;
      };
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      password: string;
      passwordPlaceholder: string;
      showPassword: string;
      hidePassword: string;
      signInBtn: string;
      createAccountBtn: string;
      resetBtn: string;
      orContinue: string;
      googleBtn: string;
      resetSent: string;
      signupSuccess: string;
      missingFields: string;
      shortPassword: string;
      loading: string;
      switchToSignup: string;
      switchToSignin: string;
    };
    capabilities: {
      heading: string;
      subheading: string;
      items: Array<{
        index: string;
        title: string;
        description: string;
      }>;
    };
    deploy: {
      heading: string;
      subheading: string;
      imageAlt: string;
      steps: Array<{
        number: string;
        title: string;
        body: string;
      }>;
      firebaseNoteTitle: string;
      firebaseNoteBody: string;
    };
    exporter: {
      heading: string;
      subheading: string;
      copyBtn: string;
      copiedBtn: string;
      downloadBtn: string;
      downloadAllBtn: string;
      downloadedHint: string;
      files: Record<
        'index.html' | 'style.css' | 'app.js' | 'firestore.rules' | 'storage.rules',
        { label: string; description: string }
      >;
    };
    footer: {
      projectLabel: string;
      rights: string;
      top: string;
    };
    workspace: {
      tabs: {
        overview: string;
        security: string;
        notes: string;
        export: string;
      };
      signOut: string;
      memberLabel: string;
      welcomePrefix: string;
      verified: string;
      unverified: string;
      sendVerifyBtn: string;
      checkStatusBtn: string;
      verifySent: string;
      verifyRefreshed: string;
      accountDetails: string;
      fields: {
        name: string;
        email: string;
        provider: string;
        uid: string;
        created: string;
        lastSignIn: string;
        status: string;
      };
      copyUid: string;
      uidCopied: string;
      activityTitle: string;
      activityEmpty: string;
      securityHeading: string;
      profileSection: string;
      saveProfileBtn: string;
      profileSaved: string;
      passwordSection: string;
      newPasswordLabel: string;
      updatePasswordBtn: string;
      passwordUpdated: string;
      resetEmailSection: string;
      sendResetEmailBtn: string;
      resetEmailSent: string;
      dangerSection: string;
      dangerBody: string;
      deleteAccountBtn: string;
      confirmDeleteTitle: string;
      confirmDeleteBody: string;
      cancelBtn: string;
      confirmDeleteBtn: string;
      notesHeading: string;
      notesSubheading: string;
      notePlaceholder: string;
      addNoteBtn: string;
      notesEmpty: string;
      deleteNote: string;
    };
    loadingScreen: string;
  }
> = {
  en: {
    brand: 'Sultana',
    nav: {
      overview: 'Overview',
      security: 'Security',
      deploy: 'GitHub Pages',
      export: 'HTML/CSS/JS',
      signIn: 'Sign In',
    },
    hero: {
      headline: 'Secure account access built on Firebase',
      subtitle:
        'Sign in with email or Google, manage your profile inside a protected workspace, and download clean HTML, CSS, and JavaScript files ready for GitHub Pages.',
      photoCaptionTitle: 'Connected project',
      photoCaptionMeta: 'sultana-61ee6 · Email & Google Auth',
    },
    auth: {
      tabs: {
        signin: 'Sign In',
        signup: 'Create Account',
        reset: 'Reset Password',
      },
      fullName: 'Full name',
      fullNamePlaceholder: 'Sultana Islam',
      email: 'Email address',
      emailPlaceholder: 'name@example.com',
      password: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      signInBtn: 'Sign In',
      createAccountBtn: 'Create Account',
      resetBtn: 'Send Reset Link',
      orContinue: 'or continue with',
      googleBtn: 'Continue with Google',
      resetSent: 'Password reset link sent. Check your inbox and spam folder.',
      signupSuccess: 'Account created successfully. Welcome aboard.',
      missingFields: 'Please fill in all required fields.',
      shortPassword: 'Password must be at least 6 characters.',
      loading: 'Please wait...',
      switchToSignup: 'New here? Create an account',
      switchToSignin: 'Already have an account? Sign in',
    },
    capabilities: {
      heading: 'Everything required for real user authentication',
      subheading:
        'Directly connected to your Firebase project without mock logins or placeholder credentials.',
      items: [
        {
          index: '01.',
          title: 'Email, Password & Google Sign-In',
          description:
            'Full registration, login, password reset, and Google account sign-in using official Firebase Authentication.',
        },
        {
          index: '02.',
          title: 'Protected Member Workspace',
          description:
            'Authenticated users access profile editing, email verification, password updates, session details, and private notes.',
        },
        {
          index: '03.',
          title: 'Standalone HTML, CSS & JS Export',
          description:
            'Download three self-contained static files pre-configured for sultana-61ee6 and publish live on GitHub Pages in minutes.',
        },
      ],
    },
    deploy: {
      heading: 'Publish your live URL on GitHub Pages',
      subheading:
        'No build server needed. Upload the exported index.html, style.css, and app.js files straight to a public repository.',
      imageAlt: 'Bright minimalist workspace studio',
      steps: [
        {
          number: '01.',
          title: 'Create a GitHub repository',
          body: 'Open github.com, click New repository, give it a name (for example sultana-auth), set it to Public, and create it.',
        },
        {
          number: '02.',
          title: 'Upload index.html, style.css & app.js',
          body: 'Click Add file → Upload files, select all three files downloaded below, and commit your changes to the main branch.',
        },
        {
          number: '03.',
          title: 'Enable GitHub Pages',
          body: 'Go to Settings → Pages, choose Deploy from a branch, pick main and / (root), then save to get your live HTTPS link.',
        },
      ],
      firebaseNoteTitle: 'Important Firebase step for your live URL',
      firebaseNoteBody:
        'In Firebase Console open Authentication → Settings → Authorized domains and add your GitHub Pages hostname (for example username.github.io). Also make sure Email/Password and Google are enabled under Sign-in method.',
    },
    exporter: {
      heading: 'Ready-to-upload HTML, CSS & JS files',
      subheading:
        'Your exact Firebase configuration (sultana-61ee6) is already included using the official Firebase CDN ES modules.',
      copyBtn: 'Copy Code',
      copiedBtn: 'Copied',
      downloadBtn: 'Download',
      downloadAllBtn: 'Download All 5 Files',
      downloadedHint: 'Files downloaded. Upload web files to GitHub and paste rules in Firebase Console.',
      files: {
        'index.html': {
          label: 'index.html',
          description: 'Semantic page markup with sign-in, register, reset, and member dashboard.',
        },
        'style.css': {
          label: 'style.css',
          description: 'Responsive clean layout, accessible contrast, and typography.',
        },
        'app.js': {
          label: 'app.js',
          description: 'Firebase v11 Auth module with your sultana-61ee6 configuration.',
        },
        'firestore.rules': {
          label: 'firestore.rules',
          description: 'Secure owner-only Firestore rules. Paste into Firebase Console → Firestore Database → Rules.',
        },
        'storage.rules': {
          label: 'storage.rules',
          description: 'Secure owner-only Storage rules (images, max 5 MB). Paste into Firebase Console → Storage → Rules.',
        },
      },
    },
    footer: {
      projectLabel: 'Firebase Project: sultana-61ee6',
      rights: '© 2026 Sultana Portal',
      top: 'Back to top',
    },
    workspace: {
      tabs: {
        overview: 'Overview',
        security: 'Profile & Security',
        notes: 'Notes',
        export: 'GitHub Export',
      },
      signOut: 'Sign Out',
      memberLabel: 'Member Workspace',
      welcomePrefix: 'Welcome back',
      verified: 'Email verified',
      unverified: 'Email not verified',
      sendVerifyBtn: 'Send Verification Email',
      checkStatusBtn: 'Refresh Status',
      verifySent: 'Verification email sent. Open the link in your inbox, then click Refresh Status.',
      verifyRefreshed: 'Account verification status refreshed.',
      accountDetails: 'Account Details',
      fields: {
        name: 'Display name',
        email: 'Email address',
        provider: 'Sign-in method',
        uid: 'User ID',
        created: 'Created on',
        lastSignIn: 'Last sign-in',
        status: 'Verification',
      },
      copyUid: 'Copy',
      uidCopied: 'Copied',
      activityTitle: 'Recent Session Activity',
      activityEmpty: 'No session actions recorded yet on this browser.',
      securityHeading: 'Profile & Security Settings',
      profileSection: 'Display Name',
      saveProfileBtn: 'Save Name',
      profileSaved: 'Display name updated.',
      passwordSection: 'Change Password',
      newPasswordLabel: 'New password',
      updatePasswordBtn: 'Update Password',
      passwordUpdated: 'Password updated successfully.',
      resetEmailSection: 'Password Reset Email',
      sendResetEmailBtn: 'Send Reset Email',
      resetEmailSent: 'Reset link sent to your email address.',
      dangerSection: 'Delete Account',
      dangerBody: 'Permanently remove this account from Firebase Authentication. This action cannot be undone.',
      deleteAccountBtn: 'Delete Account',
      confirmDeleteTitle: 'Delete your account?',
      confirmDeleteBody: 'Your Firebase Authentication account will be permanently deleted.',
      cancelBtn: 'Cancel',
      confirmDeleteBtn: 'Yes, Delete Account',
      notesHeading: 'Personal Notes',
      notesSubheading: 'Saved locally in this browser for your account.',
      notePlaceholder: 'Write a quick note or reminder...',
      addNoteBtn: 'Add Note',
      notesEmpty: 'No notes yet. Add your first note above.',
      deleteNote: 'Remove',
    },
    loadingScreen: 'Checking sign-in status...',
  },
  bn: {
    brand: 'Sultana',
    nav: {
      overview: 'পরিচিতি',
      security: 'নিরাপত্তা',
      deploy: 'GitHub Pages',
      export: 'HTML/CSS/JS',
      signIn: 'সাইন ইন',
    },
    hero: {
      headline: 'Firebase দিয়ে নিরাপদ অ্যাকাউন্ট লগইন পোর্টাল',
      subtitle:
        'ইমেইল অথবা Google দিয়ে সাইন ইন করুন, প্রোফাইল ও পাসওয়ার্ড পরিচালনা করুন এবং GitHub Pages-এ লাইভ করার জন্য HTML, CSS ও JS ফাইল ডাউনলোড করুন।',
      photoCaptionTitle: 'সংযুক্ত প্রজেক্ট',
      photoCaptionMeta: 'sultana-61ee6 · ইমেইল ও Google অথেনটিকেশন',
    },
    auth: {
      tabs: {
        signin: 'সাইন ইন',
        signup: 'নতুন অ্যাকাউন্ট',
        reset: 'পাসওয়ার্ড রিসেট',
      },
      fullName: 'পূর্ণ নাম',
      fullNamePlaceholder: 'সুলতানা ইসলাম',
      email: 'ইমেইল ঠিকানা',
      emailPlaceholder: 'name@example.com',
      password: 'পাসওয়ার্ড',
      passwordPlaceholder: 'কমপক্ষে ৬ অক্ষর',
      showPassword: 'পাসওয়ার্ড দেখুন',
      hidePassword: 'পাসওয়ার্ড লুকান',
      signInBtn: 'সাইন ইন করুন',
      createAccountBtn: 'অ্যাকাউন্ট খুলুন',
      resetBtn: 'রিসেট লিংক পাঠান',
      orContinue: 'অথবা',
      googleBtn: 'Google দিয়ে চালিয়ে যান',
      resetSent: 'পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে। ইনবক্স ও স্প্যাম ফোল্ডার চেক করুন।',
      signupSuccess: 'অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।',
      missingFields: 'সব প্রয়োজনীয় ঘর পূরণ করুন।',
      shortPassword: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।',
      loading: 'অপেক্ষা করুন...',
      switchToSignup: 'নতুন ব্যবহারকারী? অ্যাকাউন্ট খুলুন',
      switchToSignin: 'আগে থেকেই অ্যাকাউন্ট আছে? সাইন ইন করুন',
    },
    capabilities: {
      heading: 'আসল Firebase Authentication-এর সম্পূর্ণ সুবিধা',
      subheading: 'কোনো নকল ডেটা নয়—সরাসরি আপনার sultana-61ee6 প্রজেক্টের সাথে যুক্ত।',
      items: [
        {
          index: '01.',
          title: 'ইমেইল, পাসওয়ার্ড ও Google সাইন-ইন',
          description:
            'অফিশিয়াল Firebase Authentication ব্যবহার করে অ্যাকাউন্ট তৈরি, লগইন, পাসওয়ার্ড রিসেট ও Google সাইন-ইন।',
        },
        {
          index: '02.',
          title: 'সুরক্ষিত মেম্বার ড্যাশবোর্ড',
          description:
            'লগইনের পর নাম পরিবর্তন, ইমেইল ভেরিফিকেশন, পাসওয়ার্ড আপডেট এবং ব্যক্তিগত নোট ব্যবহারের সুবিধা।',
        },
        {
          index: '03.',
          title: 'HTML, CSS ও JS ফাইল ডাউনলোড',
          description:
            'সরাসরি GitHub-এ আপলোড করে লাইভ URL বানানোর জন্য প্রস্তুত তিনটি আলাদা স্ট্যাটিক ফাইল।',
        },
      ],
    },
    deploy: {
      heading: 'GitHub Pages-এ আপনার লাইভ URL তৈরি করুন',
      subheading:
        'কোনো বিল্ড সার্ভার লাগবে না। নিচ থেকে index.html, style.css এবং app.js ডাউনলোড করে GitHub-এ আপলোড করুন।',
      imageAlt: 'পরিচ্ছন্ন আধুনিক ওয়ার্কস্পেস স্টুডিও',
      steps: [
        {
          number: '01.',
          title: 'নতুন GitHub Repository তৈরি করুন',
          body: 'github.com-এ গিয়ে New repository ক্লিক করুন, নাম দিন (যেমন sultana-auth), Public নির্বাচন করে তৈরি করুন।',
        },
        {
          number: '02.',
          title: 'index.html, style.css ও app.js আপলোড করুন',
          body: 'Add file → Upload files থেকে ডাউনলোড করা তিনটি ফাইল আপলোড করে Commit changes চাপুন।',
        },
        {
          number: '03.',
          title: 'GitHub Pages চালু করুন',
          body: 'Settings → Pages-এ গিয়ে Branch হিসেবে main এবং / (root) সিলেক্ট করে Save করুন—কয়েক মিনিটেই লাইভ লিংক পাবেন।',
        },
      ],
      firebaseNoteTitle: 'লাইভ URL-এর জন্য জরুরি Firebase সেটিংস',
      firebaseNoteBody:
        'Firebase Console-এ Authentication → Settings → Authorized domains-এ গিয়ে আপনার GitHub ডোমেইন (যেমন username.github.io) যোগ করুন। পাশাপাশি Sign-in method থেকে Email/Password এবং Google চালু রাখুন।',
    },
    exporter: {
      heading: 'GitHub-এর জন্য রেডি HTML, CSS ও JS কোড',
      subheading:
        'আপনার sultana-61ee6 Firebase কনফিগারেশন ইতিমধ্যেই অফিসিয়াল CDN মডিউলসহ যুক্ত করা আছে।',
      copyBtn: 'কোড কপি করুন',
      copiedBtn: 'কপি হয়েছে',
      downloadBtn: 'ডাউনলোড',
      downloadAllBtn: 'সবগুলো (৫টি ফাইল) ডাউনলোড করুন',
      downloadedHint: 'ফাইল ডাউনলোড হয়েছে। HTML/CSS/JS GitHub-এ এবং rules ফাইল Firebase Console-এ দিন।',
      files: {
        'index.html': {
          label: 'index.html',
          description: 'সাইন-ইন, রেজিস্ট্রেশন, রিসেট ও ড্যাশবোর্ডের সম্পূর্ণ HTML স্ট্রাকচার।',
        },
        'style.css': {
          label: 'style.css',
          description: 'আধুনিক, মোবাইল-রেসপন্সিভ ও পরিচ্ছন্ন CSS ডিজাইন।',
        },
        'app.js': {
          label: 'app.js',
          description: 'sultana-61ee6 কনফিগারেশনসহ আসল Firebase v11 Auth কোড।',
        },
        'firestore.rules': {
          label: 'firestore.rules',
          description: 'নিরাপদ Firestore সিকিউরিটি রুলস। Firebase Console → Firestore Database → Rules-এ পেস্ট করুন।',
        },
        'storage.rules': {
          label: 'storage.rules',
          description: 'নিরাপদ Storage সিকিউরিটি রুলস (ছবি, সর্বোচ্চ ৫ MB)। Firebase Console → Storage → Rules-এ পেস্ট করুন।',
        },
      },
    },
    footer: {
      projectLabel: 'Firebase প্রজেক্ট: sultana-61ee6',
      rights: '© ২০২৬ Sultana Portal',
      top: 'উপরে যান',
    },
    workspace: {
      tabs: {
        overview: 'সারাংশ',
        security: 'প্রোফাইল ও নিরাপত্তা',
        notes: 'নোট',
        export: 'GitHub এক্সপোর্ট',
      },
      signOut: 'সাইন আউট',
      memberLabel: 'মেম্বার ওয়ার্কস্পেস',
      welcomePrefix: 'স্বাগতম',
      verified: 'ইমেইল ভেরিফায়েড',
      unverified: 'ইমেইল ভেরিফাই করা হয়নি',
      sendVerifyBtn: 'ভেরিফিকেশন ইমেইল পাঠান',
      checkStatusBtn: 'স্ট্যাটাস রিফ্রেশ',
      verifySent: 'ভেরিফিকেশন ইমেইল পাঠানো হয়েছে। লিংকে ক্লিক করে তারপর স্ট্যাটাস রিফ্রেশ করুন।',
      verifyRefreshed: 'ভেরিফিকেশন স্ট্যাটাস আপডেট হয়েছে।',
      accountDetails: 'অ্যাকাউন্টের তথ্য',
      fields: {
        name: 'নাম',
        email: 'ইমেইল ঠিকানা',
        provider: 'সাইন-ইন পদ্ধতি',
        uid: 'ইউজার আইডি',
        created: 'তৈরির তারিখ',
        lastSignIn: 'সর্বশেষ সাইন-ইন',
        status: 'ভেরিফিকেশন',
      },
      copyUid: 'কপি',
      uidCopied: 'কপি হয়েছে',
      activityTitle: 'সাম্প্রতিক সেশন কার্যক্রম',
      activityEmpty: 'এই ব্রাউজারে এখনো কোনো কার্যক্রম সংরক্ষিত নেই।',
      securityHeading: 'প্রোফাইল ও নিরাপত্তা সেটিংস',
      profileSection: 'প্রদর্শিত নাম',
      saveProfileBtn: 'নাম সংরক্ষণ করুন',
      profileSaved: 'নাম সফলভাবে আপডেট হয়েছে।',
      passwordSection: 'পাসওয়ার্ড পরিবর্তন',
      newPasswordLabel: 'নতুন পাসওয়ার্ড',
      updatePasswordBtn: 'পাসওয়ার্ড আপডেট করুন',
      passwordUpdated: 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।',
      resetEmailSection: 'পাসওয়ার্ড রিসেট ইমেইল',
      sendResetEmailBtn: 'রিসেট ইমেইল পাঠান',
      resetEmailSent: 'রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।',
      dangerSection: 'অ্যাকাউন্ট মুছে ফেলুন',
      dangerBody: 'Firebase Authentication থেকে এই অ্যাকাউন্টটি স্থায়ীভাবে মুছে ফেলা হবে।',
      deleteAccountBtn: 'অ্যাকাউন্ট ডিলিট করুন',
      confirmDeleteTitle: 'অ্যাকাউন্টটি মুছে ফেলবেন?',
      confirmDeleteBody: 'আপনার Firebase Authentication অ্যাকাউন্ট স্থায়ীভাবে মুছে যাবে।',
      cancelBtn: 'বাতিল',
      confirmDeleteBtn: 'হ্যাঁ, মুছে ফেলুন',
      notesHeading: 'ব্যক্তিগত নোট',
      notesSubheading: 'এই ব্রাউজারে আপনার অ্যাকাউন্টের জন্য সংরক্ষিত থাকে।',
      notePlaceholder: 'একটি নোট বা রিমাইন্ডার লিখুন...',
      addNoteBtn: 'নোট যোগ করুন',
      notesEmpty: 'এখনো কোনো নোট নেই। উপরে একটি নোট যোগ করুন।',
      deleteNote: 'মুছুন',
    },
    loadingScreen: 'সাইন-ইন অবস্থা যাচাই করা হচ্ছে...',
  },
};
