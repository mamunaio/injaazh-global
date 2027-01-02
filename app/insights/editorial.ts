import { designGuides } from "./designGuides";
import { businessGuides } from "./businessGuides";
import { movingGuides } from "./movingGuides";
import { getAllInsights, type AuthorEntity, type InsightArticle, type InsightCardDTO } from "@/lib/insightsData";

// These changes belong to the Insights archive and detail views only.
export const archiveTitle = "Website Design, SEO & Marketing Guides | Injaazh";
export const archiveDescription = "Explore practical website design, local SEO, and digital marketing guides for small and midsize businesses. Learn how to attract customers and generate more leads.";

const organization: AuthorEntity = {
  name: "Injaazh",
  role: "Web Development & Digital Strategy",
  type: "Organization",
  id: "https://injaazh.com/#organization",
  profileUrl: "https://injaazh.com/agency",
  avatarUrl: "/fav.png",
};

const images: Record<string, [string, string, number, number]> = {
  "moving-company-website-guide": ["AKA Moving homepage with a quote form and moving services", "AKA Moving brings its estimate form and moving services together on the homepage.", 1600, 1200],
  "local-seo-for-moving-companies": ["Montreal Moving homepage with a moving crew illustration", "Montreal Moving introduces its local moving service and invites visitors to request a quote.", 2547, 1275],
  "moving-quote-form-best-practices": ["Deliver My Motor website screens showing vehicle transport options", "Deliver My Motor illustrates how a vehicle transport company presents its services online.", 1600, 1200],
  "future-of-headless-architecture": ["ThemesJet homepage and website template previews", "ThemesJet, our website template marketplace, shows how a catalog can bring different designs together.", 1600, 1200],
  "neuro-design-psychology": ["Dark dashboard mockup with a line chart and a donut chart", "A dashboard concept uses color and grouping to separate trends from individual figures.", 1024, 1024],
  "scaling-beyond-10m-users": ["NovaCore esports concept with team and match screens", "The NovaCore esports design demo illustrates how fans might browse matches during a tournament.", 1600, 1200],
  "ai-driven-personalization": ["Online store concept featuring headphones and related products", "A storefront design concept illustrates one possible placement for a featured product.", 1024, 1024],
  "the-seo-renaissance": ["The Ultrasound Source equipment catalog and product pages", "The Ultrasound Source organizes medical equipment into a catalog and individual product pages.", 1000, 700],
  "performance-as-a-feature": ["Salam Medical website layouts with medical services and staff imagery", "Salam Medical combines service information and photography on a healthcare website.", 1600, 1200],
  "from-clicks-to-clients": ["SPS Foods homepage with a featured item and product categories", "SPS Foods gives visitors two ways to browse, through a featured item or by product category.", 1526, 1247],
};

// Git 7ba65ce documents these editions, not their original publication dates.
const novemberEditions = new Set([
  "future-of-headless-architecture", "neuro-design-psychology", "scaling-beyond-10m-users",
  "ai-driven-personalization", "the-seo-renaissance", "performance-as-a-feature", "from-clicks-to-clients",
]);

export type EditorialArticle = Omit<InsightArticle, "publishedAt" | "modifiedAt"> & {
  publishedAt?: string;
  modifiedAt?: string;
};

function prepare(article: InsightArticle): EditorialArticle {
  const copy = [article.overview, ...article.sections.flatMap(s => [s.heading, s.content]), ...article.keyTakeaways]
    .join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const words = copy.match(/[\p{L}\p{N}]+(?:['’‐-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  const image = images[article.slug];
  const archived = novemberEditions.has(article.slug);
  return {
    ...article,
    // Only the ten existing guides have unconfirmed bylines.
    author: archived || ["moving-company-website-guide", "local-seo-for-moving-companies", "moving-quote-form-best-practices"].includes(article.slug)
      ? organization : article.author,
    ...(archived && { publishedAt: undefined, modifiedAt: undefined, formattedDate: "Nov 2026 edition" }),
    readTime: Math.max(1, Math.ceil(words / 200)) + " MIN READ",
    heroImage: image ? { ...article.heroImage, alt: image[0], caption: image[1] } : article.heroImage,
    socialImage: image ? { ...article.socialImage, alt: image[0], width: image[2], height: image[3] } : article.socialImage,
  };
}

const articles = getAllInsights().map(article => {
  const design = designGuides[article.slug];
  const guide = design ?? businessGuides[article.slug];
  if (guide) {
    return {
      ...prepare({ ...article, ...guide }),
      modifiedAt: design ? "2027-01-03T02:31:00+06:00" : "2027-01-03T02:17:00+06:00",
      formattedDate: "Updated Jan 3, 2027",
    };
  }
  const copy = movingGuides[article.slug];
  return prepare(copy ? { ...article, ...copy, modifiedAt: "2027-01-02T19:48:00Z" } : article);
});
export const getEditorialArticle = (slug: string) => articles.find(a => a.slug === slug);
export function getEditorialCards(): InsightCardDTO[] {
  return articles.map(a => ({
    slug: a.slug, title: a.title, category: a.category, excerpt: a.cardExcerpt,
    image: a.heroImage.url, date: a.formattedDate, readTime: a.readTime,
  }));
}
