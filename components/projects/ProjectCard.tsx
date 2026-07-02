"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  GitBranch,
  ExternalLink,
  Sparkles,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

interface Project {
  title: string;
  year: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
      }}
    >
      <Card className="overflow-hidden p-0">
        {/* macOS Header */}

        <div className="flex items-center justify-between border-b border-cyan-500/20 bg-slate-900/80 px-6 py-4">

          <div className="flex gap-2">

            <div className="h-3 w-3 rounded-full bg-red-500" />

            <div className="h-3 w-3 rounded-full bg-yellow-500" />

            <div className="h-3 w-3 rounded-full bg-green-500" />

          </div>

          <span className="absolute left-1/2 -translate-x-1/2 text-sm font-semibold text-slate-400">
            {project.title}
          </span>

          <Sparkles
            size={18}
            className="text-cyan-400"
          />

        </div>

        <div className="p-8">

          {/* Header */}

          <div className="flex items-start justify-between">

            <div>

              <h2 className="text-3xl font-bold text-white">
                {project.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-3">

                <div className="flex items-center gap-2 text-cyan-400">

                  <Calendar size={18} />

                  {project.year}

                </div>

                <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300">
                  Featured
                </span>

              </div>

            </div>

            <motion.div
              whileHover={{
                rotate: 15,
                scale: 1.15,
              }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-3xl"
            >
              🚀
            </motion.div>

          </div>

          {/* Preview */}

          <div className="mt-8 overflow-hidden rounded-2xl border border-cyan-500/20">

            <motion.div
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.4,
              }}
              className="flex aspect-video items-center justify-center bg-gradient-to-br from-cyan-500/10 via-slate-900 to-blue-500/10"
            >

              <div className="text-center">

                <div className="text-7xl">
                  🚀
                </div>

                <h3 className="mt-4 text-xl font-bold text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-2 text-slate-400">
                  AI Project Preview
                </p>

              </div>

            </motion.div>

          </div>

          {/* Description */}

          <p className="mt-8 leading-8 text-slate-300">
            {project.description}
          </p>

          {/* Tech */}

          <div className="mt-8 flex flex-wrap gap-3">

            {project.technologies.map((tech) => (
              <Badge key={tech}>
                {tech}
              </Badge>
            ))}

          </div>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Button
              href={project.github}
              external
            >
              <GitBranch
                className="mr-2"
                size={18}
              />

              GitHub

            </Button>

            <Button
              href={project.demo}
              variant="secondary"
              external
            >
              <ExternalLink
                className="mr-2"
                size={18}
              />

              Live Demo

            </Button>

            <Button
              href="#contact"
              variant="secondary"
            >
              🤖 Ask AI

            </Button>

          </div>

        </div>

      </Card>
    </motion.div>
  );
}