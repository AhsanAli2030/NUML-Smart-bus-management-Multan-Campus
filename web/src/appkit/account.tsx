'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { AlertCircle, ArrowRight, CheckCircle2, Copy, Download, Eye, EyeOff, KeyRound, Loader2, Lock, Mail, MailCheck, ShieldCheck, UserRound } from 'lucide-react';
import { AuthProvider } from '@/components/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { transformUser } from '@/lib/services/auth.types';
import { useAuthStore } from '@/lib/stores';
import { cn } from '@/lib/utils';
import { PasswordStrength } from '@/portal/password';
import { AuthScene, AuthTitle } from '@/portal/site';
import { account, errorCode, errorMessage, fieldErrors, workspaces, type SignInAnswer } from './api';
import { afterSignIn, landingFor, pathFor, SPEC } from './spec';
import { OtpInput } from './controls';
import { t } from './text';
import { useWorkspace, withWorkspaceRole } from './workspace-state';

export { useWorkspace, useWorkspaceReady } from './workspace-state';

export function useSwitchWorkspace() {
  const qc = useQueryClient();
  const router = useRouter();
  return React.useCallback(
    async (id: string) => {
      const r = await workspaces.switchTo(id);
      const user = useAuthStore.getState().user;
      if (user) useAuthStore.getState().setUser({ ...user, roles: withWorkspaceRole(user.roles, r.role) });
      await qc.invalidateQueries();
      router.push(landingFor(withWorkspaceRole(user?.roles ?? [], r.role)));
    },
    [qc, router],
  );
}

function nextFrom(query: URLSearchParams | null, roles: string[]): string {
  return afterSignIn(query?.get('next') ?? undefined, roles);
}

export function useFinishSignIn() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const query = useSearchParams();
  return React.useCallback(
    (a: SignInAnswer): 'twoFactor' | 'done' => {
      if (a.twoFactor) return 'twoFactor';
      if (a.user) {
        const user = transformUser(a.user);
        login(user);
        const next = nextFrom(query, user.roles);
        router.replace(a.twoFactorSetup ? `/two-factor/setup?next=${encodeURIComponent(next)}` : next);
      }
      return 'done';
    },
    [login, router, query],
  );
}

function Problem({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> <span>{children}</span>
    </p>
  );
}

function Note({ icon: I = MailCheck, children }: { icon?: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div role="status" className="flex items-start gap-3 rounded-2xl border border-border bg-muted/50 px-4 py-3.5 text-sm">
      <I className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
      <div className="min-w-0 leading-relaxed">{children}</div>
    </div>
  );
}

export function AccountInput({
  id,
  label,
  icon: IconC,
  error,
  hint,
  password,
  ...rest
}: React.ComponentProps<typeof Input> & { id: string; label: string; icon?: React.ComponentType<{ className?: string }>; error?: string; hint?: string; password?: boolean }) {
  const [show, setShow] = React.useState(false);
  const errId = `${id}-error`;
  return (
    <div className="grid content-start gap-1.5">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative">
        {IconC && <IconC className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />}
        <Input
          id={id}
          type={password ? (show ? 'text' : 'password') : rest.type}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? errId : undefined}
          className={cn('h-11 rounded-lg bg-card text-base shadow-none sm:text-[0.9375rem]', IconC && 'pl-10', password && 'pr-11', error && 'border-danger')}
          {...rest}
        />
        {password && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? t('auth.hidePassword') : t('auth.showPassword')}
            className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error ? (
        <p id={errId} className="text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

export function TwoFactorStep({ ticket, onDone, onRestart }: { ticket: string; onDone: (a: SignInAnswer) => void; onRestart: () => void }) {
  const [recovery, setRecovery] = React.useState(false);
  const [value, setValue] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [problem, setProblem] = React.useState<string>();
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => ref.current?.focus(), [recovery]);
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setProblem(undefined);
    try {
      onDone(await account.secondFactor(ticket, recovery ? { recoveryCode: value } : { code: value.replace(/\s/g, '') }));
    } catch (err) {
      setBusy(false);
      if (errorCode(err) === 'LINK_EXPIRED') {
        toast.error(errorMessage(err));
        onRestart();
      } else {
        setProblem(errorMessage(err, t('account.twoFactor.wrong')));
        if (!recovery) {
          setValue('');
          setTimeout(() => document.getElementById('tf-code')?.focus(), 0);
        }
      }
    }
  };
  return (
    <form onSubmit={submit} className="grid gap-4" aria-labelledby="tf-title">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <ShieldCheck className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2 id="tf-title" className="ds-display text-xl font-semibold tracking-tight">
            {t('account.twoFactor.stepTitle')}
          </h2>
          <p className="text-sm text-muted-foreground">{recovery ? t('account.twoFactor.recoveryLead') : t('account.twoFactor.stepLead')}</p>
        </div>
      </div>
      {recovery ? (
        <AccountInput
          ref={ref}
          id="tf-code"
          label={t('account.twoFactor.recoveryLabel')}
          icon={KeyRound}
          inputMode="text"
          autoComplete="one-time-code"
          maxLength={12}
          placeholder={t('account.twoFactor.recoveryPlaceholder')}
          className="h-12 rounded-xl bg-background pl-10 text-lg tracking-[0.12em] shadow-none"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
          error={problem}
        />
      ) : (
        <div className="grid gap-2">
          <label htmlFor="tf-code" className="text-sm font-medium">
            {t('account.twoFactor.codeLabel')}
          </label>
          <OtpInput id="tf-code" label={t('account.twoFactor.codeLabel')} value={value} onChange={setValue} invalid={!!problem} autoFocus onComplete={() => setTimeout(() => (document.getElementById('tf-code') as HTMLInputElement | null)?.form?.requestSubmit(), 0)} />
          {problem && (
            <p role="alert" className="text-sm text-danger">
              {problem}
            </p>
          )}
        </div>
      )}
      <Button type="submit" size="lg" className="h-11 rounded-lg" disabled={busy || !value.trim()}>
        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {t('account.twoFactor.verify')}
      </Button>
      <button
        type="button"
        className="justify-self-center rounded text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => {
          setRecovery((r) => !r);
          setValue('');
          setProblem(undefined);
        }}
      >
        {recovery ? t('account.twoFactor.useCode') : t('account.twoFactor.useRecovery')}
      </button>
    </form>
  );
}

export function RecoveryCodes({ codes, onDone }: { codes: string[]; onDone?: () => void }) {
  const text = codes.join('\n');
  return (
    <div className="grid gap-4">
      <Note icon={KeyRound}>
        <strong className="font-semibold">{t('account.twoFactor.codesTitle')}</strong>
        <br />
        {t('account.twoFactor.codesLead')}
      </Note>
      <ol aria-label={t('account.twoFactor.codesTitle')} className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card p-4 font-mono text-sm">
        {codes.map((c) => (
          <li key={c} className="rounded-lg bg-muted/60 px-3 py-1.5 text-center tabular-nums">
            {c}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={() => navigator.clipboard?.writeText(text).then(() => toast.success(t('account.copied')))}>
          <Copy className="mr-2 h-4 w-4" aria-hidden /> {t('account.twoFactor.copyCodes')}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([`${SPEC.app.title} recovery codes\n\n${text}\n`], { type: 'text/plain' }));
            a.download = `${SPEC.app.name}-recovery-codes.txt`;
            a.click();
            URL.revokeObjectURL(a.href);
          }}
        >
          <Download className="mr-2 h-4 w-4" aria-hidden /> {t('account.twoFactor.saveCodes')}
        </Button>
        {onDone && (
          <Button type="button" className="ml-auto" onClick={onDone}>
            {t('account.twoFactor.savedThem')} <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Button>
        )}
      </div>
    </div>
  );
}

export function TwoFactorEnrol({ onDone }: { onDone: () => void }) {
  const [key, setKey] = React.useState<{ secret: string; uri: string } | null>(null);
  const [code, setCode] = React.useState('');
  const [codes, setCodes] = React.useState<string[] | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [problem, setProblem] = React.useState<string>();
  const qc = useQueryClient();
  const start = async () => {
    setBusy(true);
    setProblem(undefined);
    try {
      setKey(await account.setupTwoFactor());
    } catch (err) {
      setProblem(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  const enable = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setProblem(undefined);
    try {
      const r = await account.enableTwoFactor(code.replace(/\s/g, ''));
      setCodes(r.recoveryCodes);
      await qc.invalidateQueries({ queryKey: ['account'] });
    } catch (err) {
      setProblem(fieldErrors(err).code ?? errorMessage(err));
      setCode('');
      setTimeout(() => document.getElementById('tf-enrol')?.focus(), 0);
    } finally {
      setBusy(false);
    }
  };
  if (codes) return <RecoveryCodes codes={codes} onDone={onDone} />;
  if (!key) {
    return (
      <div className="grid gap-3">
        <p className="text-sm text-muted-foreground">{t('account.twoFactor.lead')}</p>
        {problem && <Problem>{problem}</Problem>}
        <Button type="button" onClick={start} disabled={busy} className="justify-self-start">
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          <ShieldCheck className="mr-2 h-4 w-4" aria-hidden /> {t('account.twoFactor.start')}
        </Button>
      </div>
    );
  }
  const grouped = key.secret.match(/.{1,4}/g)?.join(' ') ?? key.secret;
  return (
    <form onSubmit={enable} className="grid gap-4">
      <ol className="grid gap-3 text-sm">
        <li className="grid gap-2">
          <span className="font-medium">{t('account.twoFactor.step1')}</span>
          <div className="grid gap-3 rounded-2xl border border-border bg-card p-4">
            <code className="block select-all text-center font-mono text-[15px] font-medium tracking-[0.18em] [word-spacing:0.35em]" aria-label={t('account.twoFactor.keyLabel')}>
              {grouped}
            </code>
            <div className="flex flex-wrap justify-center gap-2">
            <Button type="button" size="sm" variant="outline" onClick={() => navigator.clipboard?.writeText(key.secret).then(() => toast.success(t('account.copied')))}>
              <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden /> {t('account.copy')}
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={key.uri}>{t('account.twoFactor.openApp')}</a>
            </Button>
            </div>
          </div>
        </li>
        <li className="grid gap-2">
          <span className="font-medium">{t('account.twoFactor.step2')}</span>
          <label htmlFor="tf-enrol" className="sr-only">
            {t('account.twoFactor.codeLabel')}
          </label>
          <OtpInput id="tf-enrol" label={t('account.twoFactor.codeLabel')} value={code} onChange={setCode} invalid={!!problem} />
          {problem && (
            <p role="alert" className="text-sm text-danger">
              {problem}
            </p>
          )}
        </li>
      </ol>
      <Button type="submit" disabled={busy || code.replace(/\s/g, '').length < 6} className="justify-self-start">
        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {t('account.twoFactor.turnOn')}
      </Button>
    </form>
  );
}

export type AccountFlowKind = 'forgot' | 'reset' | 'verify' | 'magic' | 'magicLink' | 'invite' | 'twoFactorSetup' | 'signUp' | 'verifySent' | 'twoFactor';

const SECOND_STEP = 'cc-second-step';

export function settleSignIn(a: SignInAnswer, nextFor: (roles: string[]) => string): string {
  if (a.twoFactor?.ticket) {
    try {
      sessionStorage.setItem(SECOND_STEP, JSON.stringify({ ticket: a.twoFactor.ticket, next: nextFor([]) }));
    } catch {
    }
    return '/two-factor';
  }
  if (!a.user) return pathFor(SPEC.auth.signInPage);
  const user = transformUser(a.user);
  useAuthStore.getState().login(user);
  const next = nextFor(user.roles);
  return a.twoFactorSetup ? `/two-factor/setup?next=${encodeURIComponent(next)}` : next;
}

export function settleRegister(a: SignInAnswer, email: string, nextFor: (roles: string[]) => string): string {
  if (a.verify) return `/verify/sent?email=${encodeURIComponent(a.email ?? email)}`;
  return settleSignIn(a, nextFor);
}

function CheckInbox() {
  const email = useSearchParams().get('email') ?? '';
  return (
    <div className="grid gap-4">
      <h1 className="ds-display ds-page text-[28px] font-semibold leading-tight tracking-tight">{t('account.signUp.checkTitle')}</h1>
      <p role="status" className="text-sm text-muted-foreground">{t('account.signUp.checkInbox', { email })}</p>
      {email && <ResendConfirmation email={email} />}
      <Link href={pathFor(SPEC.auth.signInPage)} className="text-sm font-medium underline underline-offset-4">{t('auth.signIn.submit')}</Link>
    </div>
  );
}

function SecondStep() {
  const router = useRouter();
  const qc = useQueryClient();
  const [step, setStep] = React.useState<{ ticket: string; next: string } | null | undefined>(undefined);
  React.useEffect(() => {
    try {
      setStep(JSON.parse(sessionStorage.getItem(SECOND_STEP) ?? 'null'));
    } catch {
      setStep(null);
    }
  }, []);
  const again = () => router.replace(pathFor(SPEC.auth.signInPage));
  if (step === undefined) return null;
  if (!step) {
    return (
      <div className="grid gap-3">
        <p className="text-sm text-muted-foreground">{t('account.twoFactor.stepExpired')}</p>
        <Button onClick={again}>{t('auth.signIn.submit')}</Button>
      </div>
    );
  }
  return (
    <TwoFactorStep
      ticket={step.ticket}
      onRestart={again}
      onDone={(a) => {
        try {
          sessionStorage.removeItem(SECOND_STEP);
        } catch {
        }
        const to = settleSignIn(a, (roles) => afterSignIn(step.next, roles));
        void qc.invalidateQueries();
        router.replace(to);
      }}
    />
  );
}

function Title({ children, sub }: { children: string; sub?: React.ReactNode }) {
  return <AuthTitle title={children}>{sub}</AuthTitle>;
}

const signInPath = () => pathFor(SPEC.auth.signInPage);

function BackToSignIn() {
  return (
    <p className="mt-6 text-center text-sm text-muted-foreground">
      <Link href={signInPath()} className="font-semibold text-primary hover:underline">
        {t('account.backToSignIn')}
      </Link>
    </p>
  );
}

const MAIL_CONNECTED = process.env.NEXT_PUBLIC_MAIL_CONNECTED === 'true';

function EmailRequest({ kind }: { kind: 'forgot' | 'magic' }) {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [problem, setProblem] = React.useState<string>();
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setProblem(undefined);
    try {
      await (kind === 'forgot' ? account.forgot(email) : account.magic(email));
      setSent(true);
    } catch (err) {
      setProblem(fieldErrors(err).email ?? errorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div>
      <Title sub={kind === 'forgot' ? t('account.forgot.lead') : t('account.magic.lead')}>{kind === 'forgot' ? t('account.forgot.title') : t('account.magic.title')}</Title>
      {sent ? (
        <Note>{t(kind === 'magic' ? 'account.magic.sent' : MAIL_CONNECTED ? 'account.forgot.sent' : 'account.forgot.noMail', { email })}</Note>
      ) : (
        <form onSubmit={submit} className="grid gap-4">
          <AccountInput id="ar-email" label={t('auth.email')} icon={Mail} type="email" autoComplete="email" placeholder={t('auth.emailPlaceholder')} value={email} onChange={(e) => setEmail(e.target.value)} required error={problem} />
          <Button type="submit" size="lg" className="h-11 rounded-lg" disabled={busy}>
            {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {kind === 'forgot' ? t('account.forgot.submit') : t('account.magic.submit')}
          </Button>
        </form>
      )}
      <BackToSignIn />
    </div>
  );
}

function Expired({ what }: { what: 'reset' | 'verify' | 'magic' | 'invite' }) {
  return (
    <div className="grid gap-4">
      <Title sub={t('account.link.expiredLead')}>{t('account.link.expired')}</Title>
      {what === 'reset' && (
        <Button asChild size="lg" className="h-11 rounded-lg">
          <Link href="/forgot">{t('account.forgot.again')}</Link>
        </Button>
      )}
      {what === 'magic' && (
        <Button asChild size="lg" className="h-11 rounded-lg">
          <Link href="/sign-in-link">{t('account.magic.again')}</Link>
        </Button>
      )}
      <BackToSignIn />
    </div>
  );
}

function useLink(token: string) {
  return useQuery({ queryKey: ['account', 'link', token], queryFn: () => account.link(token), retry: false, staleTime: Infinity });
}

function ResetPassword({ token }: { token: string }) {
  const link = useLink(token);
  const finish = useFinishSignIn();
  const [pw, setPw] = React.useState('');
  const [again, setAgain] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [problem, setProblem] = React.useState<Record<string, string>>({});
  const [ticket, setTicket] = React.useState<string | null>(null);
  if (link.isLoading) return <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" aria-label={t('common.loading')} />;
  if (link.error || link.data?.kind !== 'reset') return <Expired what="reset" />;
  if (ticket) return <TwoFactorStep ticket={ticket} onDone={(a) => finish(a)} onRestart={() => (window.location.href = signInPath())} />;
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (pw !== again) return setProblem({ again: t('account.password.mismatch') });
    setBusy(true);
    setProblem({});
    try {
      const a = await account.reset(token, pw);
      toast.success(t('account.reset.done'));
      if (finish(a) === 'twoFactor') setTicket(a.twoFactor!.ticket);
    } catch (err) {
      setBusy(false);
      if (errorCode(err) === 'LINK_EXPIRED') return void link.refetch();
      setProblem({ password: fieldErrors(err).password ?? errorMessage(err) });
    }
  };
  return (
    <div>
      <Title sub={t('account.reset.lead', { email: link.data.email })}>{t('account.reset.title')}</Title>
      <form onSubmit={submit} className="grid gap-4">
        <input type="email" autoComplete="username" value={link.data.email} readOnly hidden />
        <AccountInput id="rp-new" label={t('account.password.new')} icon={Lock} password autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} required minLength={8} hint={pw ? undefined : t('account.password.hint')} error={problem.password} />
        <PasswordStrength value={pw} />
        <AccountInput id="rp-again" label={t('account.password.again')} icon={Lock} password autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} required error={problem.again} />
        <Button type="submit" size="lg" className="h-11 rounded-lg" disabled={busy}>
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {t('account.reset.submit')}
        </Button>
        <p className="text-xs text-muted-foreground">{t('account.reset.signsOut')}</p>
      </form>
    </div>
  );
}

function ConfirmEmail({ token }: { token: string }) {
  const [state, setState] = React.useState<'working' | 'done' | 'changed' | 'expired'>('working');
  const signedIn = useAuthStore((s) => s.isAuthenticated);
  const ran = React.useRef(false);
  React.useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    account
      .verify(token)
      .then((r) => setState(r.changed ? 'changed' : 'done'))
      .catch(() => setState('expired'));
  }, [token]);
  if (state === 'working') return <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" aria-label={t('common.loading')} />;
  if (state === 'expired') return <Expired what="verify" />;
  return (
    <div className="grid gap-5">
      <Title sub={state === 'changed' ? t('account.verify.changedLead') : t('account.verify.lead')}>{t('account.verify.title')}</Title>
      <Note icon={CheckCircle2}>{state === 'changed' ? t('account.verify.changed') : t('account.verify.done')}</Note>
      <Button asChild size="lg" className="h-11 rounded-lg">
        <Link href={signedIn ? landingFor(useAuthStore.getState().user?.roles ?? []) : signInPath()}>{signedIn ? t('account.continue') : t('account.verify.signIn')}</Link>
      </Button>
    </div>
  );
}

function MagicSignIn({ token }: { token: string }) {
  const link = useLink(token);
  const finish = useFinishSignIn();
  const [busy, setBusy] = React.useState(false);
  const [ticket, setTicket] = React.useState<string | null>(null);
  const [problem, setProblem] = React.useState<string>();
  if (link.isLoading) return <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" aria-label={t('common.loading')} />;
  if (link.error || link.data?.kind !== 'magic') return <Expired what="magic" />;
  if (ticket) return <TwoFactorStep ticket={ticket} onDone={(a) => finish(a)} onRestart={() => (window.location.href = signInPath())} />;
  const go = async () => {
    setBusy(true);
    setProblem(undefined);
    try {
      const a = await account.magicSignIn(token);
      if (finish(a) === 'twoFactor') setTicket(a.twoFactor!.ticket);
    } catch (err) {
      setBusy(false);
      if (errorCode(err) === 'LINK_EXPIRED') return void link.refetch();
      setProblem(errorMessage(err));
    }
  };
  return (
    <div className="grid gap-5">
      <Title sub={t('account.magic.signInLead', { email: link.data.email })}>{t('account.magic.signInTitle')}</Title>
      {problem && <Problem>{problem}</Problem>}
      <Button type="button" size="lg" className="h-11 rounded-lg" onClick={go} disabled={busy} autoFocus>
        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {t('account.magic.signInAs', { email: link.data.email })}
      </Button>
    </div>
  );
}

function AcceptInvite({ token }: { token: string }) {
  const link = useLink(token);
  const finish = useFinishSignIn();
  const me = useAuthStore((s) => s.user);
  const router = useRouter();
  const qc = useQueryClient();
  const [values, setValues] = React.useState<{ firstName?: string; lastName?: string; password?: string }>({});
  const [busy, setBusy] = React.useState(false);
  const [problem, setProblem] = React.useState<Record<string, string>>({});
  if (link.isLoading) return <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" aria-label={t('common.loading')} />;
  if (link.error || link.data?.kind !== 'invite') return <Expired what="invite" />;
  const l = link.data;
  const where = l.workspace ?? SPEC.app.title;
  const asThem = !!me && me.email.toLowerCase() === l.email.toLowerCase();
  const accept = async (ev?: React.FormEvent) => {
    ev?.preventDefault();
    setBusy(true);
    setProblem({});
    try {
      const a = await account.accept({ token, firstName: values.firstName ?? l.firstName, lastName: values.lastName ?? l.lastName, password: values.password });
      toast.success(t('account.invite.joined', { where }));
      if (a.user) finish(a);
      else {
        await qc.invalidateQueries();
        router.replace(landingFor(me?.roles ?? []));
      }
    } catch (err) {
      setBusy(false);
      if (errorCode(err) === 'LINK_EXPIRED') return void link.refetch();
      const f = fieldErrors(err);
      setProblem(Object.keys(f).length ? f : { form: errorMessage(err) });
    }
  };
  const lead = t('account.invite.lead', { who: l.invitedBy ?? t('account.invite.someone'), where, role: l.roleLabel ?? l.role ?? '' });
  if (l.hasAccount) {
    return (
      <div className="grid gap-5">
        <Title sub={lead}>{t('account.invite.title', { where })}</Title>
        {problem.form && <Problem>{problem.form}</Problem>}
        {asThem ? (
          <Button type="button" size="lg" className="h-11 rounded-lg" onClick={() => accept()} disabled={busy} autoFocus>
            {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('account.invite.join', { where })}
          </Button>
        ) : (
          <>
            <Note icon={UserRound}>{t('account.invite.signInFirst', { email: l.email })}</Note>
            <Button asChild size="lg" className="h-11 rounded-lg">
              <Link href={`${signInPath()}?next=${encodeURIComponent(`/invite/${token}`)}`}>{t('account.invite.signIn')}</Link>
            </Button>
          </>
        )}
      </div>
    );
  }
  const set = (k: keyof typeof values, v: string) => setValues((s) => ({ ...s, [k]: v }));
  return (
    <div>
      <Title sub={lead}>{t('account.invite.title', { where })}</Title>
      <form onSubmit={accept} className="grid gap-4">
        <AccountInput id="ai-email" label={t('auth.email')} icon={Mail} type="email" value={l.email} readOnly autoComplete="username" />
        <div className="grid gap-4 sm:grid-cols-2">
          <AccountInput id="ai-first" label={t('account.profile.firstName')} icon={UserRound} autoComplete="given-name" value={values.firstName ?? l.firstName ?? ''} onChange={(e) => set('firstName', e.target.value)} required error={problem.firstName} />
          <AccountInput id="ai-last" label={t('account.profile.lastName')} autoComplete="family-name" value={values.lastName ?? l.lastName ?? ''} onChange={(e) => set('lastName', e.target.value)} />
        </div>
        <AccountInput id="ai-pw" label={t('account.password.choose')} icon={Lock} password autoComplete="new-password" minLength={8} value={values.password ?? ''} onChange={(e) => set('password', e.target.value)} required hint={t('account.password.hint')} error={problem.password} />
        {problem.form && <Problem>{problem.form}</Problem>}
        <Button type="submit" size="lg" className="h-11 rounded-lg" disabled={busy}>
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {t('account.invite.accept')}
        </Button>
      </form>
    </div>
  );
}

function SetUpTwoFactor() {
  const router = useRouter();
  const query = useSearchParams();
  const user = useAuthStore((s) => s.user);
  const ready = useAuthStore((s) => s.hasHydrated && !s.isLoading);
  React.useEffect(() => {
    if (ready && !user) router.replace(`${signInPath()}?next=${encodeURIComponent('/two-factor/setup')}`);
  }, [ready, user, router]);
  if (!user) return <Loader2 className="mx-auto h-6 w-6 animate-spin text-muted-foreground" aria-label={t('common.loading')} />;
  return (
    <div>
      <Title sub={t('account.twoFactor.requiredLead')}>{t('account.twoFactor.requiredTitle')}</Title>
      <TwoFactorEnrol onDone={() => router.replace(nextFrom(query, user.roles))} />
    </div>
  );
}

function SignUpWithWorkspace() {
  const finish = useFinishSignIn();
  const [v, setV] = React.useState({ firstName: '', lastName: '', email: '', password: '', workspace: '' });
  const [busy, setBusy] = React.useState(false);
  const [problem, setProblem] = React.useState<Record<string, string>>({});
  const [verify, setVerify] = React.useState<string | null>(null);
  const set = (k: keyof typeof v, x: string) => setV((s) => ({ ...s, [k]: x }));
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setProblem({});
    try {
      const a = await workspaces.signUp(v);
      if (a.verify) setVerify(v.email);
      else finish(a);
    } catch (err) {
      const f = fieldErrors(err);
      setProblem(Object.keys(f).length ? f : { form: errorMessage(err) });
    } finally {
      setBusy(false);
    }
  };
  if (verify) {
    return (
      <div className="grid gap-4">
        <Title sub={t('account.signUp.checkLead')}>{t('account.signUp.checkTitle')}</Title>
        <Note>{t('account.signUp.checkInbox', { email: verify })}</Note>
        <ResendConfirmation email={verify} />
        <BackToSignIn />
      </div>
    );
  }
  return (
    <div>
      <Title sub={t('account.signUp.lead')}>{t('account.signUp.title')}</Title>
      <form onSubmit={submit} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AccountInput id="su-first" label={t('account.profile.firstName')} icon={UserRound} autoComplete="given-name" value={v.firstName} onChange={(e) => set('firstName', e.target.value)} required error={problem.firstName} />
          <AccountInput id="su-last" label={t('account.profile.lastName')} autoComplete="family-name" value={v.lastName} onChange={(e) => set('lastName', e.target.value)} />
        </div>
        <AccountInput id="su-email" label={t('auth.email')} icon={Mail} type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} required error={problem.email} />
        <AccountInput id="su-pw" label={t('account.password.choose')} icon={Lock} password autoComplete="new-password" minLength={8} value={v.password} onChange={(e) => set('password', e.target.value)} required hint={t('account.password.hint')} error={problem.password} />
        <AccountInput id="su-ws" label={t('account.signUp.workspace')} autoComplete="organization" placeholder={t('account.signUp.workspacePlaceholder')} value={v.workspace} onChange={(e) => set('workspace', e.target.value)} required error={problem.workspace} />
        {problem.form && <Problem>{problem.form}</Problem>}
        <Button type="submit" size="lg" className="h-11 rounded-lg" disabled={busy}>
          {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {t('account.signUp.submit')}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('auth.register.haveAccount')}{' '}
        <Link href={signInPath()} className="font-semibold text-primary hover:underline">
          {t('auth.register.signInLink')}
        </Link>
      </p>
    </div>
  );
}

export function ResendConfirmation({ email }: { email: string }) {
  const [sent, setSent] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  return (
    <Button
      type="button"
      variant="outline"
      className="h-10 rounded-xl"
      disabled={busy || sent}
      onClick={async () => {
        setBusy(true);
        try {
          await account.resendVerify(email);
          setSent(true);
          toast.success(t('account.verify.resent'));
        } catch (err) {
          toast.error(errorMessage(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {sent ? t('account.verify.resent') : t('account.verify.resend')}
    </Button>
  );
}

export function AccountFlow({ flow, token = '' }: { flow: AccountFlowKind; token?: string }) {
  const body =
    flow === 'forgot' ? (
      <EmailRequest kind="forgot" />
    ) : flow === 'magic' ? (
      <EmailRequest kind="magic" />
    ) : flow === 'reset' ? (
      <ResetPassword token={token} />
    ) : flow === 'verify' ? (
      <ConfirmEmail token={token} />
    ) : flow === 'magicLink' ? (
      <MagicSignIn token={token} />
    ) : flow === 'invite' ? (
      <AcceptInvite token={token} />
    ) : flow === 'signUp' ? (
      <SignUpWithWorkspace />
    ) : flow === 'verifySent' ? (
      <CheckInbox />
    ) : flow === 'twoFactor' ? (
      <SecondStep />
    ) : (
      <SetUpTwoFactor />
    );
  return (
    <AuthProvider>
      <AuthScene>
        <React.Suspense fallback={null}>{body}</React.Suspense>
      </AuthScene>
    </AuthProvider>
  );
}

function ViewAsBar({ name }: { name: string }) {
  const qc = useQueryClient();
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [busy, setBusy] = React.useState(false);
  return (
    <div role="status" className="fixed inset-x-0 top-0 z-[60] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-warning px-4 py-2 text-sm font-medium text-white shadow-md">
      <span className="inline-flex items-center gap-2">
        <Eye className="h-4 w-4" aria-hidden /> {t('account.viewAs.bar', { name })}
      </span>
      <button
        type="button"
        disabled={busy}
        className="rounded-md bg-black/15 px-2.5 py-1 font-semibold outline-none hover:bg-black/25 focus-visible:ring-2 focus-visible:ring-white"
        onClick={async () => {
          setBusy(true);
          try {
            const a = await account.endViewAs();
            const me = a.user ? transformUser(a.user) : null;
            if (me) login(me);
            await qc.invalidateQueries();
            router.replace(landingFor(me?.roles ?? []));
          } finally {
            setBusy(false);
          }
        }}
      >
        {t('account.viewAs.back')}
      </button>
    </div>
  );
}

export function AccountBoot() {
  const signedIn = useAuthStore((s) => s.isAuthenticated && s.hasHydrated && !s.isLoading);
  const user = useAuthStore((s) => s.user);
  const pathname = usePathname();
  const router = useRouter();
  const me = useQuery({ queryKey: ['account', 'me', user?.id], queryFn: () => account.me(), enabled: signedIn && !!SPEC.account, staleTime: 60_000 });
  const current = useQuery({ queryKey: ['workspace', 'current', user?.id], queryFn: () => workspaces.current(), enabled: signedIn && !!SPEC.tenancy, staleTime: 30_000 });
  const setWs = useWorkspace((s) => s.set);

  React.useEffect(() => {
    if (!SPEC.tenancy) return;
    if (!signedIn) {
      setWs({ synced: false, id: null, name: null, role: null, manage: false, owner: false });
      return;
    }
    const c = current.data;
    if (!c) return;
    setWs({ synced: true, id: c.workspace?.id ?? null, name: c.workspace?.name ?? null, role: c.role, manage: !!c.manage, owner: !!c.owner });
    const u = useAuthStore.getState().user;
    if (!u) return;
    const roles = withWorkspaceRole(u.roles, c.role);
    if (roles.join('|') !== u.roles.join('|')) useAuthStore.getState().setUser({ ...u, roles });
  }, [signedIn, current.data, user?.roles, setWs]);
  React.useEffect(() => {
    if (current.error) setWs({ synced: true });
  }, [current.error, setWs]);

  const mustSetUp = !!me.data && me.data.twoFactor.required && !me.data.twoFactor.enabled && !me.data.viewAs;
  React.useEffect(() => {
    if (mustSetUp && pathname !== '/two-factor/setup') router.replace(`/two-factor/setup?next=${encodeURIComponent(pathname)}`);
  }, [mustSetUp, pathname, router]);

  return me.data?.viewAs ? <ViewAsBar name={`${me.data.firstName} ${me.data.lastName}`.trim() || me.data.email} /> : null;
}
