import React from "react";

interface SkillCategory {
  name: string;
  skills: string[];
}

export const Skills: React.FC<{id?:string}> = ({id}) => {
  const categories: SkillCategory[] = [
    { name: "Frontend", skills: ["React", "Next.js", "Tailwind"] },
    { name: "Backend", skills: ["Node.js", "Express", "GraphQL"] },
    { name: "Tools", skills: ["Git", "Vercel", "Docker"] },
  ];

  return (
    <section id={id} className="w-full max-w-3xl py-16">
      <h2 className="mb-8 text-2xl font-semibold text-black dark:text-zinc-50">
        Skills
      </h2>
      <div className="space-y-10">
        {categories.map((cat, idx) => (
          <div
            key={cat.name}
            className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800"
          >
            <h3 className="mb-4 text-xl font-medium text-black dark:text-zinc-50">
              {cat.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200 transition-transform hover:scale-105"
                >
                  {skill}
                </span>
              ))}
            </div>
            {idx < categories.length - 1 && (
              <hr className="mt-6 border-zinc-300 dark:border-zinc-600" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
