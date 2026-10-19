export const designs = ["premium", "inmersiva", "minimalista"] as const;
export type Design = typeof designs[number];
export const designNames: Record<Design, string> = { premium: "Cinematográfica Premium", inmersiva: "Moderna e Inmersiva", minimalista: "Minimalista y Refinada" };
export function isDesign(value: string): value is Design { return designs.includes(value as Design); }
