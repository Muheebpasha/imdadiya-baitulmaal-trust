import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "pay" | "light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand-700 text-white shadow-card hover:bg-brand-800 hover:shadow-card-hover",
  secondary: "bg-leaf-500 text-white shadow-card hover:bg-leaf-600 hover:shadow-card-hover",
  outline: "border-2 border-brand-700 text-brand-700 hover:bg-brand-700 hover:text-white",
  pay: "bg-gradient-to-r from-leaf-500 to-leaf-600 text-white shadow-card hover:from-leaf-600 hover:to-leaf-700 hover:shadow-card-hover",
  light: "border-2 border-white/70 text-white hover:bg-white hover:text-brand-800",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;
type LinkProps = CommonProps & { href: string; external?: boolean; onClick?: () => void; "aria-label"?: string };

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200",
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-300",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );

  if (props.href !== undefined) {
    const { href, external, onClick } = props;
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick} aria-label={props["aria-label"]}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } = props as ButtonProps;
  void _v;
  void _s;
  void _c;
  void _ch;
  void _h;
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
