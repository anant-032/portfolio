import React from "react";
import Image from "next/image";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900 py-8">
      <div className="mx-auto max-w-3xl px-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
        <p className="font-medium">Anant</p>
        <p className="mb-2">Building intelligent systems and full-stack apps</p>
        <div className="flex justify-center gap-4 mb-2">
          <a
            href="https://github.com/anant"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-5 h-5"
          >
            <Image
              src="/icons/github.svg"
              alt="GitHub"
              width={20}
              height={20}
            />
          </a>
          <a
            href="https://linkedin.com/in/anant"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-5 h-5"
          >
            <Image
              src="/icons/linkedin.svg"
              alt="LinkedIn"
              width={20}
              height={20}
            />
          </a>
        </div>
        <p>© {new Date().getFullYear()} Anant. All rights reserved.</p>
      </div>
    </footer>
  );
};
