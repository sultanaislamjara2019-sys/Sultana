import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, type Lang } from './lib/firebase';
import { copy } from './lib/i18n';
import { PublicPortal } from './components/PublicPortal';
import { MemberWorkspace, type ActivityEntry } from './components/MemberWorkspace';

function getActivityKey(uid: string): string {
  return `sultana_activity_${uid}`;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem('sultana_lang') === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });
  const [activity, setActivity] = useState<ActivityEntry[]>([]);

  const handleLangChange = useCallback((next: Lang) => {
    setLang(next);
    try {
      localStorage.setItem('sultana_lang', next);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const loadActivity = useCallback((uid: string) => {
    try {
      const raw = localStorage.getItem(getActivityKey(uid));
      setActivity(raw ? (JSON.parse(raw) as ActivityEntry[]) : []);
    } catch {
      setActivity([]);
    }
  }, []);

  const recordActivity = useCallback(
    (label: string) => {
      const activeUid = auth.currentUser?.uid;
      if (!activeUid) return;
      const entry: ActivityEntry = {
        id: `${Date.now()}`,
        label,
        timestamp: new Date().toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setActivity((prev) => {
        const next = [entry, ...prev].slice(0, 12);
        try {
          localStorage.setItem(getActivityKey(activeUid), JSON.stringify(next));
        } catch {
          // Ignore storage failures
        }
        return next;
      });
    },
    [lang]
  );

  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => {
      setLoading(false);
    }, 4000);

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        window.clearTimeout(fallbackTimer);
        setUser(firebaseUser);
        setLoading(false);
        if (firebaseUser) {
          loadActivity(firebaseUser.uid);
        } else {
          setActivity([]);
        }
      },
      () => {
        window.clearTimeout(fallbackTimer);
        setUser(null);
        setLoading(false);
      }
    );

    return () => {
      window.clearTimeout(fallbackTimer);
      unsubscribe();
    };
  }, [loadActivity]);

  const handleUserUpdated = useCallback((updated: User) => {
    setUser(updated);
    setVersion((v) => v + 1);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <div className="mx-auto h-5 w-24 rounded bg-slate-200 animate-pulse" />
          <p className="text-sm text-slate-600">{copy[lang].loadingScreen}</p>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <MemberWorkspace
        key={`${user.uid}-${version}`}
        user={user}
        lang={lang}
        onLangChange={handleLangChange}
        activity={activity}
        onAuthEvent={recordActivity}
        onUserUpdated={handleUserUpdated}
      />
    );
  }

  return (
    <PublicPortal
      lang={lang}
      onLangChange={handleLangChange}
      onAuthEvent={recordActivity}
    />
  );
}
