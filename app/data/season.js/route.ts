import { getSeason, asScript } from '@/lib/season/get';

/* the season file the pages load (<script src="data/season.js">), rebuilt from both leagues at most every 10 minutes */
export const dynamic = 'force-static';
export const revalidate = 600;

export async function GET() {
  const data = await getSeason();
  return new Response(asScript(data), {
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
