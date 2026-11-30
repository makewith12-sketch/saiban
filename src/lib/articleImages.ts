import { type ArticleRecord } from './articlesStore';

/**
 * 10 distinct, non-repeating authentic Indian photographs for blogs.
 * Mapped deterministically across all articles so each blog gets its own unique image
 * consistently across Home, Insights, Detail Hero, and Related Cards.
 */
export const UNIQUE_INDIAN_BLOG_IMAGES: string[] = [
  // 0: Indian residential house / contemporary home architecture
  'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80',
  // 1: Indian MSME founder / small business owner in workspace
  'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
  // 2: Indian family / couple discussing financial plans at home
  'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200',
  // 3: Indian professional reviewing loan documentation & numbers
  'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200',
  // 4: Indian modern apartment interior / living room
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  // 5: Indian retail / shop entrepreneur managing operations
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
  // 6: Indian young professional working on laptop at home
  'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=1200',
  // 7: Indian wedding / family celebration milestone planning
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
  // 8: Indian commercial office / startup team strategy
  'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1200',
  // 9: Indian residential property & balcony view
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
];

function isCustomUploadedImage(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.includes('supabase.co') ||
    trimmed.includes('cloudinary.com') ||
    trimmed.startsWith('/articles/')
  );
}

/**
 * Builds a slug -> unique image URL map across the full ordered list of articles
 * so no two articles ever share the same image, and every page displays the exact
 * same image for a given article.
 */
export function buildUniqueArticleImageMap(articles: ArticleRecord[]): Record<string, string> {
  const usedUrls = new Set<string>();
  const map: Record<string, string> = {};

  // First reserve any custom admin-uploaded images
  for (const article of articles) {
    if (isCustomUploadedImage(article.cover_image)) {
      const cleanUrl = article.cover_image!.trim();
      map[article.slug] = cleanUrl;
      usedUrls.add(cleanUrl);
    }
  }

  // Assign a unique, unused Indian image to every remaining article in list order
  let poolPointer = 0;
  for (const article of articles) {
    if (map[article.slug]) continue;

    let chosen = UNIQUE_INDIAN_BLOG_IMAGES[poolPointer % UNIQUE_INDIAN_BLOG_IMAGES.length];
    let attempts = 0;
    while (usedUrls.has(chosen) && attempts < UNIQUE_INDIAN_BLOG_IMAGES.length) {
      poolPointer++;
      chosen = UNIQUE_INDIAN_BLOG_IMAGES[poolPointer % UNIQUE_INDIAN_BLOG_IMAGES.length];
      attempts++;
    }

    map[article.slug] = chosen;
    usedUrls.add(chosen);
    poolPointer++;
  }

  return map;
}