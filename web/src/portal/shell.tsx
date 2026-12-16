'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, LogOut, Menu, Moon, PanelLeftClose, PanelLeftOpen, Sun } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { ICONS } from '@/app-gen/icons';
import { accountGroups, linkTo } from '@/appkit/el-chrome';
import { ElBreadcrumbs } from '@/appkit/el-frame';
import { initials } from '@/appkit/el-kit';
import { useMenu, useMenuBadge, useSignOut } from '@/appkit/layouts';
import { pageForPath, pathFor, roleLabel, SPEC } from '@/appkit/spec';
import type { MenuSection } from '@/appkit/types';
import { SurfaceGuard, useBare, useChrome, useThemeToggle, type ViewCtx } from '@/appkit/view-runtime';
import { NotificationBell } from './bell';
import { BrandLockup, CAMPUS, CAMPUS_SITE, Crest, SYSTEM, UNIVERSITY, UNIVERSITY_SITE } from './brand';

type Item = MenuSection['items'][number];

const PORTALS: Record<string, { name: string; inbox: string }> = {
  student: { name: 'Student portal', inbox: 'student-notifications' },
  office: { name: 'Transport office', inbox: 'office-notifications' },
  driver: { name: 'Driver portal', inbox: 'driver-notifications' },
};

const hrefOf = (i: Item) => i.href ?? (i.page ? pathFor(i.page) : '#');

function stored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function keep(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

function NavItem({ item, roles, active, slim, onNavigate }: { item: Item; roles: string[]; active: boolean; slim: boolean; onNavigate?: () => void }) {
  const n = useMenuBadge(item.badge, roles);
  const Icon = (item.icon && ICONS[item.icon]) || ICONS.Circle;
  return (
    <li>
      <Link
        href={hrefOf(item)}
        onClick={onNavigate}
        aria-current={active ? 'page' : undefined}
        title={slim ? item.label : undefined}
        className={cn(
          'relative flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring lg:min-h-10',
          slim && 'justify-center px-0',
          active ? 'bg-sidebar-accent font-semibold text-white' : 'font-medium text-[#c6d3e1] hover:bg-white/[0.07] hover:text-white',
        )}
      >
        {active ? <span aria-hidden className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#e0b43a]" /> : null}
        <Icon aria-hidden className={cn('size-[1.1875rem] shrink-0', active && 'text-[#e0b43a]')} />
        <span className={cn('min-w-0 flex-1 truncate', slim && 'sr-only')}>{item.label}</span>
        {n > 0 ? (
          <span
            className={cn(
              'rounded-full bg-[#e0b43a] text-[0.6875rem] font-bold leading-none tabular-nums text-[#092a4b]',
              slim ? 'absolute right-1.5 top-1.5 size-2 overflow-hidden text-transparent' : 'px-1.5 py-1',
            )}
          >
            {n > 99 ? '99+' : n}
            <span className="sr-only"> waiting</span>
          </span>
        ) : null}
      </Link>
    </li>
  );
}

function NavGroup({
  section,
  roles,
  activeHref,
  slim,
  open,
  onToggle,
  onNavigate,
}: {
  section: MenuSection;
  roles: string[];
  activeHref?: string;
  slim: boolean;
  open: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}) {
  const id = React.useId();
  const list = (
    <ul id={id} className="grid gap-0.5">
      {section.items.map((i) => (
        <NavItem key={i.label} item={i} roles={roles} active={hrefOf(i) === activeHref} slim={slim} onNavigate={onNavigate} />
      ))}
    </ul>
  );
  if (slim) return <div className="border-t border-sidebar-border pt-2 first:border-0 first:pt-0">{list}</div>;
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="flex min-h-9 w-full items-center justify-between rounded-md px-3 text-[0.8125rem] font-semibold text-[#8fa9c4] outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-sidebar-ring"
      >
        {section.label}
        <ChevronDown aria-hidden className={cn('size-4 transition-transform', !open && '-rotate-90')} />
      </button>
      <div className={cn('grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className={cn('overflow-hidden', !open && 'invisible')}>
          <div className="pt-0.5">{list}</div>
        </div>
      </div>
    </div>
  );
}

function Nav({ surface, slim = false, onNavigate }: { surface: string; slim?: boolean; onNavigate?: () => void }) {
  const { visible, roles, activeHref } = useMenu(SPEC.menus[SPEC.surfaces[surface]?.menu ?? ''] ?? []);
  const key = `numl-nav-${surface}`;
  const [closed, setClosed] = React.useState<string[]>([]);
  React.useEffect(() => setClosed(stored<string[]>(key, [])), [key]);
  const toggle = (label: string) =>
    setClosed((c) => {
      const next = c.includes(label) ? c.filter((x) => x !== label) : [...c, label];
      keep(key, next);
      return next;
    });
  return (
    <nav aria-label="Portal sections" className={cn('grid', slim ? 'gap-2' : 'gap-3')}>
      {visible.map((s) => (
        <NavGroup key={s.label} section={s} roles={roles} activeHref={activeHref} slim={slim} open={!closed.includes(s.label)} onToggle={() => toggle(s.label)} onNavigate={onNavigate} />
      ))}
    </nav>
  );
}

function SideBar({ surface, home }: { surface: string; home: string }) {
  const [slim, setSlim] = React.useState(false);
  React.useEffect(() => setSlim(stored('numl-nav-slim', false)), []);
  const flip = () =>
    setSlim((s) => {
      keep('numl-nav-slim', !s);
      return !s;
    });
  const Icon = slim ? PanelLeftOpen : PanelLeftClose;
  return (
    <aside
      data-portal-chrome
      className={cn(
        'sticky top-0 z-40 hidden h-svh shrink-0 flex-col bg-sidebar text-sidebar-foreground transition-[width] duration-200 motion-reduce:transition-none lg:flex print:hidden',
        slim ? 'w-[4.75rem]' : 'w-[16.5rem]',
      )}
    >
      <div className={cn('flex h-[4.5rem] shrink-0 items-center border-b border-sidebar-border', slim ? 'justify-center' : 'px-4')}>
        <BrandLockup href={home} tone="light" compact={slim} />
      </div>
      <div className={cn('pt-scroll flex-1 overflow-y-auto overflow-x-hidden py-4', slim ? 'px-2.5' : 'px-3')}>
        <Nav surface={surface} slim={slim} />
      </div>
      <div className={cn('shrink-0 border-t border-sidebar-border p-2.5', slim && 'grid place-items-center')}>
        <button
          type="button"
          onClick={flip}
          aria-label={slim ? 'Expand the menu' : undefined}
          title={slim ? 'Expand the menu' : undefined}
          className={cn(
            'flex h-10 items-center gap-3 rounded-lg text-sm font-medium text-[#a9bdd2] outline-none transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:ring-2 focus-visible:ring-sidebar-ring',
            slim ? 'w-11 justify-center' : 'w-full px-3',
          )}
        >
          <Icon aria-hidden className="size-[1.1875rem]" />
          {slim ? null : 'Collapse menu'}
        </button>
      </div>
    </aside>
  );
}

function MobileMenu({ surface, home }: { surface: string; home: string }) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  React.useEffect(() => setOpen(false), [pathname]);
  return (
    <>
      <button
        type="button"
        aria-label="Open the menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="-ml-2 inline-flex size-11 items-center justify-center rounded-lg outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
      >
        <Menu aria-hidden className="size-6" />
      </button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" aria-describedby={undefined} className="flex w-[min(19rem,86vw)] flex-col gap-0 border-0 bg-sidebar p-0 text-sidebar-foreground [&>button]:text-white">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="flex h-[4.5rem] shrink-0 items-center border-b border-sidebar-border px-4 pr-12">
            <BrandLockup href={home} tone="light" />
          </div>
          <div className="pt-scroll flex-1 overflow-y-auto px-3 py-4">
            <Nav surface={surface} onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

export function ThemeButton({ className }: { className?: string }) {
  const toggle = useThemeToggle();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      className={cn('inline-flex size-11 items-center justify-center rounded-lg outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring', className)}
    >
      <Moon aria-hidden className="size-5 dark:hidden" />
      <Sun aria-hidden className="hidden size-5 dark:block" />
    </button>
  );
}

function ProfileMenu({ v }: { v: ViewCtx }) {
  const signOut = useSignOut();
  const [busy, setBusy] = React.useState(false);
  if (!v.user) return null;
  const name = v.user.fullName || v.user.email;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${name}`}
        className="flex h-11 items-center gap-2.5 rounded-lg px-1.5 text-left outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-muted sm:pr-2.5"
      >
        <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-[0.8125rem] font-semibold text-primary-foreground">
          {initials(name)}
        </span>
        <span className="hidden min-w-0 leading-tight md:grid">
          <span className="max-w-[11rem] truncate text-sm font-semibold">{name}</span>
          <span className="text-xs text-muted-foreground">{v.roles.map(roleLabel).join(', ')}</span>
        </span>
        <ChevronDown aria-hidden className="hidden size-4 text-muted-foreground md:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-64 rounded-xl p-1.5">
        <DropdownMenuLabel className="grid gap-0.5 px-2.5 py-2">
          <span className="truncate text-sm font-semibold">{name}</span>
          <span className="truncate text-xs font-normal text-muted-foreground">{v.user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {accountGroups(v)
          .flat()
          .map((l) => {
            const Icon = l.icon ? ICONS[l.icon] : undefined;
            return (
              <DropdownMenuItem key={l.label} asChild className="min-h-10 gap-3 rounded-lg px-2.5">
                <Link href={linkTo(l)}>
                  {Icon ? <Icon aria-hidden className="size-[1.125rem]" /> : null}
                  {l.label}
                </Link>
              </DropdownMenuItem>
            );
          })}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={busy}
          onSelect={() => {
            setBusy(true);
            void signOut().finally(() => setBusy(false));
          }}
          className="min-h-10 gap-3 rounded-lg px-2.5 text-danger focus:text-danger"
        >
          <LogOut aria-hidden className="size-[1.125rem]" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TopBar({ surface, home }: { surface: string; home: string }) {
  const v = useChrome(surface);
  const { page } = pageForPath(usePathname());
  const portal = PORTALS[surface];
  const top = page?.id === SPEC.surfaces[surface]?.home;
  return (
    <header data-portal-chrome className="sticky top-0 z-30 border-b border-border bg-card print:hidden">
      <div className="flex h-16 items-center gap-2 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <MobileMenu surface={surface} home={home} />
        <Link href={home} aria-label="Dashboard" className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden">
          <Crest size={36} />
        </Link>
        <div className="ml-1 min-w-0 flex-1 lg:ml-0">
          <p className="font-[family-name:var(--font-heading)] text-[0.8125rem] font-semibold leading-tight sm:truncate sm:text-[0.9375rem]">
            <span className="hidden xl:inline">{SYSTEM}</span>
            <span className="xl:hidden">{portal.name}</span>
          </p>
          <div className="hidden text-xs text-muted-foreground sm:block">
            {top ? <span>{`${portal.name}, ${CAMPUS}`}</span> : <ElBreadcrumbs v={v} parts={{ list: 'text-xs flex-nowrap overflow-hidden', current: 'max-w-[16rem]' }} />}
          </div>
        </div>
        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <ThemeButton />
          <NotificationBell surface={surface} inbox={pathFor(portal.inbox)} />
          <ProfileMenu v={v} />
        </div>
      </div>
    </header>
  );
}

function PortalFooter() {
  return (
    <footer data-portal-chrome className="border-t border-border bg-card print:hidden">
      <div className="flex flex-col gap-x-6 gap-y-3 px-4 py-5 text-[0.8125rem] text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="flex items-center gap-3">
          <Crest size={28} />
          <span>
            <span className="font-semibold text-foreground">{UNIVERSITY}</span>
            <br className="sm:hidden" />
            <span className="max-sm:hidden">, </span>Transport Department, {CAMPUS}
          </span>
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <a href={CAMPUS_SITE} target="_blank" rel="noreferrer" className="font-medium text-foreground underline-offset-4 hover:underline">
            Campus website
          </a>
          <a href={UNIVERSITY_SITE} target="_blank" rel="noreferrer" className="font-medium text-foreground underline-offset-4 hover:underline">
            numl.edu.pk
          </a>
          <span>© {new Date().getFullYear()} NUML</span>
        </p>
      </div>
    </footer>
  );
}

export function PortalShell({ surface, children }: { surface: 'student' | 'office' | 'driver'; children: React.ReactNode }) {
  const bare = useBare();
  const home = pathFor(SPEC.surfaces[surface].home);
  return (
    <SurfaceGuard surface={surface}>
      {bare ? (
        children
      ) : (
        <div className="flex min-h-svh bg-background">
          <a href="#main" className="sr-only z-50 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
            Skip to the page
          </a>
          <SideBar surface={surface} home={home} />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar surface={surface} home={home} />
            <main id="main" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </main>
            <PortalFooter />
          </div>
        </div>
      )}
    </SurfaceGuard>
  );
}
