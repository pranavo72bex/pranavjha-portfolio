export type Post = { title: string; link: string; date: Date; tags: string[]; image?: string };
// Fetched at build time; if Medium is unreachable the site still builds without articles.
export async function getPosts(): Promise<Post[]> {
  try {
    const xml = await (await fetch('https://medium.com/feed/@pranav072bex', { headers: { 'user-agent': 'Mozilla/5.0' } })).text();
    const un = (s: string) => s.replace(/<!\[CDATA\[|\]\]>/g, '').trim();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].filter(([, i]) => /<link>(<!\[CDATA\[)?https:\/\/[^<?]+-[0-9a-f]{8,}[?<\]]/.test(i)).map(([, i]) => ({
      title: un(i.match(/<title>([\s\S]*?)<\/title>/)![1]),
      link: un(i.match(/<link>([\s\S]*?)<\/link>/)![1]),
      date: new Date(i.match(/<pubDate>([\s\S]*?)<\/pubDate>/)![1]),
      image: i.match(/src="(https:\/\/cdn-images-1\.medium\.com\/[^"]+)"/)?.[1],
      tags: [...i.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(m => un(m[1])).slice(0, 4),
    }));
  } catch { return []; }
}
