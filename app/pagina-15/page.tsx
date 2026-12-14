"use client";

import { useRef, useState } from "react";
import Sidebar from "../components/Sidebar";
import "./style.css";
import { FaGithub } from "react-icons/fa";

type Project = {
  title: string;
  description: string;
  images: string[];
  github: string;
  category: string;
  status: string;
  year: string;
  tags: string[];
};

const projects: Project[] = [
  {
    title: "Project – Part 1",
    description:
      "Administrative System – Login, Human Resources, Marketing, and Middleware.",
    images: [
      "./images/1.png",
      "./images/1.1.png",
      "./images/1.1.3.png",
      "./images/1.1.4.png",
      "./images/1.1.5.png",
      "./images/1.1.6.png",
    ],
    github:
      "https://github.com/adrianedwinaguirrerojas-maker/Proyecto-parte-1-.git",
    category: "Web design",
    status: "Live",
    year: "2026",
    tags: ["Next.js", "Node.js", "Supabase", "PostgreSQL", "APA 6"],
  },

  {
    title: "Project – Part 2",
    description:
      "Public Frontend – User Portal, Job Applications, and Services.",
    images: ["./images/2.png", "./images/3.png", "./images/4.png"],
    github:
      "https://github.com/adrianedwinaguirrerojas-maker/Proyecto-parte-2-.git",
    category: "Interactive",
    status: "Live",
    year: "2026",
    tags: ["Next.js", "Node.js", "Supabase", "PostgreSQL", "APA 6"],
  },
];

function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = images.length;

  const goTo = (index: number) => setCurrent((index + total) % total);
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) (diff < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <div
      className="carousel"
      aria-roledescription="carousel"
      aria-label={`${title} images`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Preview ${i + 1} of ${title}`}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            aria-hidden={i !== current}
          />
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            className="carousel-btn carousel-btn--prev"
            onClick={prev}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel-btn carousel-btn--next"
            onClick={next}
            aria-label="Next image"
          >
            ›
          </button>

          <div className="carousel-dots">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === current}
                className={`carousel-dot${i === current ? " is-active" : ""}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <div className="projects-layout">
      <Sidebar />

      <main className="projects-container">
        <header className="projects-header">
          <div>
            <span className="projects-label"></span>
            <h1>My Projects</h1>
            <p>
              Includes the complete source code, database, and APA 6 report,
              providing a starting point for future development.
            </p>
          </div>

          <div className="projects-counter">
            <strong>{total}</strong>
            <span>Projects</span>
          </div>
        </header>

        <section aria-labelledby="featured-projects">
          <div className="projects-section-title">
            <h2 id="featured-projects">Featured work</h2>
            <span>{projects.length} total</span>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-image-wrapper">
                  <ImageCarousel
                    images={project.images}
                    title={project.title}
                  />

                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="project-status">{project.status}</span>
                </div>

                <div className="project-info">
                  <span className="project-category">{project.category}</span>

                  <h2>{project.title}</h2>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <small>{project.year}</small>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub aria-hidden="true" />
                      View on GitHub <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
