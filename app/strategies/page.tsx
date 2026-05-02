import { BentoCell, BentoGrid } from "@/components/agentslam/BentoGrid";
import { ProgressBar } from "@/components/agentslam/ProgressBars";
import { Tag } from "@/components/agentslam/Tags";

const strategies = [
  { name: "The Stoic", apy: 18, confidence: 72, risk: "Low", style: "Trend + DCA", users: 1420 },
  { name: "Berserker Engine", apy: 26, confidence: 61, risk: "High", style: "Momentum Scalping", users: 980 },
  { name: "Whale Whisperer", apy: 22, confidence: 67, risk: "Medium", style: "Orderflow Tracking", users: 1160 },
  { name: "Oracle Net", apy: 19, confidence: 74, risk: "Low", style: "Signal Ensemble", users: 840 },
  { name: "Volatility Reaper", apy: 31, confidence: 54, risk: "High", style: "Mean Reversion", users: 520 },
  { name: "Gas Sentinel", apy: 15, confidence: 78, risk: "Low", style: "Execution Optimizer", users: 610 },
];

export default function StrategiesPage() {
  return (
    <div className="bento-wrap" style={{ paddingTop: 20 }}>
      <BentoGrid cols="bento-12">
        <BentoCell className="s9 cell-dark">
          <div className="cell-title lg">Strategy Marketplace</div>
          <p className="body-sm mt8">Prefilled strategy cards with adoption, confidence, and risk profile so pages never feel empty.</p>
        </BentoCell>
        <BentoCell className="s3">
          <div className="section-hed">Hot Pick</div>
          <div className="big-stat berserk mt8">Berserker</div>
          <div className="body-xs">+26% projected APY</div>
        </BentoCell>
      </BentoGrid>

      <BentoGrid cols="bento-12" className="mt10">
        {strategies.map((s) => (
          <BentoCell key={s.name} className="s4">
            <div className="section-row">
              <div className="cell-title">{s.name}</div>
              <Tag variant={s.risk === "Low" ? "stoic" : s.risk === "Medium" ? "gold" : "berserk"}>{s.risk}</Tag>
            </div>
            <div className="body-xs">Projected APY: {s.apy}%</div>
            <div className="body-xs">Style: {s.style}</div>
            <div className="body-xs">Active followers: {s.users}</div>
            <div className="body-xs" style={{ marginTop: 12, marginBottom: 4 }}>
              Confidence
            </div>
            <ProgressBar value={s.confidence} color={s.risk === "High" ? "berserk" : "stoic"} />
            <button className="nbtn fill" style={{ marginTop: 14 }}>
              Run Simulation
            </button>
          </BentoCell>
        ))}
      </BentoGrid>
    </div>
  );
}
