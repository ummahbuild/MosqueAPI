import blogsData from '../data/blogs.json';

export function getAllBlogs() {
  return blogsData;
}

export function getBlogBySlug(slug) {
  return blogsData.find((b) => b.slug === slug) ?? null;
}

export function getRelatedBlogs(slugs, currentSlug) {
  if (!slugs || !Array.isArray(slugs) || slugs.length === 0) return [];
  return slugs
    .filter((s) => s !== currentSlug)
    .map((slug) => blogsData.find((b) => b.slug === slug))
    .filter(Boolean);
}

export function getAllSlugs() {
  return blogsData.map((b) => b.slug);
}
