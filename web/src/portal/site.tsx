'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ExternalLink, Mail, Menu, Phone, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { landingFor } from '@/appkit/spec';
import { useChrome } from '@/appkit/view-runtime';
import { BrandLockup, CAMPUS, CAMPUS_SITE, Crest, SYSTEM, UNIVERSITY, UNIVERSITY_SITE } from './brand';

const LINKS = [
  { label: 'Sign in', href: '/' },
  { label: 'Student registration', href: '/sign-up' },
];

const OUT = [
  { label: 'Campus website', href: CAMPUS_SITE },
  { label: 'University website', href: UNIVERSITY_SITE },
];

const LINK =
  'rounded-md px-3 py-2 text-sm font-medium text-[#dbe5ef] outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#e0b43a] aria-[current=page]:text-[#e0b43a]';

export function SiteHeader() {
  const v = useChrome('entry');
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => setOpen(false), [pathname]);
  const links = v.user ? [{ label: 'Open my portal', href: landingFor(v.roles) }] : LINKS;
  const all = (
    <>
      {links.map((l) => (
        <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined} className={LINK}>
          {l.label}
        </Link>
      ))}
      {OUT.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={cn(LINK, 'inline-flex items-center gap-1.5')}>
          {l.label}
          <ExternalLink aria-hidden className="size-3.5 opacity-70" />
        </a>
      ))}
    </>
  );
  return (
    <header data-portal-chrome className="relative z-20 border-b-[3px] border-[#c19100] bg-[#092a4b] text-white print:hidden">
      <div className="mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLockup tone="light" size="lg" />
        <nav aria-label="Site" className="hidden items-center gap-1 lg:flex">
          {all}
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close the menu' : 'Open the menu'}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#e0b43a] lg:hidden"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>
      {open ? (
        <nav id="site-menu" aria-label="Site" className="grid gap-0.5 border-t border-white/15 px-3 py-3 lg:hidden">
          {all}
        </nav>
      ) : null}
    </header>
  );
}

const FOOT = 'w-fit rounded text-sm text-[#c6d3e1] underline-offset-4 outline-none hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-[#e0b43a]';

export function SiteFooter() {
  return (
    <footer data-portal-chrome className="relative z-10 border-t-[3px] border-[#c19100] bg-[#092a4b] text-white print:hidden">
      <div className="mx-auto grid max-w-[84rem] gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.6fr_1fr_1fr] lg:px-8">
        <div className="flex gap-4">
          <Crest size={64} />
          <div className="grid content-start gap-1">
            <p className="font-[family-name:var(--font-heading)] text-base font-semibold">{UNIVERSITY}</p>
            <p className="text-sm text-[#c6d3e1]">{CAMPUS}</p>
            <p className="text-sm text-[#c6d3e1]">Transport Department</p>
          </div>
        </div>
        <nav aria-label="Portal links" className="grid content-start gap-2.5">
          <h2 className="text-sm font-semibold text-[#e0b43a]">{SYSTEM}</h2>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={FOOT}>
              {l.label}
            </Link>
          ))}
          <Link href="/forgot" className={FOOT}>
            Reset your password
          </Link>
        </nav>
        <div className="grid content-start gap-2.5">
          <h2 className="text-sm font-semibold text-[#e0b43a]">University contact</h2>
          <a href="tel:+92519265100" className={cn(FOOT, 'inline-flex items-center gap-2')}>
            <Phone aria-hidden className="size-4" /> +92 51 9265100
          </a>
          <a href="mailto:info@numl.edu.pk" className={cn(FOOT, 'inline-flex items-center gap-2')}>
            <Mail aria-hidden className="size-4" /> info@numl.edu.pk
          </a>
          {OUT.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={cn(FOOT, 'inline-flex items-center gap-2')}>
              <ExternalLink aria-hidden className="size-4" /> {l.label}
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-white/15 px-4 py-4 text-center text-[0.8125rem] text-[#a9bdd2]">
        © {new Date().getFullYear()} {UNIVERSITY}. All rights reserved.
      </p>
    </footer>
  );
}

export function AuthScene({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="flex min-h-svh flex-col bg-[#092a4b]">
      <SiteHeader />
      <div className="relative isolate flex flex-1 items-center overflow-hidden">
        <Image src="/brand/numl-buses.jpg" alt="" fill priority sizes="100vw" quality={75} className="-z-20 object-cover object-[38%_50%]" />
        <div
          aria-hidden
          className={cn('absolute inset-0 -z-10 bg-gradient-to-r', wide ? 'from-[#061a30]/55 via-[#061a30]/55 to-[#061a30]/70' : 'from-[#061a30]/10 via-[#061a30]/25 to-[#061a30]/75')}
        />
        <main className="mx-auto flex w-full max-w-[84rem] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div
            className={cn('w-full rounded-2xl bg-card p-6 text-card-foreground shadow-[0_24px_64px_-16px_rgba(3,14,27,0.65)] sm:p-8', wide ? 'mx-auto max-w-[46rem]' : 'mx-auto max-w-[27rem] lg:mr-0')}
          >
            {children}
          </div>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}

export function AuthTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 grid justify-items-center gap-3 text-center">
      <Crest size={72} priority />
      <div className="grid gap-1">
        <p className="text-sm font-medium text-muted-foreground">NUML Smart Bus Management System</p>
        <h1 className="text-balance text-2xl font-semibold tracking-tight">{title}</h1>
        {children ? <div className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</div> : null}
      </div>
    </div>
  );
}
