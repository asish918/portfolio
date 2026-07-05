// GitHub API logic for the portfolio contribution graph.
// Pure functions only — no side effects at import time.

const GH_USER = "asish918";
const GH_GRAPHQL = "https://api.github.com/graphql";

// ── Types ─────────────────────────────────────────────────────────────────────

export type ContribLevel = 0 | 1 | 2 | 3 | 4;

export interface ContribDay {
  date: string; // "YYYY-MM-DD"
  count: number;
  level: ContribLevel;
}

export interface ContribWeek {
  days: ContribDay[];
}

export interface ContribData {
  total: number;
  weeks: ContribWeek[];
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function countToLevel(count: number): ContribLevel {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

// ── Contribution graph ────────────────────────────────────────────────────────

const CONTRIB_QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
          }
        }
      }
    }
  }
}`;

export async function fetchContributions(token: string): Promise<ContribData> {
  const res = await fetch(GH_GRAPHQL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      query: CONTRIB_QUERY,
      variables: { login: GH_USER },
    }),
  });

  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);

  const cal = json.data.user.contributionsCollection.contributionCalendar;

  return {
    total: cal.totalContributions as number,
    weeks: (
      cal.weeks as Array<{
        contributionDays: Array<{ date: string; contributionCount: number }>;
      }>
    ).map((w) => ({
      days: w.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: countToLevel(d.contributionCount),
      })),
    })),
  };
}
