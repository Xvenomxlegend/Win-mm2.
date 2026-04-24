import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { CircleDot, Diamond, History } from "lucide-react";

const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

interface Bet {
  type: "red" | "black" | "green" | "even" | "odd" | "number";
  number?: number;
  amount: number;
}

interface SpinResult {
  number: number;
  color: "red" | "black" | "green";
  timestamp: string;
}

export default function Roulette() {
  const [betAmount, setBetAmount] = useState(10);
  const [selectedBets, setSelectedBets] = useState<Bet[]>([]);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<SpinResult | null>(null);
  const [history, setHistory] = useState<SpinResult[]>([
    { number: 7, color: "red", timestamp: "2m ago" },
    { number: 14, color: "black", timestamp: "5m ago" },
    { number: 0, color: "green", timestamp: "8m ago" },
    { number: 23, color: "red", timestamp: "12m ago" },
    { number: 2, color: "black", timestamp: "15m ago" },
    { number: 19, color: "red", timestamp: "18m ago" },
    { number: 31, color: "black", timestamp: "22m ago" },
    { number: 0, color: "green", timestamp: "25m ago" },
  ]);
  const [wheelRotation, setWheelRotation] = useState(0);

  const getColor = (num: number): "red" | "black" | "green" => {
    if (num === 0) return "green";
    return redNumbers.includes(num) ? "red" : "black";
  };

  const handleBet = (type: Bet["type"], number?: number) => {
    if (spinning) return;
    const existing = selectedBets.find((b) => b.type === type && b.number === number);
    if (existing) {
      setSelectedBets((prev) => prev.filter((b) => !(b.type === type && b.number === number)));
    } else {
      setSelectedBets((prev) => [...prev, { type, amount: betAmount, number }]);
    }
  };

  const handleSpin = () => {
    if (selectedBets.length === 0 || spinning) return;
    setSpinning(true);
    setResult(null);

    const targetNumber = Math.floor(Math.random() * 37);
    const targetColor = getColor(targetNumber);
    const extraRotations = 5 + Math.floor(Math.random() * 5);
    const targetRotation = wheelRotation + extraRotations * 360 + (targetNumber * (360 / 37));
    setWheelRotation(targetRotation);

    setTimeout(() => {
      const res: SpinResult = { number: targetNumber, color: targetColor, timestamp: "Just now" };
      setResult(res);
      setHistory((prev) => [res, ...prev.slice(0, 15)]);

      let won = false;
      let payout = 0;
      for (const bet of selectedBets) {
        if (bet.type === "number" && bet.number === targetNumber) {
          won = true;
          payout += bet.amount * 36;
        } else if (bet.type === "red" && targetColor === "red") {
          won = true;
          payout += bet.amount * 2;
        } else if (bet.type === "black" && targetColor === "black") {
          won = true;
          payout += bet.amount * 2;
        } else if (bet.type === "green" && targetColor === "green") {
          won = true;
          payout += bet.amount * 14;
        } else if (bet.type === "even" && targetNumber !== 0 && targetNumber % 2 === 0) {
          won = true;
          payout += bet.amount * 2;
        } else if (bet.type === "odd" && targetNumber % 2 === 1) {
          won = true;
          payout += bet.amount * 2;
        }
      }

      if (won) {
        // Balance updated on server
      }
      setSelectedBets([]);
      setSpinning(false);
    }, 4000);
  };

  const isBetSelected = (type: Bet["type"], number?: number) => {
    return selectedBets.some((b) => b.type === type && b.number === number);
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CircleDot className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Roulette</h1>
            <p className="text-sm text-muted-foreground">Bet on red, black, or your lucky number!</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
          <Diamond className="h-3 w-3 mr-1" />
          MM2
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Wheel */}
        <Card className="bg-card/50 border-border lg:col-span-1">
          <CardContent className="p-6 flex flex-col items-center">
            <div className="relative w-48 h-48 mb-4">
              <div
                className="w-full h-full rounded-full border-4 border-primary transition-transform duration-[4000ms] ease-out"
                style={{ transform: `rotate(${wheelRotation}deg)` }}
              >
                {/* Simplified wheel representation */}
                <div className="w-full h-full rounded-full bg-gradient-to-br from-card to-muted relative overflow-hidden">
                  {Array.from({ length: 37 }).map((_, i) => {
                    const color = getColor(i);
                    const angle = (i * 360) / 37;
                    return (
                      <div
                        key={i}
                        className={`absolute w-full h-full ${
                          color === "red" ? "bg-red-500/30" : color === "black" ? "bg-gray-500/30" : "bg-green-500/30"
                        }`}
                        style={{
                          transform: `rotate(${angle}deg)`,
                          clipPath: "polygon(50% 50%, 50% 0%, 55% 0%)",
                        }}
                      />
                    );
                  })}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary" />
                  </div>
                </div>
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[10px] border-t-primary" />
            </div>

            {result && (
              <div className="text-center space-y-1">
                <p className="text-sm text-muted-foreground">Result</p>
                <div className={`text-4xl font-bold ${result.color === "red" ? "text-red-500" : result.color === "black" ? "text-gray-400" : "text-green-500"}`}>
                  {result.number}
                </div>
                <Badge className={`${result.color === "red" ? "bg-red-500" : result.color === "black" ? "bg-gray-600" : "bg-green-500"} text-white`}>
                  {result.color.toUpperCase()}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Betting Board */}
        <Card className="bg-card/50 border-border lg:col-span-2">
          <CardContent className="p-6 space-y-4">
            {/* Bet Amount */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Bet Amount:</span>
              <Input
                type="number"
                value={betAmount}
                onChange={(e) => setBetAmount(Number(e.target.value))}
                className="w-24 bg-muted border-border"
              />
              <div className="flex gap-1">
                {[1, 5, 10, 25, 100].map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    size="sm"
                    className="border-border text-xs"
                    onClick={() => setBetAmount(amount)}
                  >
                    {amount}
                  </Button>
                ))}
              </div>
            </div>

            {/* Number Grid */}
            <div className="grid grid-cols-13 gap-1">
              {/* 0 */}
              <Button
                className={`col-span-1 aspect-square ${
                  isBetSelected("number", 0) ? "bg-green-500 text-white ring-2 ring-white" : "bg-green-600 hover:bg-green-500 text-white"
                }`}
                onClick={() => handleBet("number", 0)}
              >
                0
              </Button>
              {/* Numbers 1-36 */}
              {Array.from({ length: 36 }).map((_, i) => {
                const num = i + 1;
                const color = getColor(num);
                return (
                  <Button
                    key={num}
                    className={`col-span-1 aspect-square text-xs ${
                      isBetSelected("number", num)
                        ? color === "red"
                          ? "bg-red-500 text-white ring-2 ring-white"
                          : "bg-gray-700 text-white ring-2 ring-white"
                        : color === "red"
                        ? "bg-red-600 hover:bg-red-500 text-white"
                        : "bg-gray-800 hover:bg-gray-700 text-white"
                    }`}
                    onClick={() => handleBet("number", num)}
                  >
                    {num}
                  </Button>
                );
              })}
            </div>

            {/* Outside Bets */}
            <div className="grid grid-cols-6 gap-2">
              <Button
                className={`${isBetSelected("red") ? "bg-red-500 text-white ring-2 ring-white" : "bg-red-600 hover:bg-red-500 text-white"}`}
                onClick={() => handleBet("red")}
              >
                RED
              </Button>
              <Button
                className={`${isBetSelected("black") ? "bg-gray-700 text-white ring-2 ring-white" : "bg-gray-800 hover:bg-gray-700 text-white"}`}
                onClick={() => handleBet("black")}
              >
                BLACK
              </Button>
              <Button
                className={`${isBetSelected("green") ? "bg-green-500 text-white ring-2 ring-white" : "bg-green-600 hover:bg-green-500 text-white"}`}
                onClick={() => handleBet("green")}
              >
                GREEN
              </Button>
              <Button
                className={`${isBetSelected("even") ? "bg-primary text-white ring-2 ring-white" : "bg-muted hover:bg-muted/80"}`}
                onClick={() => handleBet("even")}
              >
                EVEN
              </Button>
              <Button
                className={`${isBetSelected("odd") ? "bg-primary text-white ring-2 ring-white" : "bg-muted hover:bg-muted/80"}`}
                onClick={() => handleBet("odd")}
              >
                ODD
              </Button>
            </div>

            {/* Selected Bets */}
            {selectedBets.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-muted-foreground">Selected:</span>
                {selectedBets.map((bet, i) => (
                  <Badge key={i} variant="secondary" className="cursor-pointer" onClick={() => handleBet(bet.type, bet.number)}>
                    {bet.type === "number" ? bet.number : bet.type} (${bet.amount})
                    <span className="ml-1">x</span>
                  </Badge>
                ))}
              </div>
            )}

            {/* Spin Button */}
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold"
              onClick={handleSpin}
              disabled={spinning || selectedBets.length === 0}
            >
              {spinning ? "Spinning..." : "SPIN"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* History */}
      <Card className="bg-card/50 border-border">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <History className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold">Recent Spins</h3>
          </div>
          <div className="flex gap-2 flex-wrap">
            {history.map((spin, i) => (
              <Badge
                key={i}
                className={`${
                  spin.color === "red" ? "bg-red-500" : spin.color === "black" ? "bg-gray-700" : "bg-green-500"
                } text-white text-lg px-3 py-1`}
              >
                {spin.number}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
