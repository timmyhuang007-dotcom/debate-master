"use client";

import type { ReactNode } from "react";
import { signOutAction } from "@/app/auth/actions";

type LogoutButtonProps = {
  className?: string;
  children?: ReactNode;
};

export function LogoutButton({ className, children = "Log out" }: LogoutButtonProps) {
  return (
    <form action={signOutAction}>
      <button type="submit" className={className}>
        {children}
      </button>
    </form>
  );
}
