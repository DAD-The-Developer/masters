const ESPN_BASE = "https://site.api.espn.com/apis/site/v2/sports/golf/pga";

export type ESPNAthlete = {
  id: string;
  fullName: string;
  displayName: string;
  rank?: number;
  flag?: { href: string };
  headshot?: { href: string };
};

export type ESPNScoreboardEvent = {
  id: string;
  name: string;
  shortName: string;
  date: string;
  competitions: {
    competitors: {
      id: string;
      athlete: { displayName: string };
      score: string;
      status: { position: { id: string; displayName: string } };
      linescores?: { value: number }[];
    }[];
    status: {
      type: { description: string; completed: boolean };
    };
  }[];
};

export async function fetchScoreboard(): Promise<ESPNScoreboardEvent | null> {
  try {
    const res = await fetch(`${ESPN_BASE}/scoreboard`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const events = data?.events;
    if (!events || events.length === 0) return null;
    // Return the first (current/most recent) event
    return events[0] as ESPNScoreboardEvent;
  } catch {
    return null;
  }
}

export async function fetchAthleteRanking(
  espnId: string
): Promise<number | null> {
  try {
    const res = await fetch(`${ESPN_BASE}/athletes/${espnId}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.athlete?.rank ?? data?.rank ?? null;
  } catch {
    return null;
  }
}

export async function fetchAthleteDetails(espnId: string): Promise<{
  headshot?: string;
  rank?: number;
  displayName?: string;
} | null> {
  try {
    const res = await fetch(`${ESPN_BASE}/athletes/${espnId}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const athlete = data?.athlete ?? data;
    return {
      headshot: athlete?.headshot?.href ?? null,
      rank: athlete?.rank ?? null,
      displayName: athlete?.displayName ?? null,
    };
  } catch {
    return null;
  }
}
