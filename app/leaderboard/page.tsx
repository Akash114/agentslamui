import { BentoCell, BentoGrid } from "@/components/agentslam/BentoGrid";
import { Leaderboard } from "@/components/agentslam/Leaderboard";

const strategyRank = [
  { name: "The Stoic", score: 984, delta: 12 },
  { name: "Berserker", score: 961, delta: -3 },
  { name: "Whale Whisperer", score: 940, delta: 8 },
  { name: "Oracle Net", score: 917, delta: 4 },
];

const analystRank = [
  { name: "alpha_eth", score: 812, delta: 17 },
  { name: "macro_monk", score: 790, delta: 2 },
  { name: "chart_fox", score: 777, delta: -5 },
  { name: "risk_engineer", score: 760, delta: 6 },
];

export default function LeaderboardPage() {
  return (
    <div className="bento-wrap" style={{ paddingTop: 20 }}>
      <BentoGrid cols="bento-12">
        <BentoCell className="s12 cell-dark">
          <div className="cell-title lg">Global Leaderboard</div>
          <p className="body-sm mt8">Ranked strategies and analysts with prefilled weekly deltas and score momentum.</p>
        </BentoCell>
      </BentoGrid>
      <BentoGrid cols="bento-12" className="mt10">
        <div className="s6">
          <Leaderboard title="Strategy Ranking" items={strategyRank} />
        </div>
        <div className="s6">
          <Leaderboard title="Analyst Ranking" items={analystRank} />
        </div>
      </BentoGrid>
      <BentoGrid cols="bento-12" className="mt10">
        <BentoCell className="s4">
          <div className="big-stat gold">S2-W4</div>
          <div className="body-xs">Current leaderboard cycle</div>
        </BentoCell>
        <BentoCell className="s4">
          <div className="big-stat stoic">+148</div>
          <div className="body-xs">Highest weekly climb</div>
        </BentoCell>
        <BentoCell className="s4">
          <div className="big-stat purple">3,912</div>
          <div className="body-xs">Active ranked participants</div>
        </BentoCell>
      </BentoGrid>
    </div>
  );
}
