'use client';

import * as React from 'react';
import { CircleAlert, Loader2, Lock, Mail } from 'lucide-react';
import { AccountInput } from '@/appkit/account';
import { PageLoading, PageProblem, ViewLink, usePage, useSignIn, useViewForm, type ViewCtx } from '@/appkit/view-runtime';
import { AuthScene, AuthTitle } from '@/portal/site';

const REMEMBER = 'numl-sign-in-email';

export function SignInView({ params }: { params: Record<string, string> }) {
  const v = usePage('sign-in', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <AuthScene>
      <AuthTitle title="Sign in to your account" />
      <SignInForm v={v} />
      <p className="mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground">
        New student?{' '}
        <ViewLink href="/sign-up" className="rounded font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
          Create an account
        </ViewLink>
      </p>
    </AuthScene>
  );
}

function SignInForm({ v }: { v: ViewCtx }) {
  const signIn = useSignIn(v);
  const [remember, setRemember] = React.useState(false);
  const f = useViewForm({
    required: { email: 'Email', password: 'Password' },
    submit: async (x) => {
      await signIn(String(x.email).trim(), x.password);
      try {
        if (remember) window.localStorage.setItem(REMEMBER, String(x.email).trim());
        else window.localStorage.removeItem(REMEMBER);
      } catch {
        return;
      }
    },
  });
  const { set } = f;
  React.useEffect(() => {
    try {
      const email = window.localStorage.getItem(REMEMBER);
      if (!email) return;
      set('email', email);
      setRemember(true);
    } catch {
      return;
    }
  }, [set]);
  return (
    <form onSubmit={f.submit} noValidate className="grid gap-4">
      {f.error && !Object.keys(f.errors ?? {}).length ? (
        <p role="alert" className="flex items-start gap-2.5 rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-3 text-sm font-medium text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {f.error}
        </p>
      ) : null}
      <AccountInput {...f.input('email')} id={f.id('email')} label="Email" icon={Mail} type="email" inputMode="email" autoComplete="username" placeholder="name@example.com" error={f.errors?.email} />
      <div className="grid gap-2">
        <AccountInput {...f.input('password')} id={f.id('password')} label="Password" icon={Lock} password autoComplete="current-password" error={f.errors?.password} />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 accent-[var(--primary)]" />
            Remember my email
          </label>
          <ViewLink href="/forgot" className="rounded text-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
            Forgot password?
          </ViewLink>
        </div>
      </div>
      <button type="submit" disabled={f.pending} aria-busy={f.pending} className="pt-btn mt-1 w-full">
        {f.pending ? <Loader2 aria-hidden className="animate-spin" /> : null}
        {f.pending ? 'Signing in' : 'Sign in'}
      </button>
    </form>
  );
}
