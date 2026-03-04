"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingCart } from "lucide-react";

import { BranchSelector } from "@/components/branch-selector";
import { LanguageToggle } from "@/components/language-toggle";
import { useAppState } from "@/components/providers";
import { SiteLogo } from "@/components/site-logo";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, setCartOpen } = useAppState();

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-background/85 backdrop-blur-xl">
      <div className="container flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-3">
          <Link className="group flex items-center gap-3" href="/">
            <SiteLogo />
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition hover:bg-white/80",
                pathname === link.href ? "bg-white shadow-sm" : "text-muted-foreground"
              )}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <BranchSelector />
          <LanguageToggle />
          <Button
            aria-label="Open cart"
            className="relative border-[#171310]/10 bg-[#171310] text-white shadow-panel hover:bg-[#2a211b] hover:text-white"
            onClick={() => setCartOpen(true)}
            size="icon"
            variant="outline"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">
                {cartCount}
              </span>
            ) : null}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button
            aria-label="Open cart"
            className="relative border-[#171310]/10 bg-[#171310] text-white shadow-panel hover:bg-[#2a211b] hover:text-white"
            onClick={() => setCartOpen(true)}
            size="icon"
            variant="outline"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">
                {cartCount}
              </span>
            ) : null}
          </Button>
          <details className="relative">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-white/70">
              <Menu className="h-4 w-4" />
            </summary>
            <div className="absolute right-0 mt-3 flex w-64 flex-col gap-2 rounded-3xl border border-border bg-white p-4 shadow-panel">
              <BranchSelector />
              <LanguageToggle />
              {NAV_LINKS.map((link) => (
                <Link className="rounded-2xl px-4 py-3 text-sm font-medium hover:bg-secondary" href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
