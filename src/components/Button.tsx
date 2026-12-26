import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  icon?: LucideIcon;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  href?: string;
  external?: boolean;
}

export function Button({
  children,
  variant = "primary",
  icon: Icon,
  type = "button",
  onClick,
  className = "",
  href,
  external,
}: ButtonProps) {
  const baseStyles =
    "inline-flex h-12 w-full max-w-72 cursor-pointer items-center justify-center gap-2 rounded-[28px] p-3 text-md font-semibold transition-all";

  const variants = {
    primary: "bg-cta text-on-cta hover:opacity-90",

    outline: "border border-cta text-cta hover:bg-cta/10",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
          onClick={onClick}
        >
          {Icon && <Icon className="h-4 w-4" />}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses} onClick={onClick}>
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
}
