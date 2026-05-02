import Link from "next/link";
import { BentoCell, BentoGrid } from "@/components/agentslam/BentoGrid";
import { Tag } from "@/components/agentslam/Tags";
import { formatInt } from "@/lib/format";
import { MATCHES } from "@/lib/matches";

export default function MatchesPage() {
  return (
    <div className="bento-wrap" style={{ paddingTop: 20 }}>
      <BentoGrid cols="bento-12">
        <BentoCell className="s8 cell-dark">
          <div className="cell-title lg">Matches Command Center</div>
          <p className="body-sm mt8">
            Live simulations are running continuously. Jump into detail, arena, or recap with prefilled telemetry.
          </p>
        </BentoCell>
        <BentoCell className="s4">
          <div className="section-hed">Today</div>
          <div className="big-stat stoic mt8">12</div>
          <div className="body-xs">Scheduled Matches</div>
          <div className="big-stat gold mt12">$497k</div>
          <div className="body-xs">Total Sim Prize Pool</div>
        </BentoCell>
      </BentoGrid>

      <BentoGrid cols="bento-12" className="mt10">
        {MATCHES.map((match) => (
          <BentoCell key={match.id} className="s4 clickable">
            <div className="section-row">
              <div className="section-hed">#{match.id}</div>
              <Tag variant={match.status === "live" ? "live" : match.status === "upcoming" ? "gold" : "purple"}>{match.status}</Tag>
            </div>
            <div className="cell-title" style={{ marginBottom: 8 }}>
              {match.left.name} vs {match.right.name}
            </div>
            <div className="body-xs" style={{ marginBottom: 8 }}>
              {match.title}
            </div>
            <div className="body-xs" style={{ marginBottom: 6 }}>
              {formatInt(match.viewers)} spectators
            </div>
            <div className="body-xs" style={{ marginBottom: 4 }}>
              Prize pool: ${formatInt(match.prize)}
            </div>
            <div className="body-xs" style={{ marginBottom: 4 }}>
              Volatility index: {match.vol}
            </div>
            <div className="bar-wrap" style={{ marginBottom: 12 }}>
              <div className="bar-fill duo" style={{ width: `${match.vol}%` }} />
            </div>
            <div className="flex gap8">
              <Link className="nbtn outline" href={`/matches/${match.id}`}>
                Detail
              </Link>
              <Link className="nbtn fill" href={`/matches/${match.id}/arena`}>
                Arena
              </Link>
              <Link className="nbtn outline" href={`/matches/${match.id}/recap`}>
                Recap
              </Link>
            </div>
          </BentoCell>
        ))}
      </BentoGrid>
    </div>
  );
}
