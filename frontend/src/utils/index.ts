export const formatPrice = (price: number, lang = 'uz'): string => {
  return new Intl.NumberFormat('uz-UZ').format(Math.round(price));
};

export const getImageUrl = (url: string): string => {
  if (!url) return 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400';
  if (url.startsWith('http')) return url;
  return url; // relative /uploads/...
};

export const timeUntil = (dateStr: string) => {
  const diff = new Date(dateStr).getTime() - Date.now();
  if (diff <= 0) return null;
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { h, m, s, totalMs: diff };
};

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');

export const truncate = (str: string, n: number): string =>
  str.length > n ? str.slice(0, n - 3) + '...' : str;

export const clsx = (...classes: (string | undefined | false | null)[]): string =>
  classes.filter(Boolean).join(' ');
