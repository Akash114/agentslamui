import { MatchSimulationPanel } from "@/components/agentslam/MatchSimulationPanel";
import { getMatchById } from "@/lib/matches";

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = getMatchById(id);
  return <MatchSimulationPanel matchId={id} view="detail" match={match} />;
}
