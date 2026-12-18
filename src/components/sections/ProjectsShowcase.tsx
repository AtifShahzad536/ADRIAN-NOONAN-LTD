import React, { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  HOUSE_PROJECTS,
  PROJECTS_DISCLAIMER,
  type ProjectPartId,
} from '../../data/projects';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import './ProjectsShowcase.css';

interface ProjectsShowcaseProps {
  mode?: 'homepage' | 'page';
  selectedId?: ProjectPartId;
  onSelectProject?: (id: ProjectPartId) => void;
  onNavigateProjectsPage?: (initialId?: ProjectPartId) => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  mode = 'homepage',
  selectedId,
  onSelectProject,
  onNavigateProjectsPage,
}) => {
  const [internalId, setInternalId] = useState<ProjectPartId>('full-refurbishment');
  const activeId = selectedId ?? internalId;
  const { ref, isVisible } = useReveal();

  const handleSelect = (id: ProjectPartId) => {
    if (onSelectProject) onSelectProject(id);
    else setInternalId(id);
  };

  const activeProject =
    HOUSE_PROJECTS.find((p) => p.id === activeId) ?? HOUSE_PROJECTS[0];

  return (
    <section id="projects-blueprint" className="section projects-blueprint">
      <Container>
        <div className="projects-blueprint__top">
          <SectionHeading
            eyebrow="Projects, Built Part by Part"
            title="Inside a North London Victorian terrace."
            subtitle="Explore how our trades come together across a typical period home—from roof and lime mortar brickwork to interior plastering and rear extensions."
          />

          {mode === 'homepage' && onNavigateProjectsPage && (
            <Button
              variant="secondary"
              onClick={() => onNavigateProjectsPage(activeId)}
              className="projects-blueprint__view-all"
            >
              <span>View Projects</span>
              <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Button>
          )}
        </div>

        <div ref={ref} className={`blueprint-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Left / Centre: Architectural Cutaway Victorian House */}
          <div className="blueprint-house-panel">
            <div className="blueprint-canvas">
              <svg
                viewBox="0 0 640 480"
                className="blueprint-svg"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Architectural cutaway diagram of a Victorian terraced house with clickable building zones"
              >
                {/* Ground line */}
                <line x1="28" y1="428" x2="612" y2="428" stroke="#B9AE9D" strokeWidth="1.5" />

                {/* Main House Outer Structure (Full Refurbishment zone) */}
                <rect
                  x="110"
                  y="145"
                  width="310"
                  height="283"
                  fill={activeId === 'full-refurbishment' ? 'rgba(138, 51, 36, 0.08)' : '#FFFFFF'}
                  stroke={activeId === 'full-refurbishment' ? '#8A3324' : '#2B211C'}
                  strokeWidth={activeId === 'full-refurbishment' ? '2.2' : '1.4'}
                />

                {/* Pitched Slate Roof & Chimney (Roof and Guttering zone) */}
                <polygon
                  points="96,145 265,48 434,145"
                  fill={activeId === 'roof-guttering' ? 'rgba(138, 51, 36, 0.14)' : '#EFECE6'}
                  stroke={activeId === 'roof-guttering' ? '#8A3324' : '#2B211C'}
                  strokeWidth={activeId === 'roof-guttering' ? '2.2' : '1.4'}
                />
                {/* Chimney */}
                <rect
                  x="160"
                  y="42"
                  width="34"
                  height="64"
                  fill={activeId === 'roof-guttering' ? 'rgba(138, 51, 36, 0.14)' : '#E5DFD4'}
                  stroke={activeId === 'roof-guttering' ? '#8A3324' : '#2B211C'}
                  strokeWidth="1.3"
                />
                <rect x="165" y="28" width="9" height="14" stroke="#2B211C" strokeWidth="1.2" />
                <rect x="180" y="28" width="9" height="14" stroke="#2B211C" strokeWidth="1.2" />
                {/* Gutter & Downpipe */}
                <line
                  x1="96"
                  y1="149"
                  x2="434"
                  y2="149"
                  stroke={activeId === 'roof-guttering' ? '#8A3324' : '#2B211C'}
                  strokeWidth="2.4"
                />
                <line
                  x1="106"
                  y1="149"
                  x2="106"
                  y2="428"
                  stroke={activeId === 'roof-guttering' ? '#8A3324' : '#7A6F66'}
                  strokeWidth="1.6"
                />

                {/* Left Brick Facade Bay (Exterior Repointing zone) */}
                <rect
                  x="110"
                  y="145"
                  width="126"
                  height="283"
                  fill={activeId === 'exterior-repointing' ? 'rgba(138, 51, 36, 0.13)' : 'transparent'}
                  stroke={activeId === 'exterior-repointing' ? '#8A3324' : '#C9BFAE'}
                  strokeWidth={activeId === 'exterior-repointing' ? '2' : '1'}
                />
                {/* Brick courses hint */}
                <line x1="118" y1="215" x2="152" y2="215" stroke="#C9BFAE" strokeWidth="1" />
                <line x1="118" y1="224" x2="145" y2="224" stroke="#C9BFAE" strokeWidth="1" />
                <line x1="118" y1="325" x2="152" y2="325" stroke="#C9BFAE" strokeWidth="1" />
                {/* Sash windows */}
                <rect x="148" y="182" width="54" height="78" fill="#F6F3EE" stroke="#2B211C" strokeWidth="1.2" />
                <line x1="148" y1="221" x2="202" y2="221" stroke="#2B211C" strokeWidth="1" />
                <line x1="175" y1="182" x2="175" y2="260" stroke="#2B211C" strokeWidth="0.8" />
                {/* Front door */}
                <rect x="150" y="314" width="50" height="114" fill="#E8E2D9" stroke="#2B211C" strokeWidth="1.2" />
                <rect x="158" y="324" width="34" height="24" fill="#F6F3EE" stroke="#2B211C" strokeWidth="0.9" />

                {/* Cutaway Interior Rooms (Plastering and Painting zone) */}
                <rect
                  x="236"
                  y="145"
                  width="184"
                  height="142"
                  fill={activeId === 'plastering-painting' ? 'rgba(138, 51, 36, 0.12)' : '#FAF8F4'}
                  stroke={activeId === 'plastering-painting' ? '#8A3324' : '#B9AE9D'}
                  strokeWidth={activeId === 'plastering-painting' ? '2' : '1.1'}
                />
                {/* Floor slab & staircase hint */}
                <line x1="236" y1="287" x2="420" y2="287" stroke="#2B211C" strokeWidth="1.6" />
                <polyline
                  points="250,428 250,398 272,398 272,368 294,368 294,338 316,338 316,308 338,308 338,287"
                  stroke="#9B8E82"
                  strokeWidth="1.2"
                  fill="none"
                />
                {/* Fireplace & cornice */}
                <rect x="358" y="228" width="44" height="59" stroke="#7A6F66" strokeWidth="1.1" />
                <line x1="240" y1="158" x2="416" y2="158" stroke="#D9CFC0" strokeWidth="1" strokeDasharray="3 3" />

                {/* Single-Storey Rear Extension (Rear Extension zone) */}
                <polygon
                  points="420,287 568,312 568,428 420,428"
                  fill={activeId === 'rear-extension' ? 'rgba(138, 51, 36, 0.14)' : '#FFFFFF'}
                  stroke={activeId === 'rear-extension' ? '#8A3324' : '#2B211C'}
                  strokeWidth={activeId === 'rear-extension' ? '2.2' : '1.4'}
                />
                {/* Rooflight & bi-fold doors */}
                <line x1="452" y1="292" x2="528" y2="305" stroke="#8A3324" strokeWidth="2" />
                <rect x="444" y="334" width="96" height="94" fill="#F6F3EE" stroke="#2B211C" strokeWidth="1.2" />
                <line x1="476" y1="334" x2="476" y2="428" stroke="#2B211C" strokeWidth="1" />
                <line x1="508" y1="334" x2="508" y2="428" stroke="#2B211C" strokeWidth="1" />
              </svg>

              {/* Clickable Hotspots */}
              {HOUSE_PROJECTS.map((project) => {
                const isActive = project.id === activeId;
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`blueprint-hotspot ${isActive ? 'is-active' : ''}`}
                    style={{ left: `${project.hotspot.x}%`, top: `${project.hotspot.y}%` }}
                    onMouseEnter={() => handleSelect(project.id)}
                    onClick={() => handleSelect(project.id)}
                    aria-pressed={isActive}
                  >
                    <span className="blueprint-hotspot__dot" aria-hidden="true" />
                    <span className="blueprint-hotspot__label">{project.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="blueprint-caption">
              <Info size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{PROJECTS_DISCLAIMER}</span>
            </div>
          </div>

          {/* Right: Active Project Detail Panel */}
          <aside className="blueprint-detail card" aria-live="polite">
            <div className="blueprint-detail__media">
              <img
                src={activeProject.image}
                alt={activeProject.imageAlt}
                className="blueprint-detail__img"
              />
              <span className="blueprint-detail__badge">{activeProject.label}</span>
            </div>

            <div className="blueprint-detail__body">
              <span className="blueprint-detail__area">{activeProject.area}</span>
              <h3 className="blueprint-detail__title">{activeProject.title}</h3>
              <p className="blueprint-detail__desc">{activeProject.workDone}</p>

              <div className="blueprint-detail__services">
                <span className="blueprint-detail__services-label">Services used</span>
                <ul className="blueprint-detail__tags">
                  {activeProject.servicesUsed.map((svc) => (
                    <li key={svc}>{svc}</li>
                  ))}
                </ul>
              </div>

              {mode === 'homepage' && onNavigateProjectsPage ? (
                <button
                  type="button"
                  className="blueprint-detail__cta"
                  onClick={() => onNavigateProjectsPage(activeProject.id)}
                >
                  <span>View project</span>
                  <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </button>
              ) : (
                <a href={`#project-detail-${activeProject.id}`} className="blueprint-detail__cta">
                  <span>View before, during &amp; after</span>
                  <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
};
