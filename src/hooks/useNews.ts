import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { NewsItem } from '../types/news';

// Local-only preview of unpublished news: drop items into src/data/news-drafts.local.json
// (git-ignored). They are merged in `npm run dev` only and never reach a production build.
const draftModules = import.meta.env.DEV
  ? import.meta.glob<{ default: NewsItem[] }>('../data/news-drafts.local.json', { eager: true })
  : {};

function withLocalDrafts(items: NewsItem[]): NewsItem[] {
  const drafts = Object.values(draftModules).flatMap((m) => m.default);
  if (drafts.length === 0) return items;
  return [...drafts, ...items].sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function useNews(limit = 6) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchNews() {
      try {
        const { data, error: fetchError } = await supabase
          .from('news')
          .select('*')
          .eq('is_published', true)
          .order('published_at', { ascending: false })
          .limit(limit);

        if (fetchError) throw fetchError;
        setNews(withLocalDrafts(data || []).slice(0, limit));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load news');
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, [limit]);

  return { news, loading, error };
}
