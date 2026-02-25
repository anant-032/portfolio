import React from "react";

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 left-0 w-full bg-white/80 dark:bg-black/80 backdrop-blur-sm z-10">
      <ul className="flex flex-wrap justify-center gap-6 py-3">
        {[
          { href: '#hero', label: 'Home' },
          { href: '#projects', label: 'Projects' },
          { href: '#skills', label: 'Skills' },
        ].map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="relative text-sm font-medium text-zinc-800 dark:text-zinc-50 px-1 py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
