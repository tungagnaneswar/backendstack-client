"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { interviewLinks } from "./navigation";
import styles from "./navbar.module.css";

export function InterviewLinks({ close }: { close?: () => void }) {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  return (
    <div className={styles.interviews}>
      {interviewLinks.map(({ href, label, description, icon: Icon, illustration }) => (
        <Link key={href} href={href} prefetch={false} onClick={close}
          aria-current={path === href ? "page" : undefined}>
          <span className={styles.art} aria-hidden>
            {(!illustration || !ready) && <Icon size={23} />}
            {illustration && <Image src={illustration} width={52} height={52} alt=""
              loading="eager" onLoad={() => setReady(true)} style={{ opacity: ready ? 1 : 0 }} />}
          </span>
          <span>{label}<small>{description}</small></span>
        </Link>
      ))}
    </div>
  );
}
