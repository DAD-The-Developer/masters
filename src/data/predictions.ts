export type PlayerStats = {
  mastersAppearances: number;
  mastersBestFinish: string;
  mastersWins: number;
  majorWins: number;
  pgaTourWins: number;
  drivingDistance: number;
  drivingAccuracy: number;
  greensInRegulation: number;
  sgTotal: number;
  sgPutting: number;
  scoringAverage: number;
  top10sLast12Months: number;
  recentForm: string;
};

export type Player = {
  rank: number;
  name: string;
  country: string;
  countryFlag: string;
  worldRanking: number;
  odds: string;
  espnId: string;
  stats: PlayerStats;
  reasoning: string;
};

export const predictions: Player[] = [
  {
    rank: 1,
    name: "Scottie Scheffler",
    country: "USA",
    countryFlag: "🇺🇸",
    worldRanking: 1,
    odds: "+350",
    espnId: "9478",
    stats: {
      mastersAppearances: 5,
      mastersBestFinish: "Won (2022, 2024)",
      mastersWins: 2,
      majorWins: 2,
      pgaTourWins: 14,
      drivingDistance: 304,
      drivingAccuracy: 60.2,
      greensInRegulation: 72.1,
      sgTotal: 2.98,
      sgPutting: 0.42,
      scoringAverage: 68.6,
      top10sLast12Months: 14,
      recentForm: "Won Arnold Palmer Invitational, Won THE PLAYERS Championship, T4 at Houston Open",
    },
    reasoning:
      "There is no one playing better golf on the planet right now. Scheffler's Strokes Gained: Total is otherworldly — nearly +3.0, a full stroke ahead of #2 in the world. He's won the green jacket twice in three years, and his iron play at Augusta is surgical. His only question mark used to be putting, but he's completely fixed that leak. He's the clear favorite and it's not particularly close. The combination of elite tee-to-green play and Augusta course knowledge makes him nearly unbeatable when he's on.",
  },
  {
    rank: 2,
    name: "Rory McIlroy",
    country: "Northern Ireland",
    countryFlag: "🇬🇧",
    worldRanking: 3,
    odds: "+900",
    espnId: "3470",
    stats: {
      mastersAppearances: 16,
      mastersBestFinish: "T2 (2022)",
      mastersWins: 0,
      majorWins: 4,
      pgaTourWins: 25,
      drivingDistance: 312,
      drivingAccuracy: 57.8,
      greensInRegulation: 70.5,
      sgTotal: 2.15,
      sgPutting: 0.28,
      scoringAverage: 69.1,
      top10sLast12Months: 10,
      recentForm: "Won Dubai Desert Classic, T3 at Genesis Invitational, T6 at THE PLAYERS",
    },
    reasoning:
      "The career Grand Slam narrative is the most compelling storyline in golf. McIlroy has finished in the top 10 at Augusta in 5 of his last 7 starts, and his ball-striking is as elite as ever. His driving distance gives him a massive advantage on Augusta's reachable par 5s — he can get to all four in two with mid-irons. The putting has been the demon at Augusta, particularly that Sunday chip in 2022 and the near-misses since, but his recent form shows a player locked in and hungry. If the putter cooperates for four rounds, he wins this.",
  },
  {
    rank: 3,
    name: "Xander Schauffele",
    country: "USA",
    countryFlag: "🇺🇸",
    worldRanking: 2,
    odds: "+800",
    espnId: "9997",
    stats: {
      mastersAppearances: 7,
      mastersBestFinish: "T2 (2023)",
      mastersWins: 0,
      majorWins: 2,
      pgaTourWins: 10,
      drivingDistance: 302,
      drivingAccuracy: 62.5,
      greensInRegulation: 71.8,
      sgTotal: 2.35,
      sgPutting: 0.55,
      scoringAverage: 69.0,
      top10sLast12Months: 11,
      recentForm: "Won PGA Championship (2024), Won The Open Championship (2024), T5 at Arnold Palmer Invitational",
    },
    reasoning:
      "Schauffele broke through in a massive way in 2024, winning both the PGA and The Open to silence any doubts about his ability to close out majors. His Augusta record is outstanding — T2 in 2023, T3 in 2021, and he's finished top 20 in six of seven appearances. His iron play is elite (top 5 on tour in SG: Approach), and crucially, his putting has been a weapon this season. He's the most complete golfer in the field behind Scheffler, and Augusta's second-shot course design rewards exactly his skillset.",
  },
  {
    rank: 4,
    name: "Ludvig Åberg",
    country: "Sweden",
    countryFlag: "🇸🇪",
    worldRanking: 5,
    odds: "+1200",
    espnId: "11631",
    stats: {
      mastersAppearances: 1,
      mastersBestFinish: "T2 (2024)",
      mastersWins: 0,
      majorWins: 0,
      pgaTourWins: 2,
      drivingDistance: 316,
      drivingAccuracy: 58.3,
      greensInRegulation: 72.4,
      sgTotal: 2.10,
      sgPutting: 0.18,
      scoringAverage: 69.2,
      top10sLast12Months: 8,
      recentForm: "Won RSM Classic, T8 at THE PLAYERS, T6 at Arnold Palmer Invitational",
    },
    reasoning:
      "Åberg showed zero fear in his Masters debut, contending all four days and finishing T2 behind Scheffler. At 25, he has the game that's perfectly suited for Augusta — elite driving distance (316 yards average) to overpower the par 5s, precise iron play, and a fearless mentality that doesn't wilt on the back nine Sunday. His GIR% is among the best on tour. The only concern is limited Augusta experience, but that clearly didn't bother him last year. He's a future Masters champion — the question is whether it happens this year.",
  },
  {
    rank: 5,
    name: "Collin Morikawa",
    country: "USA",
    countryFlag: "🇺🇸",
    worldRanking: 4,
    odds: "+1400",
    espnId: "11096",
    stats: {
      mastersAppearances: 4,
      mastersBestFinish: "T3 (2024)",
      mastersWins: 0,
      majorWins: 2,
      pgaTourWins: 7,
      drivingDistance: 296,
      drivingAccuracy: 64.8,
      greensInRegulation: 73.2,
      sgTotal: 1.95,
      sgPutting: 0.15,
      scoringAverage: 69.3,
      top10sLast12Months: 9,
      recentForm: "Won Zozo Championship, T3 at Genesis Invitational, T5 at WGC-Match Play",
    },
    reasoning:
      "Morikawa is the best iron player in golf — his GIR% leads the PGA Tour and that's exactly what Augusta demands. He's a two-time major winner (Open Championship, PGA) with ice in his veins under pressure. After a T3 at the 2024 Masters, he knows he belongs in contention here. The knock has always been his putting on slow surfaces, but he's made significant strides with the flat stick in 2025. When you hit 73% of greens in regulation at Augusta, you're going to have a lot of birdie looks — and his putting improvement means he's converting more of them.",
  },
  {
    rank: 6,
    name: "Jon Rahm",
    country: "Spain",
    countryFlag: "🇪🇸",
    worldRanking: 8,
    odds: "+1600",
    espnId: "9780",
    stats: {
      mastersAppearances: 7,
      mastersBestFinish: "Won (2023)",
      mastersWins: 1,
      majorWins: 2,
      pgaTourWins: 11,
      drivingDistance: 308,
      drivingAccuracy: 59.1,
      greensInRegulation: 70.8,
      sgTotal: 1.85,
      sgPutting: 0.32,
      scoringAverage: 69.5,
      top10sLast12Months: 6,
      recentForm: "Won LIV Jeddah, T2 at LIV Hong Kong, playing limited schedule",
    },
    reasoning:
      "Rahm dominated Augusta in 2023, leading wire-to-wire and winning by four shots — you don't forget how to play a course like that. His ball-striking and course management at Augusta are exceptional, and his SG: Approach is historically elite. The wildcard is his form — playing a limited LIV schedule means fewer measured starts against PGA competition, and the competitive sharpness question is real. But Rahm at Augusta is a different animal. His power, touch around the greens, and green-reading ability on those devilish slopes make him dangerous every single year he tees it up here.",
  },
  {
    rank: 7,
    name: "Bryson DeChambeau",
    country: "USA",
    countryFlag: "🇺🇸",
    worldRanking: 9,
    odds: "+1800",
    espnId: "9261",
    stats: {
      mastersAppearances: 7,
      mastersBestFinish: "T2 (2023)",
      mastersWins: 0,
      majorWins: 2,
      pgaTourWins: 9,
      drivingDistance: 325,
      drivingAccuracy: 53.2,
      greensInRegulation: 68.5,
      sgTotal: 1.72,
      sgPutting: 0.38,
      scoringAverage: 69.6,
      top10sLast12Months: 7,
      recentForm: "Won US Open (2024), Won LIV Houston, T3 at LIV Adelaide",
    },
    reasoning:
      "DeChambeau is a completely different player than the one who struggled at Augusta years ago. His 2024 US Open win at Pinehurst showed his short game has evolved dramatically, and his 325-yard driving average means he's hitting wedges into par 5s that others reach with mid-irons. He finished T2 at the 2023 Masters and has figured out that Augusta rewards smart aggression, not just length. The YouTube era has also sharpened his mental game — he's more relaxed and confident than ever. If he can keep it in play off the tee on Augusta's tight corridors, his wedge game and improved putting make him a serious threat.",
  },
  {
    rank: 8,
    name: "Tommy Fleetwood",
    country: "England",
    countryFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    worldRanking: 10,
    odds: "+2500",
    espnId: "5765",
    stats: {
      mastersAppearances: 7,
      mastersBestFinish: "T7 (2023)",
      mastersWins: 0,
      majorWins: 0,
      pgaTourWins: 2,
      drivingDistance: 298,
      drivingAccuracy: 63.5,
      greensInRegulation: 69.8,
      sgTotal: 1.55,
      sgPutting: 0.45,
      scoringAverage: 69.7,
      top10sLast12Months: 8,
      recentForm: "Won Nedbank Golf Challenge, T4 at Dubai Desert Classic, T8 at THE PLAYERS",
    },
    reasoning:
      "Fleetwood has quietly become one of the most consistent performers in major championships, with top-20 finishes in 8 of his last 12 major starts. His course management at Augusta is elite — he doesn't try to overpower the course, instead relying on precision and creativity. His putting has been a revelation in 2025, ranking in the top 15 on tour in SG: Putting. At 34, he's in the peak of his career and playing with the confidence of someone who knows a major breakthrough is coming. Augusta's premium on approach play and scrambling suits his game perfectly.",
  },
  {
    rank: 9,
    name: "Hideki Matsuyama",
    country: "Japan",
    countryFlag: "🇯🇵",
    worldRanking: 7,
    odds: "+2000",
    espnId: "5860",
    stats: {
      mastersAppearances: 12,
      mastersBestFinish: "Won (2021)",
      mastersWins: 1,
      majorWins: 1,
      pgaTourWins: 10,
      drivingDistance: 301,
      drivingAccuracy: 58.7,
      greensInRegulation: 71.2,
      sgTotal: 1.90,
      sgPutting: -0.05,
      scoringAverage: 69.4,
      top10sLast12Months: 7,
      recentForm: "Won The Sentry, T5 at Genesis Invitational, T12 at THE PLAYERS",
    },
    reasoning:
      "Matsuyama knows Augusta National as well as almost anyone in the field — 12 appearances, a win in 2021, and a record that includes five top-10 finishes. His iron play is among the best in the world (consistently top 10 in SG: Approach), and at Augusta, that's the skill that matters most. The concern has always been his putting, but he's learned to manage Augusta's greens through sheer experience and repetition. His win at The Sentry to open 2025 showed he's still capable of running away from world-class fields. He's a quiet threat that the betting market often undervalues.",
  },
  {
    rank: 10,
    name: "Brooks Koepka",
    country: "USA",
    countryFlag: "🇺🇸",
    worldRanking: 15,
    odds: "+3000",
    espnId: "6798",
    stats: {
      mastersAppearances: 8,
      mastersBestFinish: "T2 (2023)",
      mastersWins: 0,
      majorWins: 5,
      pgaTourWins: 10,
      drivingDistance: 310,
      drivingAccuracy: 56.4,
      greensInRegulation: 68.2,
      sgTotal: 1.35,
      sgPutting: 0.22,
      scoringAverage: 70.0,
      top10sLast12Months: 5,
      recentForm: "Won LIV Singapore, T4 at LIV Jeddah, solid LIV season form",
    },
    reasoning:
      "Koepka is the ultimate big-game hunter — five major championships and he consistently elevates his game when the stage is biggest. His T2 finish at the 2023 Masters proved he can contend at Augusta, and his power game (310-yard driving average) gives him advantages on the par 5s. The concern is consistency from the LIV schedule, where he faces less depth week-to-week. But Koepka has always been a peaks-and-valleys player — he saves his best for the four weeks that matter most. At +3000, he's a value pick with legitimate winning upside if he brings his A-game.",
  },
];
