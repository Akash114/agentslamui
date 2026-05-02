"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  formatTimer,
  initializeMatchSimulation,
  type MatchSimulation,
  type SimulationState,
} from "@/lib/simulation/engine";

export function useMatchSimulation(matchId: string) {
  const [state, setState] = useState<SimulationState>(() =>
    initializeMatchSimulation(matchId).getState(),
  );
  const simulationRef = useRef<MatchSimulation | null>(null);

  useEffect(() => {
    const simulation = initializeMatchSimulation(matchId);
    simulationRef.current = simulation;

    simulation.start((next) => {
      setState(next);
    });

    return () => {
      simulation.stop();
      simulationRef.current = null;
    };
  }, [matchId]);

  const metrics = useMemo(
    () => ({
      winRate: state.odds.left,
      volatility: Math.abs(state.leftAgentPnL - state.rightAgentPnL).toFixed(2),
      totalTrades: state.recentTrades.length,
      remaining: formatTimer(state.duration - state.elapsed),
    }),
    [state],
  );

  function sendChat(text: string) {
    const clean = text.trim();
    if (!clean) return;
    simulationRef.current?.addUserMessage(clean);
    if (simulationRef.current) {
      setState(simulationRef.current.getState());
    }
  }

  return { state, metrics, sendChat };
}
