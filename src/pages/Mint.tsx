import { motion } from "framer-motion";
import { Upload, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useWallet } from "@/contexts/WalletContext";
import { toast } from "sonner";

const Mint = () => {
  const [step, setStep] = useState<"upload" | "details" | "minting" | "success">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [nftData, setNFTData] = useState({
    name: "",
    description: "",
    price: "",
    royalties: "5",
    category: "Art"
  });
  const { isConnected, connectWallet } = useWallet();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 100 * 1024 * 1024) {
        toast.error("File size must be less than 100MB");
        return;
      }
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  };

  const handleMint = async () => {
    if (!isConnected) {
      toast.error("Please connect your wallet first");
      await connectWallet();
      return;
    }

    if (!nftData.name || !nftData.description || !nftData.price) {
      toast.error("Please fill in all required fields");
      return;
    }

    setStep("minting");
    setTimeout(() => {
      setStep("success");
      toast.success("NFT minted successfully!");
    }, 3000);
  };

  const mintSteps = [
    { label: "Upload Asset", value: "upload" },
    { label: "Add Details", value: "details" },
    { label: "Mint NFT", value: "minting" },
  ];

  const getCurrentStepIndex = () => {
    return mintSteps.findIndex((s) => s.value === step);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Mint Your <span className="text-gradient">NFT</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Create payment-native NFTs powered by x402 protocol
            </p>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between mb-12 relative"
          >
            <div className="absolute top-5 left-0 right-0 h-px bg-border -z-10" />
            {mintSteps.map((s, index) => (
              <div key={s.value} className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 flex items-center justify-center mb-2 transition-all border ${
                    getCurrentStepIndex() >= index
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background border-border"
                  }`}
                >
                  {getCurrentStepIndex() > index ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <p className="text-sm text-center">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Upload Step */}
          {step === "upload" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8"
            >
              <label className="block cursor-pointer">
                <input
                  type="file"
                  className="hidden"
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                />
                <div className="border-2 border-dashed border-border p-12 text-center hover:border-foreground transition-colors">
                  {previewUrl ? (
                    <div>
                      <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto mb-4" />
                      <p className="text-lg font-semibold mb-2">{file?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Click to change file
                      </p>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-lg font-semibold mb-2">
                        Drop your file here or click to browse
                      </p>
                      <p className="text-sm text-muted-foreground">
                        PNG, JPG, GIF, MP4 (Max 100MB)
                      </p>
                    </>
                  )}
                </div>
              </label>
              <Button
                onClick={() => setStep("details")}
                disabled={!file}
                className="w-full mt-6 minimal-border bg-foreground hover:bg-foreground/90 text-background"
              >
                Continue
              </Button>
            </motion.div>
          )}

          {/* Details Step */}
          {step === "details" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 space-y-6"
            >
              {previewUrl && (
                <div className="mb-6">
                  <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto" />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium mb-2">NFT Name *</label>
                <Input
                  placeholder="Enter NFT name"
                  value={nftData.name}
                  onChange={(e) => setNFTData({...nftData, name: e.target.value})}
                  className="glass border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <Textarea
                  placeholder="Describe your NFT"
                  value={nftData.description}
                  onChange={(e) => setNFTData({...nftData, description: e.target.value})}
                  className="glass min-h-32 border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Price (SOL) *</label>
                <Input
                  type="number"
                  step="0.1"
                  placeholder="0.00"
                  value={nftData.price}
                  onChange={(e) => setNFTData({...nftData, price: e.target.value})}
                  className="glass border-border"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Royalties (%)</label>
                  <Input
                    type="number"
                    placeholder="5"
                    value={nftData.royalties}
                    onChange={(e) => setNFTData({...nftData, royalties: e.target.value})}
                    className="glass border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select 
                    value={nftData.category}
                    onChange={(e) => setNFTData({...nftData, category: e.target.value})}
                    className="w-full p-2 glass border border-border bg-transparent"
                  >
                    <option value="Art" className="bg-background">Art</option>
                    <option value="Photography" className="bg-background">Photography</option>
                    <option value="Gaming" className="bg-background">Gaming</option>
                    <option value="Music" className="bg-background">Music</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4">
                <Button
                  onClick={() => setStep("upload")}
                  variant="outline"
                  className="flex-1 border-border hover:bg-card"
                >
                  Back
                </Button>
                <Button
                  onClick={handleMint}
                  className="flex-1 minimal-border bg-foreground hover:bg-foreground/90 text-background"
                >
                  Mint NFT
                </Button>
              </div>
            </motion.div>
          )}

          {/* Minting Step */}
          {step === "minting" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-12 text-center"
            >
              <Loader2 className="w-20 h-20 mx-auto mb-6 animate-spin text-secondary" />
              <h2 className="text-2xl font-bold mb-2">Minting your NFT...</h2>
              <p className="text-muted-foreground mb-6">
                Processing transaction via x402 protocol
              </p>
              <div className="max-w-md mx-auto space-y-3">
                <div className="flex items-center gap-3 p-3 glass">
                  <div className="w-2 h-2 bg-secondary animate-pulse" />
                  <span className="text-sm">Uploading to IPFS...</span>
                </div>
                <div className="flex items-center gap-3 p-3 glass">
                  <div className="w-2 h-2 bg-secondary animate-pulse" />
                  <span className="text-sm">Creating smart contract...</span>
                </div>
                <div className="flex items-center gap-3 p-3 glass">
                  <div className="w-2 h-2 bg-secondary animate-pulse" />
                  <span className="text-sm">Confirming transaction...</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Success Step */}
          {step === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-12 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 flex items-center justify-center">
                <Check className="w-12 h-12 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold mb-2">NFT Minted Successfully!</h2>
              <p className="text-muted-foreground mb-2">
                <span className="font-semibold">{nftData.name}</span> is now live on the marketplace
              </p>
              {previewUrl && (
                <img src={previewUrl} alt="Minted NFT" className="max-h-64 mx-auto my-6" />
              )}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => {
                    setStep("upload");
                    setFile(null);
                    setPreviewUrl("");
                    setNFTData({
                      name: "",
                      description: "",
                      price: "",
                      royalties: "5",
                      category: "Art"
                    });
                  }}
                  variant="outline"
                  className="border-border hover:bg-card"
                >
                  Mint Another
                </Button>
                <Button className="minimal-border bg-foreground hover:bg-foreground/90 text-background">
                  View on Marketplace
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Mint;
