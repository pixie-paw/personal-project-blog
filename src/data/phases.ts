// Project phases, in order. Every log entry belongs to exactly one phase.
export const phases = [
  { id: 'research', n: '01', label: 'Research', text: 'Briefing, problem and data analysis, field and user research.' },
  { id: 'concept', n: '02', label: 'Concept', text: 'Concept directions, choosing and substantiating one, planning.' },
  { id: 'iteration', n: '03', label: 'Iteration', text: 'Visual language, prototypes and technical experiments.' },
  { id: 'testing', n: '04', label: 'Testing', text: 'User tests, feedback and what changed because of it.' },
  { id: 'communication', n: '05', label: 'Communication', text: 'Presenting, documenting and reflecting on the result.' },
] as const;

export type PhaseId = (typeof phases)[number]['id'];
export const phaseIds = phases.map((p) => p.id) as [PhaseId, ...PhaseId[]];

// Kind of entry, independent of phase.
export const kinds = ['research', 'experiment', 'iteration', 'user test', 'feedback', 'inspiration', 'presentation', 'reflection'] as const;

// Change this to the phase you are currently in; it is highlighted on the home page.
export const currentPhase: PhaseId = 'research';
