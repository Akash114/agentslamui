import { BentoCell, BentoGrid } from "@/components/agentslam/BentoGrid";
import { ProgressBar } from "@/components/agentslam/ProgressBars";
import { StatRow } from "@/components/agentslam/StatRow";

export default function CreatorDashboardPage() {
  return (
    <div className="bento-wrap" style={{ paddingTop: 20 }}>
      <BentoGrid cols="bento-12">
        <BentoCell className="s8 cell-dark">
          <div className="cell-title lg">Creator Dashboard</div>
          <p className="body-sm mt8">Upload, simulate, and monitor strategy earnings with persistent prefilled data cards and telemetry.</p>
        </BentoCell>
        <BentoCell className="s4">
          <div className="section-hed">Creator Tier</div>
          <div className="big-stat gold mt8">ORACLE</div>
          <div className="body-xs">Top 4% by reliability score</div>
        </BentoCell>
      </BentoGrid>

      <BentoGrid cols="bento-12" className="mt10">
        <BentoCell className="s3"><div className="big-stat stoic">$8,420</div><div className="big-stat-label">Monthly Sim Revenue</div></BentoCell>
        <BentoCell className="s3"><div className="big-stat gold">74%</div><div className="big-stat-label">Model Adoption</div></BentoCell>
        <BentoCell className="s3"><div className="big-stat purple">12</div><div className="big-stat-label">Active Matches</div></BentoCell>
        <BentoCell className="s3"><div className="big-stat berserk">92</div><div className="big-stat-label">Trust Index</div></BentoCell>
      </BentoGrid>

      <BentoGrid cols="bento-12" className="mt10">
        <BentoCell className="s6">
          <div className="section-hed">Strategy Health</div>
          <div className="body-xs" style={{ marginTop: 10, marginBottom: 4 }}>Execution Stability</div>
          <ProgressBar value={81} color="stoic" />
          <div className="body-xs" style={{ marginTop: 10, marginBottom: 4 }}>Market Adaptability</div>
          <ProgressBar value={68} color="gold" />
          <div className="body-xs" style={{ marginTop: 10, marginBottom: 4 }}>Risk Discipline</div>
          <ProgressBar value={76} color="purple" />
        </BentoCell>

        <BentoCell className="s6">
          <div className="section-hed">Latest Events</div>
          <div className="mt10 flex-col gap8">
            <StatRow label="The Stoic payout settled" value="+$412" />
            <StatRow label="Berserker stress test" value="Queued" />
            <StatRow label="Backtest run" value="38 scenarios" />
            <StatRow label="Risk threshold alerts" value="2 low-priority" />
            <StatRow label="Publisher score refresh" value="in 4m" />
          </div>
        </BentoCell>
      </BentoGrid>
    </div>
  );
}
