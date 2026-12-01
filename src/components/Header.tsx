'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="The Voice NPO home">
          <Image
            src="/assets/logo.jpg"
            alt="The Voice NPO — Advocacy, Community, Empowerment"
            width={420}
            height={420}
            priority
          />
        </Link>
        <button
          ref={buttonRef}
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((current) => !current)}
        >
          Menu
        </button>
        <nav id="nav" className={open ? 'open' : undefined} aria-label="Primary">
          <ul>
            {site.nav.map((item) => (
              <li key={item.label} className={item.children ? 'has-sub' : undefined}>
                <Link href={item.href} onClick={closeMenu}>
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="sub">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link href={child.href} onClick={closeMenu}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <Link className="btn btn-sun" href="/#donate" onClick={closeMenu}>
            Donate
          </Link>
        </nav>
      </div>
    </header>
  );
}
