import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { Wallet as WalletIcon, Bitcoin, ArrowDown, ArrowUp, Copy, Check, Package, AlertTriangle } from "lucide-react";

const cryptoCurrencies = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", icon: "₿", address: "bc1qwinmm2exampleaddress123456789", color: "text-orange-500" },
  { id: "eth", name: "Ethereum", symbol: "ETH", icon: "Ξ", address: "0xWinMM2ExampleAddress123456789", color: "text-blue-500" },
  { id: "ltc", name: "Litecoin", symbol: "LTC", icon: "Ł", address: "LTCWinMM2ExampleAddress123456789", color: "text-gray-400" },
  { id: "usdt", name: "Tether", symbol: "USDT", icon: "₮", address: "0xWinMM2USDTExampleAddress123456", color: "text-green-500" },
];

const mm2Items = [
  { id: 1, name: "Chroma Elderwood", image: "/weapons/chroma-godly.png", value: 18500, status: "available" },
  { id: 2, name: "Ancient Vampire", image: "/weapons/ancient-knife.png", value: 6750, status: "available" },
  { id: 3, name: "Fire Blaster", image: "/weapons/fire-gun.png", value: 405, status: "in-trade" },
  { id: 4, name: "Gold Digger", image: "/weapons/gold-knife.png", value: 85, status: "available" },
];

export default function Wallet() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("deposit");
  const [selectedCrypto, setSelectedCrypto] = useState("btc");
  const [copied, setCopied] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawAddress, setWithdrawAddress] = useState("");
  const [mm2Tab, setMm2Tab] = useState("deposit");

  const crypto = cryptoCurrencies.find((c) => c.id === selectedCrypto);

  const handleCopy = () => {
    if (crypto) {
      navigator.clipboard.writeText(crypto.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <WalletIcon className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Wallet</h1>
            <p className="text-sm text-muted-foreground">Deposit and withdraw funds</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary/10 border border-primary/20">
          <WalletIcon className="h-4 w-4 text-primary" />
          <span className="text-sm font-bold text-primary">${Number(user?.balance || 0).toFixed(2)}</span>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted border-border">
          <TabsTrigger value="deposit" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <ArrowDown className="h-4 w-4 mr-1" />
            Deposit
          </TabsTrigger>
          <TabsTrigger value="withdraw" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <ArrowUp className="h-4 w-4 mr-1" />
            Withdraw
          </TabsTrigger>
          <TabsTrigger value="mm2" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Package className="h-4 w-4 mr-1" />
            MM2 Items
          </TabsTrigger>
        </TabsList>

        {/* Crypto Deposit */}
        <TabsContent value="deposit" className="space-y-4">
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-bold">Crypto Deposit</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {cryptoCurrencies.map((c) => (
                  <button
                    key={c.id}
                    className={`p-3 rounded-md border transition-colors ${
                      selectedCrypto === c.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-muted/50 hover:bg-muted"
                    }`}
                    onClick={() => setSelectedCrypto(c.id)}
                  >
                    <p className={`text-2xl font-bold ${c.color}`}>{c.icon}</p>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.symbol}</p>
                  </button>
                ))}
              </div>

              {crypto && (
                <div className="space-y-3">
                  <div className="p-4 rounded-md bg-muted space-y-2">
                    <p className="text-sm text-muted-foreground">Send {crypto.symbol} to this address:</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 p-2 rounded bg-card text-sm break-all">{crypto.address}</code>
                      <Button variant="ghost" size="icon" onClick={handleCopy}>
                        {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 rounded-md bg-yellow-500/10 border border-yellow-500/30">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                    <p className="text-xs text-yellow-500">
                      Only send {crypto.symbol} to this address. Sending other coins may result in permanent loss.
                      Minimum deposit: 0.001 {crypto.symbol}.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Crypto Withdraw */}
        <TabsContent value="withdraw" className="space-y-4">
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-bold">Crypto Withdraw</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Select Currency</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                    {cryptoCurrencies.map((c) => (
                      <button
                        key={c.id}
                        className={`p-3 rounded-md border transition-colors ${
                          selectedCrypto === c.id
                            ? "border-primary bg-primary/10"
                            : "border-border bg-muted/50 hover:bg-muted"
                        }`}
                        onClick={() => setSelectedCrypto(c.id)}
                      >
                        <p className={`text-2xl font-bold ${c.color}`}>{c.icon}</p>
                        <p className="text-sm font-medium">{c.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Amount ({crypto?.symbol})</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="bg-muted border-border mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Withdraw Address</label>
                  <Input
                    placeholder={`Enter ${crypto?.symbol} address`}
                    value={withdrawAddress}
                    onChange={(e) => setWithdrawAddress(e.target.value)}
                    className="bg-muted border-border mt-1"
                  />
                </div>

                <div className="flex items-start gap-2 p-3 rounded-md bg-yellow-500/10 border border-yellow-500/30">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                  <p className="text-xs text-yellow-500">
                    Double-check your address. Withdrawals cannot be reversed. Fee: 0.0005 {crypto?.symbol}
                  </p>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  Withdraw
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MM2 Items */}
        <TabsContent value="mm2" className="space-y-4">
          <Tabs value={mm2Tab} onValueChange={setMm2Tab}>
            <TabsList className="bg-muted border-border">
              <TabsTrigger value="deposit" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <ArrowDown className="h-4 w-4 mr-1" />
                Deposit
              </TabsTrigger>
              <TabsTrigger value="withdraw" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <ArrowUp className="h-4 w-4 mr-1" />
                Withdraw
              </TabsTrigger>
              <TabsTrigger value="inventory" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Package className="h-4 w-4 mr-1" />
                Inventory
              </TabsTrigger>
            </TabsList>

            <TabsContent value="deposit" className="space-y-4">
              <Card className="bg-card/50 border-border">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-bold">Deposit MM2 Items</h3>
                  <div className="flex items-start gap-2 p-3 rounded-md bg-primary/10 border border-primary/30">
                    <Bitcoin className="h-4 w-4 text-primary mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium">Trade Bot Status: <span className="text-primary">Online</span></p>
                      <p className="text-muted-foreground">Send a trade request to: winMM2_Bot1</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-md bg-muted space-y-2">
                    <p className="text-sm font-medium">How to deposit:</p>
                    <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Add winMM2_Bot1 as a friend on Roblox</li>
                      <li>Send a trade request with the items you want to deposit</li>
                      <li>The bot will accept and credit your balance</li>
                      <li>Items are valued at current market rates</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="withdraw" className="space-y-4">
              <Card className="bg-card/50 border-border">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-bold">Withdraw MM2 Items</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2 p-3 rounded-md bg-primary/10 border border-primary/30">
                      <Package className="h-4 w-4 text-primary mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium">Available Balance: {user?.balance || 0} coins</p>
                        <p className="text-muted-foreground">Select items to withdraw</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {mm2Items.map((item) => (
                        <button
                          key={item.id}
                          className="p-3 rounded-md border border-border bg-muted/50 hover:bg-muted transition-colors text-left"
                        >
                          <img src={item.image} alt={item.name} className="w-12 h-12 object-contain mx-auto mb-2" />
                          <p className="text-sm font-medium text-center">{item.name}</p>
                          <p className="text-xs text-muted-foreground text-center">{item.value.toLocaleString()}</p>
                          <Badge className={`mt-2 w-full justify-center ${item.status === "available" ? "bg-green-500" : "bg-yellow-500"} text-white`}>
                            {item.status === "available" ? "Available" : "In Trade"}
                          </Badge>
                        </button>
                      ))}
                    </div>

                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      <ArrowUp className="h-4 w-4 mr-1" />
                      Request Withdrawal
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inventory" className="space-y-4">
              <Card className="bg-card/50 border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Your Inventory</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {mm2Items.map((item) => (
                      <div key={item.id} className="p-3 rounded-md border border-border bg-muted/50">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-contain mx-auto mb-2" />
                        <p className="text-sm font-medium text-center">{item.name}</p>
                        <p className="text-xs text-muted-foreground text-center">{item.value.toLocaleString()} value</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  );
}
