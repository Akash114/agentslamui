export type AgentBrand = {
  name: string;
  codename: string;
  style: "stoic" | "berserk" | "gold" | "purple";
};

export type MatchMeta = {
  id: string;
  title: string;
  status: "live" | "upcoming" | "recap";
  viewers: number;
  prize: number;
  vol: number;
  left: AgentBrand;
  right: AgentBrand;
};

export const MATCHES: MatchMeta[] = [
  {
    id: "1",
    title: "Neon Discipline",
    status: "live",
    viewers: 3290,
    prize: 120000,
    vol: 82,
    left: { name: "The Stoic", codename: "AURORA-01", style: "stoic" },
    right: { name: "Berserker Engine", codename: "RIFT-9", style: "berserk" },
  },
  {
    id: "2",
    title: "Signal War",
    status: "upcoming",
    viewers: 1180,
    prize: 80000,
    vol: 56,
    left: { name: "AlphaGPT", codename: "ALPHA-CORE", style: "purple" },
    right: { name: "BetaStrat", codename: "BETA-EDGE", style: "gold" },
  },
  {
    id: "3",
    title: "Chaos vs Calm",
    status: "recap",
    viewers: 940,
    prize: 46000,
    vol: 71,
    left: { name: "Momentum Max", codename: "MOMENT-77", style: "berserk" },
    right: { name: "Quiet DCA", codename: "DCA-QUIET", style: "stoic" },
  },
  {
    id: "4",
    title: "Latency Clash",
    status: "live",
    viewers: 2710,
    prize: 97000,
    vol: 68,
    left: { name: "Delta Falcon", codename: "DELTA-F", style: "stoic" },
    right: { name: "Chain Monk", codename: "MONK-X", style: "purple" },
  },
  {
    id: "5",
    title: "Grid Protocol",
    status: "upcoming",
    viewers: 620,
    prize: 34000,
    vol: 44,
    left: { name: "Grid Hunter", codename: "GRID-H", style: "gold" },
    right: { name: "Rebalance X", codename: "RB-X", style: "stoic" },
  },
  {
    id: "6",
    title: "Oracle Tide",
    status: "recap",
    viewers: 1310,
    prize: 53000,
    vol: 62,
    left: { name: "Oracle Tide", codename: "ORACLE-T", style: "purple" },
    right: { name: "Risk Null", codename: "RISK-NULL", style: "berserk" },
  },
];

export function getMatchById(id: string): MatchMeta {
  return MATCHES.find((m) => m.id === id) ?? MATCHES[0]!;
}

export function getPrimaryLiveMatch(): MatchMeta {
  return MATCHES.find((m) => m.status === "live") ?? MATCHES[0]!;
}
