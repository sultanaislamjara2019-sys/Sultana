import { useEffect, useState, type FormEvent } from 'react';
import {
  type User,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  updatePassword,
  updateProfile,
  deleteUser,
} from 'firebase/auth';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileText,
  LayoutDashboard,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Plus,
} from 'lucide-react';
import { auth, formatAuthError, type Lang } from '../lib/firebase';
import { copy } from '../lib/i18n';
import { ExportCodePanel } from './ExportCodePanel';

type WorkspaceTab = 'overview' | 'security' | 'notes' | 'export';

export interface ActivityEntry {
  id: string;
  label: string;
  timestamp: string;
}

interface NoteItem {
  id: string;
  text: string;
  createdAt: string;
}

interface MemberWorkspaceProps {
  user: User;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  activity: ActivityEntry[];
  onAuthEvent: (label: string) => void;
  onUserUpdated: (user: User) => void;
}

function getNotesKey(uid: string): string {
  return `sultana_notes_${uid}`;
}

export function MemberWorkspace({
  user,
  lang,
  onLangChange,
  activity,
  onAuthEvent,
  onUserUpdated,
}: MemberWorkspaceProps) {
  const t = copy[lang].workspace;
  const brand = copy[lang].brand;

  const [tab, setTab] = useState<WorkspaceTab>('overview');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);

  // Profile & security forms
  const [displayName, setDisplayName] = useState(user.displayName ?? '');
  const [newPassword, setNewPassword] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Personal notes persisted per UID in localStorage
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [noteInput, setNoteInput] = useState('');

  useEffect(() => {
    setDisplayName(user.displayName ?? '');
  }, [user.displayName]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(getNotesKey(user.uid));
      setNotes(raw ? (JSON.parse(raw) as NoteItem[]) : []);
    } catch {
      setNotes([]);
    }
  }, [user.uid]);

  const persistNotes = (next: NoteItem[]) => {
    setNotes(next);
    try {
      localStorage.setItem(getNotesKey(user.uid), JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const clearNotice = () => setNotice(null);

  const handleCopyUid = async () => {
    try {
      await navigator.clipboard.writeText(user.uid);
      setCopiedUid(true);
      setTimeout(() => setCopiedUid(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSendVerification = async () => {
    clearNotice();
    setBusyAction('verify');
    try {
      await sendEmailVerification(user);
      setNotice({ type: 'success', text: t.verifySent });
      onAuthEvent(lang === 'bn' ? 'ভেরিফিকেশন ইমেইল পাঠিয়েছেন' : 'Sent verification email');
    } catch (err) {
      setNotice({ type: 'error', text: formatAuthError(err, lang) });
    } finally {
      setBusyAction(null);
    }
  };

  const handleRefreshUser = async () => {
    clearNotice();
    setBusyAction('refresh');
    try {
      await reload(user);
      if (auth.currentUser) {
        onUserUpdated(auth.currentUser);
      }
      setNotice({ type: 'success', text: t.verifyRefreshed });
    } catch (err) {
      setNotice({ type: 'error', text: formatAuthError(err, lang) });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSaveProfile = async (event: FormEvent) => {
    event.preventDefault();
    clearNotice();
    setBusyAction('profile');
    try {
      await updateProfile(user, { displayName: displayName.trim() });
      await reload(user);
      if (auth.currentUser) {
        onUserUpdated(auth.currentUser);
      }
      setNotice({ type: 'success', text: t.profileSaved });
      onAuthEvent(lang === 'bn' ? 'নাম আপডেট করেছেন' : 'Updated display name');
    } catch (err) {
      setNotice({ type: 'error', text: formatAuthError(err, lang) });
    } finally {
      setBusyAction(null);
    }
  };

  const handleUpdatePassword = async (event: FormEvent) => {
    event.preventDefault();
    clearNotice();
    if (newPassword.length < 6) {
      setNotice({ type: 'error', text: copy[lang].auth.shortPassword });
      return;
    }
    setBusyAction('password');
    try {
      await updatePassword(user, newPassword);
      setNewPassword('');
      setNotice({ type: 'success', text: t.passwordUpdated });
      onAuthEvent(lang === 'bn' ? 'পাসওয়ার্ড পরিবর্তন করেছেন' : 'Updated password');
    } catch (err) {
      setNotice({ type: 'error', text: formatAuthError(err, lang) });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSendResetEmail = async () => {
    if (!user.email) return;
    clearNotice();
    setBusyAction('reset');
    try {
      await sendPasswordResetEmail(auth, user.email);
      setNotice({ type: 'success', text: t.resetEmailSent });
      onAuthEvent(lang === 'bn' ? 'রিসেট ইমেইল পাঠিয়েছেন' : 'Requested password reset email');
    } catch (err) {
      setNotice({ type: 'error', text: formatAuthError(err, lang) });
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteAccount = async () => {
    clearNotice();
    setBusyAction('delete');
    try {
      await deleteUser(user);
      setShowDeleteModal(false);
    } catch (err) {
      setShowDeleteModal(false);
      setNotice({ type: 'error', text: formatAuthError(err, lang) });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleAddNote = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = noteInput.trim();
    if (!cleaned) return;
    const item: NoteItem = {
      id: `${Date.now()}`,
      text: cleaned,
      createdAt: new Date().toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    persistNotes([item, ...notes]);
    setNoteInput('');
  };

  const handleDeleteNote = (id: string) => {
    persistNotes(notes.filter((note) => note.id !== id));
  };

  const initials = (user.displayName || user.email || 'S')
    .split(/[\s@]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const providerLabel = user.providerData[0]?.providerId === 'google.com' ? 'Google' : 'Email / Password';

  const navItems: Array<{ id: WorkspaceTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'overview', label: t.tabs.overview, icon: LayoutDashboard },
    { id: 'security', label: t.tabs.security, icon: ShieldCheck },
    { id: 'notes', label: t.tabs.notes, icon: FileText },
    { id: 'export', label: t.tabs.export, icon: Code2 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white flex flex-col">
        <div className="px-5 py-4 lg:py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <span className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap">
            {brand}
          </span>
          <button
            type="button"
            onClick={() => onLangChange(lang === 'en' ? 'bn' : 'en')}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 px-2 py-1 rounded border border-slate-200 whitespace-nowrap"
          >
            {lang === 'en' ? 'বাংলা' : 'EN'}
          </button>
        </div>

        <nav
          aria-label="Workspace navigation"
          className="flex lg:flex-col gap-1 p-3 overflow-x-auto"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  clearNotice();
                }}
                className={`min-h-[42px] inline-flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block mt-auto p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 mb-3">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'User avatar'}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-blue-800 text-white flex items-center justify-center text-xs font-semibold shrink-0">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {user.displayName || t.memberLabel}
              </p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-slate-200 bg-white px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="text-slate-500 whitespace-nowrap">{t.memberLabel}</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span className="font-medium text-slate-900 truncate">
              {navItems.find((item) => item.id === tab)?.label}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="lg:hidden min-h-[38px] inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.signOut}</span>
          </button>
        </header>

        <main className="flex-1 px-5 sm:px-8 py-8 max-w-5xl w-full">
          {notice && (
            <div
              role={notice.type === 'error' ? 'alert' : 'status'}
              className={`mb-6 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                notice.type === 'error'
                  ? 'border-red-200 bg-red-50 text-red-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              {notice.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
              )}
              <span>{notice.text}</span>
            </div>
          )}

          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {providerLabel} · sultana-61ee6
                  </p>
                  <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                    {t.welcomePrefix}, {user.displayName || user.email?.split('@')[0] || 'Member'}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!user.emailVerified && (
                    <button
                      type="button"
                      disabled={busyAction === 'verify'}
                      onClick={handleSendVerification}
                      className="min-h-[40px] inline-flex items-center gap-2 rounded-lg bg-blue-800 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-blue-900 disabled:opacity-60 transition-colors whitespace-nowrap"
                    >
                      {busyAction === 'verify' && (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      )}
                      <span>{t.sendVerifyBtn}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busyAction === 'refresh'}
                    onClick={handleRefreshUser}
                    className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${busyAction === 'refresh' ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{t.checkStatusBtn}</span>
                  </button>
                </div>
              </div>

              {/* Account Details Table */}
              <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {t.accountDetails}
                  </h2>
                </div>
                <dl className="divide-y divide-slate-200 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-6 py-3.5">
                    <dt className="text-slate-500">{t.fields.name}</dt>
                    <dd className="text-slate-900 font-medium">{user.displayName || '—'}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-6 py-3.5">
                    <dt className="text-slate-500">{t.fields.email}</dt>
                    <dd className="text-slate-900">{user.email || '—'}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-6 py-3.5">
                    <dt className="text-slate-500">{t.fields.status}</dt>
                    <dd className="inline-flex items-center gap-1.5 font-medium">
                      {user.emailVerified ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                          <span className="text-emerald-800">{t.verified}</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                          <span className="text-amber-800">{t.unverified}</span>
                        </>
                      )}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-6 py-3.5">
                    <dt className="text-slate-500">{t.fields.provider}</dt>
                    <dd className="text-slate-900">{providerLabel}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-6 py-3.5 items-center">
                    <dt className="text-slate-500">{t.fields.uid}</dt>
                    <dd className="flex items-center justify-between gap-3 min-w-0">
                      <span className="font-mono text-xs text-slate-800 tabular-nums truncate">
                        {user.uid}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUid}
                        className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        {copiedUid ? (
                          <Check className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>{copiedUid ? t.uidCopied : t.copyUid}</span>
                      </button>
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-6 py-3.5">
                    <dt className="text-slate-500">{t.fields.created}</dt>
                    <dd className="font-mono text-xs text-slate-800 tabular-nums">
                      {user.metadata.creationTime || '—'}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-6 py-3.5">
                    <dt className="text-slate-500">{t.fields.lastSignIn}</dt>
                    <dd className="font-mono text-xs text-slate-800 tabular-nums">
                      {user.metadata.lastSignInTime || '—'}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Session Activity */}
              <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200">
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {t.activityTitle}
                  </h2>
                </div>
                {activity.length === 0 ? (
                  <p className="px-6 py-8 text-sm text-slate-500">{t.activityEmpty}</p>
                ) : (
                  <ul className="divide-y divide-slate-200 text-sm">
                    {activity.map((entry) => (
                      <li
                        key={entry.id}
                        className="flex items-center justify-between gap-4 px-6 py-3.5"
                      >
                        <span className="text-slate-800">{entry.label}</span>
                        <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                          {entry.timestamp}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          )}

          {tab === 'security' && (
            <div className="space-y-6">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                {t.securityHeading}
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <form
                  onSubmit={handleSaveProfile}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {t.profileSection}
                  </h2>
                  <div>
                    <label
                      htmlFor="profile-name"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t.fields.name}
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busyAction === 'profile'}
                    className="min-h-[42px] inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition-colors"
                  >
                    {busyAction === 'profile' && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{t.saveProfileBtn}</span>
                  </button>
                </form>

                <form
                  onSubmit={handleUpdatePassword}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {t.passwordSection}
                  </h2>
                  <div>
                    <label
                      htmlFor="new-password"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t.newPasswordLabel}
                    </label>
                    <input
                      id="new-password"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••"
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busyAction === 'password'}
                    className="min-h-[42px] inline-flex items-center gap-2 rounded-lg bg-blue-800 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-900 disabled:opacity-60 transition-colors"
                  >
                    {busyAction === 'password' && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{t.updatePasswordBtn}</span>
                  </button>
                </form>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900">
                    {t.resetEmailSection}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{user.email}</p>
                </div>
                <button
                  type="button"
                  disabled={busyAction === 'reset'}
                  onClick={handleSendResetEmail}
                  className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-60 transition-colors whitespace-nowrap"
                >
                  {t.sendResetEmailBtn}
                </button>
              </div>

              <div className="rounded-xl border border-red-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-red-900">
                    {t.dangerSection}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 max-w-xl">{t.dangerBody}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  className="min-h-[42px] rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-800 hover:bg-red-100 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.deleteAccountBtn}
                </button>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  {t.notesHeading}
                </h1>
                <p className="mt-1.5 text-sm text-slate-600">{t.notesSubheading}</p>
              </div>

              <form onSubmit={handleAddNote} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={t.notePlaceholder}
                  className="flex-1 min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                />
                <button
                  type="submit"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{t.addNoteBtn}</span>
                </button>
              </form>

              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                {notes.length === 0 ? (
                  <p className="px-6 py-10 text-sm text-slate-500 text-center">{t.notesEmpty}</p>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {notes.map((note) => (
                      <li
                        key={note.id}
                        className="flex items-start justify-between gap-4 px-6 py-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm text-slate-900 break-words">{note.text}</p>
                          <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                            {note.createdAt}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteNote(note.id)}
                          aria-label={t.deleteNote}
                          className="p-2 rounded-md text-slate-500 hover:bg-red-50 hover:text-red-700 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {tab === 'export' && <ExportCodePanel lang={lang} compact />}
        </main>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2
              id="delete-modal-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              {t.confirmDeleteTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{t.confirmDeleteBody}</p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t.cancelBtn}
              </button>
              <button
                type="button"
                disabled={busyAction === 'delete'}
                onClick={handleDeleteAccount}
                className="min-h-[40px] inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60"
              >
                {busyAction === 'delete' && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{t.confirmDeleteBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
