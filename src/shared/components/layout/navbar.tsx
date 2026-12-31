"use client";

import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces/wght-italic.css";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Popover } from "@base-ui/react/popover";
import { ArrowRight, ChevronDown, LayoutDashboard, LogOut, Moon, Sun, UserRound } from "lucide-react";
import type { PracticeTrack } from "@/features/practice/catalog";
import { useAuth } from "@/shared/context/AuthContext";
import { useTheme } from "@/shared/context/ThemeContext";
import { Wordmark } from "./wordmark";
import { NavigationDrawer } from "./side-navigation";
import { InterviewLinks } from "./interview-links";
import { allProblems, currentSection, destinations, practiceLinks } from "./navigation";
import brand from "./brand.module.css";
import styles from "./navbar.module.css";

function MenuPanel({ label, children, account = false }: {
  label: string;
  children: ReactNode;
  account?: boolean;
}) {
  const path = usePathname();
  const branded = path === "/" || !!currentSection(path);
  return (
    <Popover.Portal>
      <Popover.Positioner className={styles.positioner} sideOffset={path === "/" ? 21 : 15} align={account ? "end" : "center"} collisionPadding={12}>
        <Popover.Popup aria-label={label} className={styles.popup + (branded ? " " + brand.brand : "")}
          initialFocus={input => input === "keyboard"}>
          {children}
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  );
}

function NavigationMenu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Popover.Root>
      <Popover.Trigger className={styles.navItem}>
        {label}<ChevronDown className={styles.chevron} size={15} aria-hidden />
      </Popover.Trigger>
      <MenuPanel label={label}>{children}</MenuPanel>
    </Popover.Root>
  );
}

function DesktopLinks({ tracks }: { tracks: PracticeTrack[] }) {
  return (
    <div className={styles.links}>
      <Link className={styles.navItem} href={destinations.roadmap.href}>Roadmap</Link>
      <Link className={styles.navItem} href={destinations.courses.href}>Courses</Link>
      {tracks.length ? (
        <NavigationMenu label="Practice">
          <div className={styles.practice}>
            <Link href={allProblems.href}>
              <allProblems.icon size={19} aria-hidden />{allProblems.label}<ArrowRight size={16} aria-hidden />
            </Link>
            {practiceLinks(tracks).map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} prefetch={false}><Icon size={18} aria-hidden />{label}</Link>
            ))}
          </div>
        </NavigationMenu>
      ) : <Link className={styles.navItem} href={destinations.practice.href}>Practice</Link>}

      <NavigationMenu label="Interview prep">
        <InterviewLinks />
      </NavigationMenu>
      <NavigationMenu label="Explore">
        <div className={styles.explore}>
          {[destinations.articles, destinations.resources, destinations.pricing].map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}><Icon size={18} aria-hidden />{label}</Link>
          ))}
        </div>
      </NavigationMenu>
    </div>
  );
}

export function Navbar({ tracks = [] }: { tracks?: PracticeTrack[] }) {
  const path = usePathname();
  return (
    <header data-slot="navbar-header" className={styles.header} data-home={path === "/"}>
      <nav aria-label="Main" className={brand.navigation + " " + styles.bar}>
        <div className={styles.identity}>
          <NavigationDrawer key={path} tracks={tracks} className="min-[72rem]:hidden" />
          <Link href="/" aria-label="BackendStack home" aria-current={path === "/" ? "page" : undefined} className="flex items-center">
            <Wordmark />
          </Link>
        </div>
        <DesktopLinks key={"links" + path} tracks={tracks} />
        <AccountActions key={"account" + path} showDashboard />
      </nav>
    </header>
  );
}

function AccountMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  if (!user) return null;
  const initials = (user.name || user.email).trim().split(/\s+/).map(part => part[0]).join("").slice(0, 2).toUpperCase();
  const staff = user.role === "admin" || user.role === "superadmin";
  const close = () => setOpen(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger aria-label="Account menu" className={styles.avatarButton}>
        <span>{initials}</span>
        <ChevronDown size={15} aria-hidden className={styles.chevron} />
      </Popover.Trigger>
      <MenuPanel account label="Account">
        <div className={styles.accountMenu}>
          <div className={styles.user}>
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          {staff && <Link href={user.role === "superadmin" ? "/superadmin" : "/admin"} onClick={close}>
            <LayoutDashboard size={17} aria-hidden />{user.role === "superadmin" ? "Superadmin" : "Admin"} console
          </Link>}
          <Link href="/dashboard" onClick={close}><LayoutDashboard size={17} aria-hidden />Dashboard</Link>
          <Link href="/profile" onClick={close}><UserRound size={17} aria-hidden />My profile</Link>
          <button type="button" onClick={() => { close(); void logout(); }}>
            <LogOut size={17} aria-hidden />Sign out
          </button>
        </div>
      </MenuPanel>
    </Popover.Root>
  );
}

export function AccountActions({ showDashboard = false }: { showDashboard?: boolean }) {
  const { user, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <div className={styles.actions}>
      <button type="button" className={styles.theme} onClick={toggleTheme}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      {isLoading ? <span className={styles.placeholder} aria-hidden /> : user ? <>
        {showDashboard && <Link className={styles.dashboard} href="/dashboard">Dashboard</Link>}
        <AccountMenu />
      </> : <>
        <Link className={styles.login} href="/login">Log in</Link>
        <Link className={styles.signup} href="/register">Sign up <ArrowRight size={16} aria-hidden /></Link>
      </>}
    </div>
  );
}
