import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Users, Zap, ArrowUp, ArrowDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { nfts } from "@/data/nfts";

const Dashboard = () => {
  const stats = [
    { title: "Total Volume", value: "42,156 SOL", change: "+12.5%", icon: DollarSign, trend: "up" },
    { title: "NFTs Traded", value: "8,429", change: "+8.2%", icon: TrendingUp, trend: "up" },
    { title: "Active Users", value: "3,284", change: "-2.1%", icon: Users, trend: "down" },
    { title: "Total Transactions", value: "156.3K", change: "+24.7%", icon: Zap, trend: "up" },
  ];

  const topCreators = nfts.slice(0, 3).map((nft, i) => ({
    name: nft.creator, avatar: nft.image, earnings: `${(parseFloat(nft.price) * (10 + i * 3)).toFixed(1)} SOL`, sales: 45 - i * 7
  }));

  const recentSales = nfts.slice(0, 4).map((nft, i) => ({
    nft: nft.title, price: `${nft.price} SOL`, buyer: `0x${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`, time: `${(i + 1) * 2} min ago`
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Analytics <span className="text-gradient">Dashboard</span></h1>
            <p className="text-muted-foreground text-lg">Real-time marketplace statistics and insights</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ y: -4 }} className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className="w-8 h-8" />
                  <div className={`flex items-center gap-1 text-sm font-medium ${stat.trend === "up" ? "text-secondary" : "text-destructive"}`}>
                    {stat.trend === "up" ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                    {stat.change}
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
              <h2 className="text-2xl font-bold mb-6">Top Creators</h2>
              <div className="space-y-4">
                {topCreators.map((creator, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="flex items-center gap-4 p-4 hover:bg-card/50 transition-colors">
                    <div className="text-2xl font-bold text-muted-foreground w-8">#{index + 1}</div>
                    <img src={creator.avatar} alt={creator.name} className="w-12 h-12 object-cover" />
                    <div className="flex-1">
                      <p className="font-semibold">{creator.name}</p>
                      <p className="text-sm text-muted-foreground">{creator.sales} sales</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{creator.earnings}</p>
                      <p className="text-xs text-muted-foreground">Total earnings</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
              <h2 className="text-2xl font-bold mb-6">Recent Sales</h2>
              <div className="space-y-4">
                {recentSales.map((sale, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="flex items-center justify-between p-4 hover:bg-card/50 transition-colors">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">{sale.nft}</p>
                      <p className="text-sm text-muted-foreground">Buyer: {sale.buyer}</p>
                      <p className="text-xs text-muted-foreground">{sale.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{sale.price}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
