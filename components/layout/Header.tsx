import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { NavItem, NavLink, Page } from '../../types';
import { NAV_ITEMS, SITE_CONFIG } from '../../constants';
import { Link } from '../ui/Link';
import { Logo } from '../ui/Logo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { CtaLink } from '../ui/CtaLink';
import { Badge } from '../ui/Badge';
import { triggerHaptic } from '../../utils/haptics';

interface HeaderProps {
  /** @deprecated ignored: the theme icon follows the `.dark` class (hydration-safe). */
  isDark?: boolean;
  toggleTheme: () => void;
  /** Unused: links navigate through <Link>. Kept for App compatibility. */
  onNavigate?: (page: Page) => void;
  currentPage: Page;
}

type MenuItem = Extract<NavItem, { type: 'menu' }>;

const EASE = [0.16, 1, 0.3, 1] as const;
const BLOG_PAGES: Page[] = ['blog', 'post-sovereignty', 'post-cos'];

/** Is this nav link the active page? Blog and its posts count as Blog. */
function isLinkActive(linkPage: Page, current: Page): boolean {
  if (linkPage === 'blog') return BLOG_PAGES.includes(current);
  return linkPage === current;
}

const menuHasActive = (m: MenuItem, current: Page) => m.items.some((l) => isLinkActive(l.page, current));

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const navLinkClass =
  'inline-flex h-9 items-center rounded px-3 text-small text-muted transition-colors duration-fast ease-premium hover:bg-surface-2 hover:text-fg';

/* ------------------------------------------------------------------ Desktop dropdown */

interface DesktopMenuProps {
  menu: MenuItem;
  open: boolean;
  setOpen: (id: string | null) => void;
  currentPage: Page;
}

/** One desktop disclosure menu (hover or click opens; Escape / outside click closes). */
const DesktopMenu: React.FC<DesktopMenuProps> = ({ menu, open, setOpen, currentPage }) => {
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  // Set when the panel was opened by mouse hover, so the follow-up click doesn't immediately close it.
  const openedByHover = useRef(false);
  const active = menuHasActive(menu, currentPage);

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, setOpen]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => {
        clearCloseTimer();
        if (!open) openedByHover.current = true;
        setOpen(menu.id);
      }}
      onMouseLeave={() => {
        clearCloseTimer();
        closeTimer.current = window.setTimeout(() => setOpen(null), 150);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          clearCloseTimer();
          const justHoverOpened = openedByHover.current;
          openedByHover.current = false;
          setOpen(justHoverOpened || !open ? menu.id : null);
        }}
        className={`${navLinkClass} gap-1 ${active || open ? 'text-fg' : ''}`}
      >
        {menu.label}
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform duration-fast ease-premium ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: EASE }}
            className="absolute left-1/2 top-full -translate-x-1/2 pt-2"
          >
            <ul className="w-[320px] rounded border border-line bg-surface p-2 shadow-xl shadow-black/20">
              {menu.items.map((r) => (
                <DesktopMenuLink key={`${menu.id}-${r.page}-${r.label}`} link={r} currentPage={currentPage} onPick={() => setOpen(null)} />
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DesktopMenuLink: React.FC<{ link: NavLink; currentPage: Page; onPick: () => void }> = ({ link, currentPage, onPick }) => {
  const active = isLinkActive(link.page, currentPage);
  return (
    <li>
      <Link
        to={link.page}
        aria-current={active ? 'page' : undefined}
        onClick={() => {
          triggerHaptic('light');
          onPick();
        }}
        className={`group block rounded px-3 py-2.5 transition-colors duration-fast ease-premium hover:bg-surface-2 ${
          active ? 'bg-surface-2' : ''
        } ${link.description ? '' : 'mt-1 border-t border-line pt-3'}`}
      >
        <span className="flex items-center gap-2">
          <span className="text-small font-medium text-fg">{link.label}</span>
          {link.isNew && <Badge tone="accent" className="px-2 py-0.5">New</Badge>}
        </span>
        {link.description && <span className="mt-0.5 block text-xs text-muted">{link.description}</span>}
      </Link>
    </li>
  );
};

/* ------------------------------------------------------------------ Header */

export const Header: React.FC<HeaderProps> = ({ toggleTheme, currentPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Mobile accordions: which menus are expanded. Defaults to the one holding the current page.
  const [mobileExpanded, setMobileExpanded] = useState<Set<string>>(new Set());

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const mobileIdPrefix = useId();

  /* ---------------- Scroll state (passive + rAF) ---------------- */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  /* ---------------- Close everything on route change ---------------- */
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [currentPage]);

  // When the sheet opens, expand the menu that holds the current page.
  useEffect(() => {
    if (!mobileOpen) return;
    const active = NAV_ITEMS.find((i): i is MenuItem => i.type === 'menu' && menuHasActive(i, currentPage));
    setMobileExpanded(new Set(active ? [active.id] : []));
  }, [mobileOpen, currentPage]);

  /* ---------------- Mobile sheet ---------------- */
  const closeMobile = useCallback((restoreFocus = true) => {
    setMobileOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  // Close the sheet if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!mobileOpen) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Initial focus: first control in the sheet.
    const raf = window.requestAnimationFrame(() => {
      sheetRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMobile();
        return;
      }
      if (e.key !== 'Tab' || !sheetRef.current) return;
      // Trap focus across the menu toggle and the sheet (skipping collapsed accordion panels).
      const items = [
        menuButtonRef.current,
        ...Array.from(sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => !el.closest('[hidden]')),
      ].filter((el): el is HTMLElement => !!el);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const inside = active && items.includes(active);
      if (e.shiftKey) {
        if (!inside || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen, closeMobile]);

  const onMobileLinkClick = () => {
    triggerHaptic('light');
    setMobileOpen(false);
  };

  const toggleMobileSection = (id: string) =>
    setMobileExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const mobileRowClass =
    'flex min-h-[48px] w-full items-center justify-between gap-4 border-b border-line text-left text-lg text-fg transition-colors duration-fast ease-premium hover:text-muted';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 border-b bg-bg/80 backdrop-blur-md transition-colors duration-base ease-premium ${
          scrolled || mobileOpen ? 'border-line' : 'border-line/50'
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-wide items-center justify-between px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {/* Left: logo */}
          <div className="flex items-center">
            <Link
              to="home"
              aria-label="ExponentOS home"
              className="-mx-1 inline-flex h-9 items-center rounded px-1"
              onClick={() => triggerHaptic('light')}
            >
              <Logo />
            </Link>
          </div>

          {/* Center: primary nav (desktop) */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) =>
                item.type === 'page' ? (
                  <li key={item.page}>
                    <Link
                      to={item.page}
                      aria-current={currentPage === item.page ? 'page' : undefined}
                      className={`${navLinkClass} ${currentPage === item.page ? 'text-fg' : ''}`}
                      onClick={() => triggerHaptic('light')}
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.id}>
                    <DesktopMenu menu={item} open={openMenu === item.id} setOpen={setOpenMenu} currentPage={currentPage} />
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Right: theme, CTA, mobile menu */}
          <div className="flex items-center justify-end gap-2">
            <ThemeToggle toggle={toggleTheme} />
            <div className="hidden sm:block">
              <CtaLink source="header" size="sm">
                {SITE_CONFIG.ctaShort}
              </CtaLink>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => {
                triggerHaptic('light');
                if (mobileOpen) closeMobile(false);
                else setMobileOpen(true);
              }}
              className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded text-fg transition-colors duration-fast ease-premium hover:bg-surface-2 lg:hidden"
            >
              {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet. Rendered outside <header> so backdrop-filter doesn't become its containing block. */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={sheetRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-bg px-6 py-6 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex min-h-full flex-col">
              <ul className="border-t border-line">
                {NAV_ITEMS.map((item) => {
                  if (item.type === 'page') {
                    const active = currentPage === item.page;
                    return (
                      <li key={item.page}>
                        <Link
                          to={item.page}
                          aria-current={active ? 'page' : undefined}
                          onClick={onMobileLinkClick}
                          className={mobileRowClass}
                        >
                          <span className={active ? 'font-medium' : ''}>{item.label}</span>
                        </Link>
                      </li>
                    );
                  }
                  const expanded = mobileExpanded.has(item.id);
                  const panelId = `${mobileIdPrefix}-${item.id}`;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => toggleMobileSection(item.id)}
                        className={mobileRowClass}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 text-muted transition-transform duration-fast ease-premium ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <ul id={panelId} hidden={!expanded} className="border-b border-line py-2 pl-4">
                        {item.items.map((r) => {
                          const active = isLinkActive(r.page, currentPage);
                          return (
                            <li key={`${item.id}-${r.page}-${r.label}`}>
                              <Link
                                to={r.page}
                                aria-current={active ? 'page' : undefined}
                                onClick={onMobileLinkClick}
                                className="flex min-h-[44px] items-center justify-between gap-4 text-body text-muted transition-colors duration-fast ease-premium hover:text-fg"
                              >
                                <span className={active ? 'font-medium text-fg' : ''}>{r.label}</span>
                                {r.isNew && <Badge tone="accent">New</Badge>}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-10">
                <CtaLink source="mobile-menu" size="lg" fullWidth />
                <p className="mt-4 text-center text-small text-muted">{SITE_CONFIG.reassurance.join(' · ')}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
