// Learning outcomes for the module. Codes are used as tags in every log entry.
export const outcomes = [
  { code: 'OLR01-I-1', group: 'Concept', text: 'Devises and substantiates a distinctive concept based on data and problem analysis from a briefing' },
  { code: 'OLR02-I-1', group: 'Method', text: 'Applies an appropriate work or research methodology in the different phases of a project to move from creative concept to a working end result' },
  { code: 'OLR03-I-1', group: 'Craft', text: 'Explores various technologies to achieve a functional and visual result' },
  { code: 'OLR03-I-2', group: 'Craft', text: 'Explores and iterates to develop a unique visual language' },
  { code: 'OLR03-I-3', group: 'Craft', text: 'Reaches an implementable design through a creative and iterative process' },
  { code: 'OLR04-I-1', group: 'Technology', text: 'Experiments with new technologies and applications for digital interaction' },
  { code: 'OLR05-I-1', group: 'Research', text: 'Adopts an investigative attitude during an iterative process' },
  { code: 'OLR05-I-2', group: 'Research', text: 'Purposefully uses techniques and methods to create a user experience tailored to the user' },
  { code: 'OLR06-I-1', group: 'Communication', text: 'Applies various techniques to communicate a project, or part of it, both internally and externally' },
  { code: 'OLR07-I-1', group: 'Growth', text: 'Keeps up to speed with the international field (society, trends, technology) and incorporates it into a personal development plan' },
  { code: 'OLR07-I-2', group: 'Growth', text: 'Questions existing methods / workflows / knowledge and explores alternatives' },
  { code: 'OLR10-I-1', group: 'Reflection', text: 'Has a critical and investigative attitude towards own creations' },
] as const;

export type OutcomeCode = (typeof outcomes)[number]['code'];
export const outcomeCodes = outcomes.map((o) => o.code) as [OutcomeCode, ...OutcomeCode[]];
export const slugOf = (code: string) => code.toLowerCase();
