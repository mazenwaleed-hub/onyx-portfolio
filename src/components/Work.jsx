
import { projects } from "../data/projects";
import "./Work.css";
import { useEffect, useRef, useState } from "react";

export function Work() {
  const sectionRef = useRef(null);
  const scrollPosition = useRef(null);

  const [visible, setVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  const projectsPerPage = 3;
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const startIndex = currentPage * projectsPerPage;

  const visibleProjects = projects.slice(
    startIndex,
    startIndex + projectsPerPage
  );

  // Scroll Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Preserve scroll position after changing projects
  useEffect(() => {
    if (scrollPosition.current !== null) {
      window.scrollTo({
        top: scrollPosition.current,
        behavior: "instant",
      });

      scrollPosition.current = null;
    }
  }, [currentPage]);

  // Change Page
  const changePage = (page) => {
    if (page < 0 || page >= totalPages) return;

    scrollPosition.current = window.scrollY;
    setCurrentPage(page);
  };

  return (
    <section
      id="Work"
      ref={sectionRef}
      className={visible ? "work-visible" : ""}
    >
      <div className="text work-animate">
        <div className="small-header">
          <div className="line"></div>
          <h4>Our Portfolio</h4>
          <div className="line"></div>
        </div>

        <div className="header">
          <h2>Our Simple Works</h2>
          <p>
            Explore a selection of our projects, showcasing creativity,
            thoughtful design, and modern web development.
          </p>
        </div>
      </div>

      <div className="works">
        {visibleProjects.map((project, index) => (
          <div
            className="work work-card-animate"
            key={project.id}
            style={{ "--delay": `${index * 150}ms` }}
          >
            <div className="work-image">
              <img src={project.image} alt={project.name} />
            </div>

            <div className="work-content">
              <div className="work-info">
                <h3>{project.name}</h3>
                <span>{project.year}</span>
              </div>

              <span className="work-category">
                {project.category}
              </span>

              <p>{project.description}</p>

              <div className="work-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="work-link"
              >
                View Website
                <span>↗</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="work-pagination">
          <button
            type="button"
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 0}
          >
            ← Prev
          </button>

          <span>
            {currentPage + 1} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage === totalPages - 1}
          >
            Next →
          </button>
        </div>
      )}
    </section>
  );
}
