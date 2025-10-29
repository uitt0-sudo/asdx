import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useWallet } from "@/contexts/WalletContext";

interface BuyModalProps {
  isOpen: boolean;
  onClose: () => void;
  nft: {
    title: string;
    creator: string;
    price: string;
    image: string;
  };
}

const BuyModal = ({ isOpen, onClose, nft }: BuyModalProps) => {
  const [status, setStatus] = useState<"confirm" | "processing" | "success">("confirm");
  const { isConnected, connectWallet } = useWallet();

  const handleBuy = async () => {
    if (!isConnected) {
      await connectWallet();
      return;
    }

    setStatus("processing");
    // Simulate transaction
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setStatus("success");
  };

  const handleClose = () => {
    setStatus("confirm");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div className="glass-card p-6 rounded-none">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  {status === "success" ? "Purchase Complete" : "Complete Purchase"}
                </h2>
                <button onClick={handleClose} className="hover:opacity-70 transition-opacity">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {status === "confirm" && (
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <img
                      src={nft.image}
                      alt={nft.title}
                      className="w-24 h-24 object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{nft.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">by {nft.creator}</p>
                      <p className="text-2xl font-bold">{nft.price}</p>
                    </div>
                  </div>

                  <div className="space-y-2 py-4 border-y border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Item Price</span>
                      <span>{nft.price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Platform Fee (2.5%)</span>
                      <span>{(parseFloat(nft.price) * 0.025).toFixed(2)} SOL</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Creator Royalty (5%)</span>
                      <span>{(parseFloat(nft.price) * 0.05).toFixed(2)} SOL</span>
                    </div>
                    <div className="flex justify-between font-bold pt-2">
                      <span>Total</span>
                      <span>{(parseFloat(nft.price) * 1.075).toFixed(2)} SOL</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={handleClose}
                      variant="outline"
                      className="flex-1 minimal-border hover:bg-card"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleBuy}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      {isConnected ? "Confirm Purchase" : "Connect Wallet"}
                    </Button>
                  </div>
                </div>
              )}

              {status === "processing" && (
                <div className="text-center py-12">
                  <Loader2 className="w-16 h-16 mx-auto mb-6 animate-spin text-secondary" />
                  <h3 className="text-xl font-semibold mb-2">Processing Transaction</h3>
                  <p className="text-muted-foreground mb-6">
                    Confirming your purchase on the Solana blockchain...
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-3 glass rounded">
                      <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                      <span className="text-sm">Verifying payment...</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 glass rounded">
                      <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                      <span className="text-sm">Transferring ownership...</span>
                    </div>
                  </div>
                </div>
              )}

              {status === "success" && (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Check className="w-10 h-10 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">NFT Purchased!</h3>
                  <p className="text-muted-foreground mb-8">
                    <span className="font-semibold">{nft.title}</span> is now in your wallet
                  </p>
                  <Button
                    onClick={handleClose}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    View in Wallet
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BuyModal;
