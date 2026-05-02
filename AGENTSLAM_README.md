# AgentSlam UI

AgentSlam UI is a Next.js App Router application with simulated market battles between strategies.

## Routes
- `/` lobby simulation
- `/matches` list view
- `/matches/[id]` match detail simulation
- `/matches/[id]/arena` live arena feed + chat
- `/matches/[id]/recap` replay-style recap simulation
- `/strategies` strategy marketplace simulation
- `/leaderboard` strategy and analyst ranking views
- `/season` season progress hub
- `/creator/dashboard` creator telemetry dashboard

## Architecture
- Domain components: `components/chainslam/*`
- Simulation hook: `hooks/useMatchSimulation.ts`
- Simulation engine: `lib/simulation/engine.ts`
