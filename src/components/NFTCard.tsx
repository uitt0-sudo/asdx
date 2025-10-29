import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import BuyModal from "./BuyModal";

interface NFTCardProps {
  image: string;
  title: string;
  creator: string;
  price: string;
  likes?: number;
}

const NFTCard = ({ image, title, creator, price, likes = 0 }: NFTCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [buyModalOpen, setBuyModalOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        className="glass-card overflow-hidden group cursor-pointer"
      >
        <div className="relative overflow-hidden aspect-square">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="absolute top-4 right-4 p-2 glass"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isLiked ? "fill-secondary text-secondary" : "text-muted-foreground"
              }`}
            />
          </motion.button>
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold text-lg mb-1 truncate">{title}</h3>
            <p className="text-sm text-muted-foreground">by {creator}</p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="font-bold text-lg">{price} SOL</p>
            </div>
            <Button 
              onClick={() => setBuyModalOpen(true)}
              size="sm" 
              className="minimal-border bg-transparent hover:bg-card"
            >
              Buy Now
            </Button>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
            <Heart className="w-3 h-3" />
            <span>{likes} likes</span>
          </div>
        </div>
      </motion.div>

      <BuyModal
        isOpen={buyModalOpen}
        onClose={() => setBuyModalOpen(false)}
        nft={{ title, creator, price: `${price} SOL`, image }}
      />
    </>
  );
};

export default NFTCard;
