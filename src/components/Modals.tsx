import React, {useEffect, useState} from 'react';
import {ArrowUpRight, Check, X} from 'lucide-react';
import {ProjectItem} from '../data/studioData';

interface ManifestoModalProps {
  open: boolean;
  onClose: () => void;
  onStartProject: () => void;
}

export const ManifestoModal: React.FC<ManifestoModalProps> = ({open, onClose, onStartProject}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manifesto-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#111111] border border-[#2A2A2A] p-6 sm:p-8 chamfer-br shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#222222] pb-4 mb-6">
          <div>
            <p className="text-xs font-mono-tech text-[#DFFF00] mb-1">DOCUMENT // GURUDA_CYBER_MANIFESTO</p>
            <h2 id="manifesto-title" className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
              THE SYSTEMATIC MANIFESTO
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close manifesto"
            className="p-2 border border-[#222222] text-neutral-400 hover:text-[#0A0A0A] hover:bg-[#DFFF00] hover:border-[#DFFF00] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-sm font-mono-tech text-neutral-300 leading-relaxed">
          <p className="text-white font-medium">
            Soft gradients and decorative ambiguity belong to the last decade. Cyber Brutalism restores structural honesty to digital interfaces.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            {[
              ['01. EXPOSED STRUCTURE', 'Visible grids, crisp hairlines, and explicit coordinates establish spatial clarity before motion even begins.'],
              ['02. HIGH-SIGNAL CONTRAST', 'Deep matte #0A0A0A surfaces reserve #DFFF00 strictly for primary actions and critical telemetry shifts.'],
              ['03. ZERO DECORATIVE FLUFF', 'Every element carries functional weight: navigation, telemetry, or direct interaction.'],
              ['04. HARDWARE-GRADE SPEED', 'Interfaces respond within 150ms. Heavy visual bloat is replaced with deterministic geometry.'],
            ].map(([title, copy]) => (
              <div key={title} className="border border-[#222222] bg-[#0A0A0A] p-4">
                <h3 className="text-xs font-bold text-[#DFFF00] mb-1.5">{title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#222222] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono-tech text-neutral-500">REVISION: 2026.11 // ARCHIVE_OK</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="inline-flex items-center gap-2 bg-[#DFFF00] text-[#0A0A0A] px-5 py-2.5 text-xs font-mono-tech font-bold uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
          >
            START A PROJECT <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (projectCode: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({project, onClose, onStartSimilar}) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#111111] border border-[#2A2A2A] p-6 sm:p-8 chamfer-br max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#222222] pb-4 mb-5">
          <div>
            <p className="text-xs font-mono-tech text-[#DFFF00] mb-1">
              {project.category} · {project.year} · {project.client}
            </p>
            <h2 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              {project.code}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 border border-[#222222] text-neutral-400 hover:text-[#0A0A0A] hover:bg-[#DFFF00] hover:border-[#DFFF00] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full bg-[#0A0A0A] border border-[#222222] overflow-hidden mb-6">
          <img
            src={project.image}
            alt={`${project.code} showcase`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-sm font-mono-tech text-neutral-300 leading-relaxed mb-6">{project.summary}</p>

        <div className="grid sm:grid-cols-3 gap-4 border-y border-[#222222] py-5 mb-6 text-xs font-mono-tech">
          <div>
            <h3 className="text-neutral-500 mb-2 uppercase">OUTCOMES</h3>
            <ul className="space-y-1.5 text-white">
              {project.metrics.map((m) => (
                <li key={m}>+ {m}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-neutral-500 mb-2 uppercase">DELIVERABLES</h3>
            <ul className="space-y-1.5 text-neutral-300">
              {project.deliverables.map((d) => (
                <li key={d}>· {d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-neutral-500 mb-2 uppercase">TECH STACK</h3>
            <ul className="space-y-1.5 text-[#DFFF00]">
              {project.stack.map((s) => (
                <li key={s}>[{s}]</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="border border-[#333333] px-4 py-2.5 text-xs font-mono-tech text-neutral-300 hover:border-white hover:text-white transition-colors cursor-pointer"
          >
            CLOSE INSPECTOR
          </button>
          <button
            type="button"
            onClick={() => onStartSimilar(project.code)}
            className="inline-flex items-center gap-2 bg-[#DFFF00] text-[#0A0A0A] px-5 py-2.5 text-xs font-mono-tech font-bold uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
          >
            COMMISSION SIMILAR BUILD <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ContactModalProps {
  open: boolean;
  initialRefProject?: string;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({open, initialRefProject, onClose}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('WEB PENTESTING');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setError('');
      if (initialRefProject) {
        setBrief(`Reference build: ${initialRefProject}. `);
      }
    }
  }, [open, initialRefProject]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('ERR: VALID NAME AND EMAIL REQUIRED');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#111111] border border-[#2A2A2A] p-6 sm:p-8 chamfer-br"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#222222] pb-4 mb-6">
          <div>
            <p className="text-xs font-mono-tech text-[#DFFF00] mb-1">INITIATE // PROJECT_BRIEF</p>
            <h2 id="contact-modal-title" className="font-display text-2xl font-bold uppercase text-white">
              START A PROJECT
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project brief modal"
            className="p-2 border border-[#222222] text-neutral-400 hover:text-[#0A0A0A] hover:bg-[#DFFF00] hover:border-[#DFFF00] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="border border-[#DFFF00]/60 bg-[#0A0A0A] p-6 space-y-4 font-mono-tech">
            <div className="inline-flex items-center gap-2 text-[#DFFF00] text-sm font-bold">
              <Check className="w-4 h-4" /> TRANSMISSION RECEIVED
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Brief logged for <span className="text-white">{name}</span> ({email}) under <span className="text-[#DFFF00]">{scope}</span>. Our London / NY systems lead will respond within 24 hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-[#DFFF00] text-[#0A0A0A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
            >
              RETURN TO TERMINAL
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono-tech text-xs">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="brief-name" className="block text-neutral-400 mb-1.5 uppercase">
                  NAME / CALLSIGN
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ALEX VANCE"
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] px-3 py-2.5 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#DFFF00]"
                />
              </div>
              <div>
                <label htmlFor="brief-email" className="block text-neutral-400 mb-1.5 uppercase">
                  EMAIL ADDRESS
                </label>
                <input
                  id="brief-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ALEX@DOMAIN.IO"
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] px-3 py-2.5 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#DFFF00]"
                />
              </div>
            </div>

            <div>
              <span className="block text-neutral-400 mb-1.5 uppercase">SYSTEM DISCIPLINE</span>
              <div className="grid grid-cols-2 gap-2">
                {['WEB PENTESTING', 'SECURITY AUDIT', 'SOC / SIEM SETUP', 'CUSTOM WEB APP'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setScope(opt)}
                    className={`px-3 py-2 border text-left transition-colors cursor-pointer ${
                      scope === opt
                        ? 'border-[#DFFF00] bg-[#DFFF00]/10 text-[#DFFF00]'
                        : 'border-[#222222] bg-[#0A0A0A] text-neutral-400 hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="brief-notes" className="block text-neutral-400 mb-1.5 uppercase">
                OBJECTIVES & TIMELINE
              </label>
              <textarea
                id="brief-notes"
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Outline target architecture, constraints, and launch window..."
                className="w-full bg-[#0A0A0A] border border-[#2A2A2A] px-3 py-2.5 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#DFFF00] resize-none"
              />
            </div>

            {error && <p className="text-[#DFFF00] text-xs">{error}</p>}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="border border-[#2A2A2A] px-4 py-2.5 text-neutral-400 hover:text-white cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#DFFF00] text-[#0A0A0A] px-5 py-2.5 font-bold uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
              >
                TRANSMIT BRIEF <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
