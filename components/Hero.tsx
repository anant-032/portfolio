import Image from "next/image";
import React from "react";

export interface HeroProps {
  title: string;
  subtitle?: string;
  description?: React.ReactNode;
  logoSrc?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
  primaryAction: {
    href: string;
    label: string;
    iconSrc?: string;
    iconAlt?: string;
    iconWidth?: number;
    iconHeight?: number;
  };
  secondaryAction: {
    href: string;
    label: string;
  };
}

export const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  description,
  logoSrc = "/next.svg",
  logoAlt = "Next.js logo",
  logoWidth = 100,
  logoHeight = 20,
  primaryAction,
  secondaryAction,
}) => {
  return (
    <>
      <Image
        className="dark:invert"
        src={logoSrc}
        alt={logoAlt}
        width={logoWidth}
        height={logoHeight}
        priority
      />
      <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
        <h1 className="max-w-xs text-5xl font-bold leading-tight tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          {title}
        </h1>
        {subtitle && (
          <h2 className="max-w-xs text-xl font-medium text-zinc-700 dark:text-zinc-300">
            {subtitle}
          </h2>
        )}
        {description && (
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
        <a
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
          href={primaryAction.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {primaryAction.iconSrc && (
            <Image
              className="dark:invert"
              src={primaryAction.iconSrc}
              alt={primaryAction.iconAlt || ""}
              width={primaryAction.iconWidth || 16}
              height={primaryAction.iconHeight || 16}
            />
          )}
          {primaryAction.label}
        </a>
        <a
          className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
          href={secondaryAction.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {secondaryAction.label}
        </a>
      </div>
    </>
  );
};
