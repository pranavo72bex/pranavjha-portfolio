export type Repo = { name: string; url: string; desc: string; lang: string | null; stars: number };
// Fetched at build time; unauthenticated API is rate-limited, so failure just hides the section.
export async function getRepos(): Promise<Repo[]> {
  try {
    const r = await (await fetch('https://api.github.com/users/pranavo72bex/repos?per_page=100', { headers: process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {} })).json();
    return r.filter((x: any) => !x.fork && x.stargazers_count > 10 && x.description && x.name !== 'pranavo72bex')
      .sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)
      .map((x: any) => ({ name: x.name, url: x.html_url, desc: x.description, lang: x.language, stars: x.stargazers_count }));
  } catch { return []; }
}
