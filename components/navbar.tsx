"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Image from "next/image";

import { ThemeSwitcher } from "@/components/theme-switcher";
import { getData } from "@/data/locales";
import { useLocale } from "@/hooks/use-locale";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const menuItems = getData(locale).navigation;
  const languageHref =
    locale === "de"
      ? pathname.replace(/^\/de(?=\/|$)/, "") || "/"
      : pathname === "/"
        ? "/de"
        : `/de${pathname}`;

  return (
    <Navbar
      isBordered
      className="bg-background/70 backdrop-blur-md border-b border-divider"
      isMenuOpen={isMenuOpen}
      maxWidth="xl"
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarBrand className="flex-none">
        <motion.div
          animate={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            className="flex items-center gap-2 text-sm font-bold text-foreground sm:text-base"
            href={locale === "de" ? "/de" : "/"}
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              priority
              alt="Florencia Galarza"
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-primary-500/50"
              height={36}
              src="/Foto.jpeg"
              width={36}
            />
            <span className="whitespace-nowrap">
              {locale === "de" ? "Hallo, ich bin Flor" : "Hi, I'm Flor"}
            </span>
          </Link>
        </motion.div>
      </NavbarBrand>

      <NavbarContent
        className="hidden flex-1 justify-center gap-6 lg:flex"
        justify="center"
      >
        {menuItems.map((item, index) => (
          <NavbarItem key={item.name}>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: -10 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                className={`flex items-center gap-2 transition-colors ${
                  pathname === item.href
                    ? "text-primary-500 font-semibold"
                    : "text-foreground hover:text-primary-500"
                }`}
                href={item.href}
              >
                <Icon className="w-5 h-5 text-primary-500" icon={item.icon} />
                {item.name}
              </Link>
            </motion.div>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent className="flex-none gap-2" justify="end">
        <NavbarItem>
          <ThemeSwitcher />
        </NavbarItem>
        <NavbarItem className="hidden lg:flex">
          <Link
            aria-label={locale === "de" ? "Switch to English" : "Auf Deutsch wechseln"}
            className="font-semibold text-primary-500"
            href={languageHref}
          >
            {locale === "de" ? "EN" : "DE"}
          </Link>
        </NavbarItem>
        <NavbarItem className="lg:hidden">
          <NavbarMenuToggle
            aria-label={
              locale === "de"
                ? isMenuOpen
                  ? "Menü schließen"
                  : "Menü öffnen"
                : isMenuOpen
                  ? "Close menu"
                  : "Open menu"
            }
          />
        </NavbarItem>
      </NavbarContent>

      {/* Mobile Menu */}
      <NavbarMenu className="bg-background/80 backdrop-blur-lg pt-6 lg:hidden">
        <div className="mx-auto max-w-lg space-y-4">
          {menuItems.map((item, index) => (
            <NavbarMenuItem key={item.name}>
              <motion.div
                animate={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link
                  className="w-full flex items-center gap-3 py-3 px-4 rounded-medium hover:bg-content1 transition-colors"
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="w-5 h-5 text-primary-500" icon={item.icon} />
                  {item.name}
                </Link>
              </motion.div>
            </NavbarMenuItem>
          ))}
          <NavbarMenuItem>
            <Link
              className="w-full flex items-center gap-3 py-3 px-4 rounded-medium hover:bg-content1 transition-colors"
              href={languageHref}
              onClick={() => setIsMenuOpen(false)}
            >
              <Icon className="w-5 h-5 text-primary-500" icon="lucide:languages" />
              {locale === "de" ? "English" : "Deutsch"}
            </Link>
          </NavbarMenuItem>
        </div>
      </NavbarMenu>
    </Navbar>
  );
};
