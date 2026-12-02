"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  SidebarIcon,
  Building2,
  LayoutDashboard,
  MessagesSquare,
  Settings,
  Trophy,
  Users2,
} from "lucide-react";

import user from "@/public/user.jpg";
import logo from "@/public/logo.png";

const navElements = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Clubs", href: "/clubs", icon: Building2 },
  { title: "Groups", href: "/groups", icon: Users2 },
  { title: "Group Chat", href: "", icon: MessagesSquare },
  { title: "Competitions", href: "", icon: Trophy },
  { title: "Settings", href: "/account", icon: Settings },
];

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const pathname = usePathname();

  return (
    <aside
      className={`flex h-screen shrink-0 flex-col overflow-hidden border-r border-gray-300 px-2 py-3 text-gray-700 shadow-lg transition-[width] duration-300 ${
        isCollapsed ? "w-16" : "w-68"
      }`}
    >
      {/* Logo and collapse button */}
      <div
        className={`flex h-12 w-full shrink-0 items-center border-b border-gray-200 pb-2 ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        {!isCollapsed && (
          <Link href="/dashboard" className="flex min-w-0 items-center gap-2">
            <Image src={logo} className="w-11 shrink-0 p-1" alt="ClubUp logo" />
            <h2 className="text-xl font-medium">ClubUp</h2>
          </Link>
        )}

        <button
          type="button"
          onClick={() => {
            setIsCollapsed((prev) => !prev);
          }}
          className="shrink-0 rounded-md p-2 transition-colors hover:cursor-pointer hover:bg-gray-200"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
        >
          <SidebarIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Navigation */}
      <div className="mt-10 flex-1 overflow-y-auto overflow-x-hidden">
        <nav className="flex flex-col gap-1">
          {navElements.map((navElement) => {
            const Icon = navElement.icon;

            const isActive =
              navElement.href !== "" &&
              (pathname === navElement.href ||
                pathname.startsWith(`${navElement.href}/`));

            const linkClassName = `flex h-11 w-full shrink-0 items-center justify-start gap-3 rounded-md px-3 text-lg transition-colors duration-200 ${
              isActive
                ? "bg-gray-200 font-medium text-gray-900"
                : "text-gray-700 hover:bg-gray-100"
            }`;

            if (!navElement.href) {
              return (
                <div
                  key={navElement.title}
                  title={isCollapsed ? navElement.title : undefined}
                  aria-disabled="true"
                  className={`${linkClassName} cursor-not-allowed opacity-50`}
                >
                  <Icon className="h-6 w-6 shrink-0" />

                  {!isCollapsed && (
                    <span className="whitespace-nowrap">
                      {navElement.title}
                    </span>
                  )}
                </div>
              );
            }

            return (
              <Link
                href={navElement.href}
                key={navElement.title}
                title={isCollapsed ? navElement.title : undefined}
                aria-current={isActive ? "page" : undefined}
                className={linkClassName}
              >
                <Icon className="h-6 w-6 shrink-0" />

                {!isCollapsed && (
                  <span className="whitespace-nowrap">{navElement.title}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Club information */}
      <div
        className={`mt-auto flex min-h-13 w-full shrink-0 items-center overflow-hidden border-t border-gray-200 ${
          isCollapsed ? "justify-center" : "gap-2"
        }`}
      >
        <button
          type="button"
          className="shrink-0 cursor-pointer"
          aria-label="Club information"
        >
          <Image
            src={user}
            className="h-11 w-11 shrink-0 rounded-md object-contain p-1 tranistion-color duration-300 hover:bg-gray-200"
            alt="Taekwondo Klub Derventa logo"
          />
        </button>

        {!isCollapsed && (
          <div>
            <h3 className="leading-tight">Srdjan Teofilovic</h3>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
