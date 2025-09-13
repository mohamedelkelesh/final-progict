"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

// ✅ استيراد أيقونات FontAwesome بطريقة صحيحة
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";

export function Nanebar() {
  const MenuItems: { path: string; content: string }[] = [
    { path: "/products", content: "Products" },
    { path: "/category", content: "Category" },
    { path: "/brands", content: "Brands" },
    { path: "/cart", content: "Cart" },
    { path: "/wishlist", content: "Wishlist" },
    { path: "/orders", content: "Orders" },
  ];

  const MenuAuthItems: { path: string; content: string }[] = [
    { path: "/login", content: "Login" },
    { path: "/register", content: "Register" },
  ];

  return (
    <NavigationMenu viewport={false} className="max-w-full justify-between p-5 shadow-2xl">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/">
              <Image
                src="/images/freshcart-logo.svg"
                alt="logo"
                width={100}
                height={100}
                priority
              />
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {MenuItems.map((item) => (
          <NavigationMenuItem key={item.path}>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link href={item.path}>{item.content}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>

      <NavigationMenuList>
        {MenuAuthItems.map((item) => (
          <NavigationMenuItem key={item.path}>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link href={item.path}>{item.content}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}

        {/* ✅ الأيقونة بشكل آمن بدون i tag */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/logout">
              <FontAwesomeIcon icon={faArrowRightFromBracket} />
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
