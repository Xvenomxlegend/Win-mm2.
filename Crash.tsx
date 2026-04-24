import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { Zap, TrendingUp, Users } from "lucide-react";

interface CrashGame {
  id: number;
  multiplier: number;
  status: "waiting" | "active" | "crashed";
  players: number;
  history: number[];
}

interface CrashBet {
  user: string;
  amount: number;
  cashedOut?: number;
  won: boolean;
}

export default function Crash() {
  const { user } = useAuth();
  const [game, setGame] = useState<CrashGame>({
    id: 1,
    multiplier: 1.0,
    status: "waiting",
    players: 12,
    history: [1.45, 2.12, 0.0, 3.56, 1.02, 5.67, 0.0, 2.34, 1.89, 4.21],
  });
  const [betAmount, setBetAmount] = useState(10);
  const [autoCashout, setAutoCashout] = useState(2.0);
  const [hasBet, setHasBet] = useState(false);
  const [hasCashedOut, setHasCashedOut] = useState(false);
  const [betHistory, setBetHistory] = useState<CrashBet[]>([
    { user: "Player1", amount: 50, cashedOut: 2.5, won: true },
    { user: "Player2", amount: 25, cashedOut: 1.8, won: true },
    { user: "Player3", amount: 100, won: false },
    { user: "Player4", amount: 10, cashedOut: 3.2, won: true },
    { user: "Player5", amount: 75, won: false },
  ]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawChart = useCallback((multiplier: number, status: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Background grid
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (height / 10) * i);
      ctx.lineTo(width, (height / 10) * i);
      ctx.stroke();
    }

    if (status === "waiting") {
      ctx.fillStyle = "#22c55e";
      ctx.font = "bold 48px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Starting soon...", width / 2, height / 2);
      return;
    }

    // Draw curve
    ctx.beginPath();
    ctx.moveTo(0, height);

    const points = 100;
    for (let i = 0; i <= points; i++) {
      const x = (width / points) * i;
      const progress = i / points;
      const curveMultiplier = 1 + (multiplier - 1) * Math.pow(progress, 0.7);
      const y = height - ((curveMultiplier - 1) / (Math.max(multiplier, 2) - 1)) * (height * 0.8);
      ctx.lineTo(x, Math.max(20, y));
    }

    ctx.strokeStyle = status === "crashed" ? "#ef4444" : "#22c55e";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Fill under curve
    ctx.lineTo(width, height);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, status === "crashed" ? "rgba(239,68,68,0.3)" : "rgba(34,197,94,0.3)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw multiplier text
    ctx.fillStyle = status === "crashed" ? "#ef4444" : "#22c55e";
    ctx.font = "bold 64px sans-serif";
    ctx.textAlign = "center";
    ctx.shadowColor = status === "crashed" ? "#ef4444" : "#22c55e";
    ctx.shadowBlur = 20;
    ctx.fillText(`${multiplier.toFixed(2)}x`, width / 2, height / 2);
    ctx.shadowBlur = 0;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
    }
  }, []);

  useEffect(() => {
    drawChart(game.multiplier, game.status);
  }, [game.multiplier, game.status, drawChart]);

  useEffect(() => {
    let interval: any;
    if (game.status === "active") {
      let startTime = Date.now();
      interval = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        const newMultiplier = Math.pow(1.06, elapsed);

        // Random crash point
        const crashPoint = 1 + Math.random() * 5; // 1x to 6x average

        if (newMultiplier >= crashPoint) {
          setGame((prev) => ({ ...prev, status: "crashed", multiplier: crashPoint }));
          setHasBet(false);
          setHasCashedOut(false);
          clearInterval(interval);

          // Start new round after delay
          setTimeout(() => {
            setGame((prev) => ({
              ...prev,
              status: "waiting",
              multiplier: 1.0,
              history: [crashPoint, ...prev.history.slice(0, 9)],
            }));
            // Auto start next round
            setTimeout(() => startGame(), 3000);
          }, 3000);
        } else {
          setGame((prev) => ({ ...prev, multiplier: newMultiplier }));

          // Auto cashout
          if (hasBet && !hasCashedOut && autoCashout > 0 && newMultiplier >= autoCashout) {
            handleCashout(newMultiplier);
          }
        }
      }, 50);
    }
    return () => clearInterval(interval);
  }, [game.status, hasBet, hasCashedOut, autoCashout]);

  const startGame = () => {
    setGame((prev) => ({ ...prev, status: "active", multiplier: 1.0 }));
  };

  const handleBet = () => {
    if (!user || game.status !== "waiting") return;
    setHasBet(true);
    setHasCashedOut(false);
    // Auto start if enough bets
    setTimeout(() => startGame(), 2000);
  };

  const handleCashout = (multiplier?: number) => {
    if (!hasBet || hasCashedOut || game.status !== "active") return;
    const cashoutMult = multiplier || game.multiplier;
    setHasCashedOut(true);
    setBetHistory((prev) => [
      { user: user?.name || "You", amount: betAmount, cashedOut: cashoutMult, won: true },
      ...prev.slice(0, 9),
    ]);
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Zap className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Crash</h1>
            <p className="text-sm text-muted-foreground">Bet and cash out before the crash!</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
            <Users className="h-3 w-3 mr-1" />
            {game.players} online
          </Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="bg-card/50 border-border lg:col-span-2">
          <CardContent className="p-0">
            <canvas
              ref={canvasRef}
              className="w-full h-80 rounded-lg"
              style={{ width: "100%", height: "320px" }}
            />
          </CardContent>
        </Card>

        {/* Controls */}
        <Card className="bg-card/50 border-border">
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Bet Amount</label>
              <Input
                type="number"
                value={betAmount}
                onChange={(e) => setBetAmount(Number(e.target.value))}
                className="bg-muted border-border"
              />
              <div className="flex gap-1">
                {[1, 5, 10, 25, 100].map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    size="sm"
                    className="flex-1 border-border text-xs"
                    onClick={() => setBetAmount(amount)}
                  >
                    {amount}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Auto Cashout</label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  step={0.1}
                  value={autoCashout}
                  onChange={(e) => setAutoCashout(Number(e.target.value))}
                  className="bg-muted border-border"
                />
                <span className="text-sm text-muted-foreground">x</span>
              </div>
            </div>

            {game.status === "waiting" && (
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold"
                onClick={handleBet}
                disabled={hasBet || !user}
              >
                {hasBet ? "Bet Placed" : "Place Bet"}
              </Button>
            )}

            {game.status === "active" && hasBet && !hasCashedOut && (
              <Button
                className="w-full bg-green-500 hover:bg-green-600 text-white text-lg font-bold animate-pulse"
                onClick={() => handleCashout()}
              >
                <TrendingUp className="h-5 w-5 mr-2" />
                Cash Out @ {game.multiplier.toFixed(2)}x
              </Button>
            )}

            {hasCashedOut && (
              <div className="text-center p-4 bg-green-500/20 rounded-md">
                <p className="text-green-500 font-bold">Cashed Out!</p>
              </div>
            )}

            {game.status === "crashed" && (
              <div className="text-center p-4 bg-red-500/20 rounded-md">
                <p className="text-red-500 font-bold">Crashed at {game.multiplier.toFixed(2)}x!</p>
              </div>
            )}

            {!user && <p className="text-xs text-muted-foreground text-center">Login to play</p>}
          </CardContent>
        </Card>
      </div>

      {/* History */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold mb-4">Game History</h3>
            <div className="flex gap-2 flex-wrap">
              {game.history.map((mult, i) => (
                <Badge
                  key={i}
                  className={`${
                    mult >= 2 ? "bg-green-500" : mult >= 1.5 ? "bg-yellow-500" : mult === 0 ? "bg-red-500" : "bg-gray-600"
                  } text-white`}
                >
                  {mult === 0 ? "1.00" : mult.toFixed(2)}x
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold mb-4">Recent Bets</h3>
            <div className="space-y-2">
              {betHistory.map((bet, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                  <span className="text-sm">{bet.user}</span>
                  <span className="text-sm text-muted-foreground">${bet.amount}</span>
                  {bet.cashedOut ? (
                    <Badge className="bg-green-500 text-white">{bet.cashedOut.toFixed(2)}x</Badge>
                  ) : (
                    <Badge className="bg-red-500 text-white">Crashed</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
