// Numbers for the GitHub profile, limited to what any visitor can see.
// Contributions come from the public calendar page rather than the API, whose answer
// depends on who is asking. If anything looks wrong this throws, and the old drawing stays.
import { execFileSync } from "node:child_process";

const iso = (t) => new Date(t).toISOString().slice(0, 10);

async function calendar(user, query = "") {
  const res = await fetch(`https://github.com/users/${user}/contributions${query}`);
  if (!res.ok) throw new Error(`GitHub calendar: ${res.status}`);
  const html = await res.text();
  const total = /<h2[^>]*>\s*([\d,]+)\s+contributions?/.exec(html);
  const tips = new Map([...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)/g)].map((m) => [m[1], m[2]]));
  const days = [...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)].map(([, date, id]) => {
    if (!tips.has(id)) throw new Error("GitHub calendar: the page has changed");
    return [date, Number(/^([\d,]+) contribution/.exec(tips.get(id))?.[1].replace(",", "") ?? 0)];
  });
  const sum = days.reduce((a, [, n]) => a + n, 0);
  if (!total || !days.length || sum !== Number(total[1].replaceAll(",", ""))) throw new Error(`GitHub calendar: the days add up to ${sum}, the page says ${total?.[1]}`);
  return new Map(days.sort(([a], [b]) => a.localeCompare(b)));
}

/** Runs of days with at least one contribution. Today doesn't break a run until it's over. */
export function streaks(days, today) {
  let longest = 0;
  let run = 0;
  let current = 0;
  for (const [date, n] of days) {
    if (date > today) break;
    if (n) run++;
    else if (date !== today) run = 0;
    longest = Math.max(longest, run);
    current = run;
  }
  return { longest, current };
}

export async function github(user) {
  const token = process.env.GITHUB_TOKEN || execFileSync("gh", ["auth", "token"]).toString().trim();
  const api = async (path, body) => {
    const res = await fetch(`https://api.github.com/${path}`, { method: body ? "POST" : "GET", headers: { authorization: `Bearer ${token}` }, body: body && JSON.stringify(body) });
    const json = await res.json();
    if (!res.ok || json.errors) throw new Error(`GitHub API: ${JSON.stringify(json.errors ?? json)}`);
    return json;
  };
  const query = `query($user:String!){user(login:$user){createdAt repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){nodes{name stargazerCount primaryLanguage{name color} languages(first:10,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}`;
  const now = Date.now();
  const [{ data }, prs, year] = await Promise.all([
    api("graphql", { query, variables: { user } }),
    api(`search/issues?per_page=1&q=${encodeURIComponent(`author:${user} type:pr is:public`)}`),
    calendar(user),
  ]);
  const first = Number(data.user.createdAt.slice(0, 4));
  const years = await Promise.all(Array.from({ length: new Date(now).getUTCFullYear() - first + 1 }, (_, i) => calendar(user, `?from=${first + i}-01-01&to=${first + i}-12-31`)));
  const all = new Map(years.flatMap((y) => [...y]));

  // Sundays start a week, as on GitHub.
  const weeks = [];
  for (const [date, n] of year) {
    if (!weeks.length || new Date(date).getUTCDay() === 0) weeks.push([]);
    weeks.at(-1).push(n);
  }

  // Size and number of repos count equally, so one huge notebook doesn't win.
  const repos = data.user.repositories.nodes;
  const langs = new Map();
  for (const r of repos) for (const { size, node } of r.languages.edges) {
    const l = langs.get(node.name) ?? { size: 0, count: 0 };
    langs.set(node.name, { size: l.size + size, count: l.count + 1 });
  }
  const weighed = [...langs].map(([name, l]) => [name, Math.sqrt(l.size * l.count)]).sort((a, b) => b[1] - a[1]);
  const whole = weighed.reduce((a, [, w]) => a + w, 0);

  const sum = (m) => [...m.values()].reduce((a, n) => a + n, 0);
  return {
    weeks,
    year: sum(year),
    ever: sum(all),
    since: first,
    ...streaks(all, iso(now + 5.5 * 3600000)),
    stars: repos.reduce((a, r) => a + r.stargazerCount, 0),
    prs: prs.total_count,
    repos: new Map(repos.map((r) => [r.name, r])),
    languages: weighed.slice(0, 6).map(([name, w]) => ({ name, share: w / whole })),
  };
}
