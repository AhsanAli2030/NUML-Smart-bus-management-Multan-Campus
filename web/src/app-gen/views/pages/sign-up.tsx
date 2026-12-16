'use client';

import * as React from 'react';
import { CircleAlert, GraduationCap, Loader2, Lock, Mail, Phone, UserRound } from 'lucide-react';
import { AccountInput } from '@/appkit/account';
import { PageLoading, PageProblem, ViewLink, usePage, useRegister, useViewForm, type ViewCtx } from '@/appkit/view-runtime';
import { PasswordStrength } from '@/portal/password';
import { AuthScene, AuthTitle } from '@/portal/site';

export function SignUpView({ params }: { params: Record<string, string> }) {
  const v = usePage('sign-up', params);
  if (v.loading) return <PageLoading />;
  if (v.error) return <PageProblem error={v.error} />;
  return (
    <AuthScene wide>
      <AuthTitle title="Student registration" />
      <RegisterForm v={v} />
      <p className="mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground">
        Already registered?{' '}
        <ViewLink href="/" className="rounded font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
          Sign in
        </ViewLink>
      </p>
    </AuthScene>
  );
}

function RegisterForm({ v }: { v: ViewCtx }) {
  const register = useRegister(v, { href: '/my', toast: 'Account created. The office will check your student ID.' });
  const f = useViewForm({
    required: {
      studentId: 'Student ID',
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email',
      password: 'Password',
      department: 'Department',
      program: 'Programme',
      semester: 'Semester',
      sessionYear: 'Session',
    },
    submit: (x) =>
      register({
        email: x.email,
        password: x.password,
        studentId: x.studentId,
        firstName: x.firstName,
        lastName: x.lastName,
        phone: x.phone,
        department: x.department,
        program: x.program,
        semester: x.semester,
        sessionYear: x.sessionYear,
      }),
  });
  const field = (name: string) => ({ ...f.input(name), id: f.id(name), error: f.errors?.[name] });
  return (
    <form onSubmit={f.submit} noValidate className="grid gap-6">
      {f.error ? (
        <p role="alert" className="flex items-start gap-2.5 rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-3 text-sm font-medium text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {f.error}
        </p>
      ) : null}
      <fieldset className="grid gap-4">
        <legend className="pt-h2 mb-4">Personal details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <AccountInput {...field('firstName')} label="First name" icon={UserRound} autoComplete="given-name" />
          <AccountInput {...field('lastName')} label="Last name" icon={UserRound} autoComplete="family-name" />
          <AccountInput {...field('email')} label="Email" icon={Mail} type="email" autoComplete="email" />
          <AccountInput {...field('phone')} label="Mobile number (optional)" icon={Phone} type="tel" autoComplete="tel" placeholder="+92 3XX XXXXXXX" />
        </div>
      </fieldset>
      <fieldset className="grid gap-4 border-t border-border pt-6">
        <legend className="sr-only">University details</legend>
        <h2 className="pt-h2">University details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <AccountInput {...field('studentId')} label="Student ID" icon={GraduationCap} hint="As printed on your student card" />
          <AccountInput {...field('department')} label="Department" />
          <AccountInput {...field('program')} label="Programme" placeholder="BS Computer Science" />
          <div className="grid grid-cols-2 gap-4">
            <AccountInput {...f.number('semester')} id={f.id('semester')} error={f.errors?.semester} label="Semester" type="number" min={1} max={12} />
            <AccountInput {...field('sessionYear')} label="Session" placeholder="2024-2028" />
          </div>
        </div>
      </fieldset>
      <fieldset className="grid gap-3 border-t border-border pt-6">
        <legend className="sr-only">Password</legend>
        <AccountInput {...field('password')} label="Choose a password" icon={Lock} password autoComplete="new-password" hint={f.values.password ? undefined : 'At least 8 characters'} />
        <PasswordStrength value={String(f.values.password ?? '')} />
      </fieldset>
      <button type="submit" disabled={f.pending} aria-busy={f.pending} className="pt-btn w-full">
        {f.pending ? <Loader2 aria-hidden className="animate-spin" /> : null}
        {f.pending ? 'Creating your account' : 'Create account'}
      </button>
    </form>
  );
}
