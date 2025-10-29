import { motion } from "framer-motion";
import { Search, Filter, TrendingUp, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NFTCard from "@/components/NFTCard";
import { nfts } from "@/data/nfts";
import { useState } from "react";

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredNFTs = nfts.filter(nft => {
    const matchesSearch = nft.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          nft.creator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || nft.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const recentActivity = [
    { action: "Sold", nft: "Urban Portrait #1", price: "2.5 SOL", time: "2 min ago" },
    { action: "Listed", nft: "Misty Mountains", price: "4.2 SOL", time: "5 min ago" },
    { action: "Minted", nft: "Game Winner", price: "6.5 SOL", time: "8 min ago" },
    { action: "Sold", nft: "Elegance", price: "5.8 SOL", time: "12 min ago" },
  ];

  const categories = ["All", "Photography", "Art", "Sports", "Fashion", "Wildlife"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explore <span className="text-gradient">Marketplace</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Discover and collect payment-native NFTs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Category
                    </label>
                    <select 
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full p-2 glass border border-border bg-transparent text-foreground"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat} className="bg-background">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Live Activity */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  Live Activity
                </h3>
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 hover:bg-card/50 transition-colors"
                    >
                      <Clock className="w-4 h-4 text-muted-foreground mt-1" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {activity.nft}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {activity.action} • {activity.price}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {activity.time}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* NFT Grid */}
            <div className="lg:col-span-3">
              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 relative"
              >
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search NFTs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 glass h-12 border-border"
                />
              </motion.div>

              {/* Sort Options */}
              <div className="flex flex-wrap gap-3 mb-6">
                <Button variant="outline" size="sm" className="border-foreground text-foreground">
                  Trending
                </Button>
                <Button variant="outline" size="sm" className="border-border hover:bg-card">
                  Recent
                </Button>
                <Button variant="outline" size="sm" className="border-border hover:bg-card">
                  Price: Low to High
                </Button>
                <Button variant="outline" size="sm" className="border-border hover:bg-card">
                  Price: High to Low
                </Button>
              </div>

              {/* NFT Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredNFTs.map((nft, index) => (
                  <motion.div
                    key={nft.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <NFTCard {...nft} />
                  </motion.div>
                ))}
              </div>

              {filteredNFTs.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No NFTs found matching your search
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Marketplace;
