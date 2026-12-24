import { GameScreen } from "./components/GameScreen";
import { NETWORKS } from "./constants/networks";
import type { GameConfig } from "./types/game";

const opponent = NETWORKS.find((network) => network.id === "bad-gyal-8") ?? NETWORKS[0];

const gameConfig: GameConfig = {
  network: opponent,
  playerColor: "w",
  temperature: 0,
  searchNodes: 800,
  searchTimeMs: 5000,
};

export default function App() {
  return (
    <main className="min-h-screen">
      <GameScreen config={gameConfig} onBackToMenu={() => undefined} />
    </main>
  );
}
