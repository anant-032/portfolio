import React from "react";

export interface Project {
  title: string;
  description: string;
  link?: string;
}

export interface ProjectsProps {
  id?: string;
  projects: Array<{
    title: string;
    description: string;
    architecture?: string;
    problemStatement?: string;
    solution?: string;
    challenges?: string[];
    techStack: string[];
    githubUrl?: string;
    liveUrl?: string;
  }>;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, id }) => {
  return (
    <section id={id} className="w-full max-w-3xl py-16">
      <h2 className="mb-8 text-2xl font-semibold text-black dark:text-zinc-50">
        Projects
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:grid-flow-row-dense">
        {projects.map((p, idx) => (
          <div
            key={idx}
            className={`rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-blue-300 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-blue-600 ${
              idx === 0 ? 'lg:col-span-2' : ''
            }`}
          >
            <h3 className="mb-3 text-xl font-medium text-black dark:text-zinc-50">
              {p.title}
            </h3>
            <p className="mb-4 text-zinc-600 dark:text-zinc-400">
              {p.description}
            </p>
            {p.problemStatement && (
              <p className="mb-2 font-semibold text-zinc-700 dark:text-zinc-300">
                Problem: <span className="font-normal">{p.problemStatement}</span>
              </p>
            )}
            {p.architecture && (
              <p className="mb-2 font-semibold text-zinc-700 dark:text-zinc-300">
                Architecture: <span className="font-normal">{p.architecture}</span>
              </p>
            )}
            {p.solution && (
              <p className="mb-2 font-semibold text-zinc-700 dark:text-zinc-300">
                Solution: <span className="font-normal">{p.solution}</span>
              </p>
            )}
            {p.challenges && p.challenges.length > 0 && (
              <div className="mb-4">
                <p className="font-semibold text-zinc-700 dark:text-zinc-300">
                  Key Challenges:
                </p>
                <ul className="list-disc list-inside text-zinc-600 dark:text-zinc-400">
                  {p.challenges.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mb-4 flex flex-wrap gap-2">
              {p.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-zinc-200 px-2 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  className="rounded px-3 py-1 bg-blue-500 text-white hover:bg-blue-600"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )}
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  className="rounded px-3 py-1 bg-green-500 text-white hover:bg-green-600"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
