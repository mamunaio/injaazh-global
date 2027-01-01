export const industries = [
  { slug: "moving-companies", label: "Moving Companies" },
  { slug: "healthcare", label: "Healthcare" },
  { slug: "painting-contractors", label: "Painting Contractors" },
  { slug: "real-estate", label: "Real Estate" },
];

/** @param {unknown} slug */
export function findIndustry(slug) {
  return industries.find(item => item.slug === slug);
}
