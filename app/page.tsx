import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { Navbar } from "../components/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navbar />
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between pt-32 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div id="hero">
          <Hero
            title="Anant"
            subtitle="Computer Science Engineering Student"
            description={
              "Specializing in backend systems and intelligent applications. I build scalable, efficient software as part of my CS engineering training."
            }
            primaryAction={{
              href: '#projects',
              label: 'View Projects',
            }}
            secondaryAction={{
              href: 'mailto:anant@example.com',
              label: 'Contact Me',
            }}
          />
        </div>
        <Projects
          id="projects"
          projects={[
            {
              title: "AVL AI Assistant",
              description: "Tool combining machine learning and algorithms to recommend AVL tree balancing operations.",
              architecture: "Distributed microservices: Python/TensorFlow inference engine exposed via Node.js/Express API gateway, containerized with Docker and orchestrated with Kubernetes.",
              problemStatement: "Developers often misapply rotations during AVL tree updates, leading to skewed trees and degraded performance at scale.",
              solution: "Deployed an AI model that inspects tree state and transaction context, returning precise rotation sequences to maintain strict balance.",
              challenges: [
                "Maintaining sub-50ms response time for real-time assistance",
                "Validating ML output against formal AVL invariants",
                "Orchestrating GPU-backed inference in a stateless cloud environment",
              ],
              techStack: ["Python", "TensorFlow", "Node.js", "Docker", "Kubernetes"],
              githubUrl: "https://github.com/example/avl-assistant",
            },

            {
              title: "Portfolio Website",
              description: "A personal site showcasing work and blog posts.",
              problemStatement: "Needed a central online presence to consolidate projects and blog content.",
              solution: "Built a performant Next.js site with markdown-based blog and static generation.",
              challenges: [
                "Optimizing build time for large content volume",
                "Implementing responsive dark/light mode with Tailwind",
              ],
              techStack: ["Next.js", "Tailwind", "TypeScript"],
              githubUrl: "https://github.com/example/portfolio",
              liveUrl: "https://example.com",
            },
            {
              title: "API Service",
              description: "Backend service providing JSON APIs.",
              problemStatement: "Legacy monolith slowed feature development and scaled poorly.",
              solution: "Rewrote as modular Node.js/Express microservice with MongoDB and Redis caching.",
              challenges: [
                "Ensuring zero-downtime migration",
                "Managing data consistency across shards",
              ],
              techStack: ["Node.js", "Express", "MongoDB"],
              githubUrl: "https://github.com/example/api-service",
            },
            {
              title: "Design System",
              description: "Reusable component library for internal apps.",
              problemStatement: "Different teams duplicated UI elements leading to inconsistent UX.",
              solution: "Created a Storybook-driven React component library distributed via npm.",
              challenges: [
                "Maintaining backward compatibility",
                "Documenting usage patterns for non-designers",
              ],
              techStack: ["React", "Storybook", "CSS Modules"],
              githubUrl: "https://github.com/example/design-system",
              liveUrl: "https://npmjs.com/package/design-system",
            },
          ]}
        />
        <Skills id="skills" />
      </main>
    </div>
  );
}
