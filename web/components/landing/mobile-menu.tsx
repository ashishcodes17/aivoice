"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from "@/components/ui/menu";

/** The header links, on screens too narrow to show them in a row. */
export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  return (
    <Menu>
      <MenuTrigger aria-label="Open menu" className="flex size-10 items-center justify-center rounded-full text-[#16162a] outline-none hover:bg-black/5 focus-visible:ring-4 focus-visible:ring-primary/20 md:hidden">
        <MenuIcon className="size-5" />
      </MenuTrigger>
      <MenuPopup align="end" sideOffset={12} className="w-56">
        {[{ href: "/solutions", label: "Solutions" }, ...links].map((l) => (
          <MenuLinkItem key={l.href} render={<Link href={l.href} />} className="py-2.5">
            {l.label}
          </MenuLinkItem>
        ))}
      </MenuPopup>
    </Menu>
  );
}
