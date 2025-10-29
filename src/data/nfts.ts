import portrait1 from "@/assets/nfts/portrait-1.jpg";
import landscape1 from "@/assets/nfts/landscape-1.jpg";
import abstract1 from "@/assets/nfts/abstract-1.jpg";
import sports1 from "@/assets/nfts/sports-1.jpg";
import streetArt1 from "@/assets/nfts/street-art-1.jpg";
import fashion1 from "@/assets/nfts/fashion-1.jpg";
import wildlife1 from "@/assets/nfts/wildlife-1.jpg";
import architecture1 from "@/assets/nfts/architecture-1.jpg";
import portrait2 from "@/assets/nfts/portrait-2.jpg";
import food1 from "@/assets/nfts/food-1.jpg";
import automotive1 from "@/assets/nfts/automotive-1.jpg";
import digital1 from "@/assets/nfts/digital-1.jpg";
import music1 from "@/assets/nfts/music-1.jpg";
import macro1 from "@/assets/nfts/macro-1.jpg";
import travel1 from "@/assets/nfts/travel-1.jpg";
import portrait3 from "@/assets/nfts/portrait-3.jpg";

export interface NFT {
  id: string;
  image: string;
  title: string;
  creator: string;
  price: string;
  likes: number;
  category: string;
}

export const nfts: NFT[] = [
  { id: "1", image: portrait1, title: "Urban Portrait #1", creator: "Sarah Chen", price: "2.5", likes: 342, category: "Photography" },
  { id: "2", image: landscape1, title: "Misty Mountains", creator: "Alex Rivers", price: "4.2", likes: 589, category: "Photography" },
  { id: "3", image: abstract1, title: "Geometric Harmony", creator: "Marcus Webb", price: "1.8", likes: 234, category: "Art" },
  { id: "4", image: sports1, title: "Game Winner", creator: "Jordan Miles", price: "6.5", likes: 892, category: "Sports" },
  { id: "5", image: streetArt1, title: "City Walls", creator: "Nina Torres", price: "3.1", likes: 456, category: "Street Art" },
  { id: "6", image: fashion1, title: "Elegance", creator: "Zara Kim", price: "5.8", likes: 723, category: "Fashion" },
  { id: "7", image: wildlife1, title: "King of Savannah", creator: "David Hunt", price: "7.2", likes: 1034, category: "Wildlife" },
  { id: "8", image: architecture1, title: "Modern Lines", creator: "Emma Stone", price: "3.9", likes: 512, category: "Architecture" },
  { id: "9", image: portrait2, title: "Thoughtful Gaze", creator: "Chris Morgan", price: "2.1", likes: 298, category: "Photography" },
  { id: "10", image: food1, title: "Culinary Art #4", creator: "Chef Andre", price: "1.5", likes: 187, category: "Food" },
  { id: "11", image: automotive1, title: "Classic Beauty", creator: "Mike Turner", price: "8.9", likes: 945, category: "Automotive" },
  { id: "12", image: digital1, title: "Digital Minimalism", creator: "Luna Park", price: "2.7", likes: 423, category: "Art" },
  { id: "13", image: music1, title: "Live Energy", creator: "Sam Rivera", price: "4.4", likes: 667, category: "Music" },
  { id: "14", image: macro1, title: "Nature's Details", creator: "Elena Woods", price: "1.9", likes: 321, category: "Photography" },
  { id: "15", image: travel1, title: "City Lights", creator: "Tom Harrison", price: "5.2", likes: 789, category: "Travel" },
  { id: "16", image: portrait3, title: "Life Stories", creator: "Anna Martinez", price: "6.8", likes: 1123, category: "Photography" },
  { id: "17", image: landscape1, title: "Dawn Breaks", creator: "Alex Rivers", price: "3.8", likes: 534, category: "Photography" },
  { id: "18", image: portrait1, title: "Urban Portrait #2", creator: "Sarah Chen", price: "2.3", likes: 289, category: "Photography" },
  { id: "19", image: abstract1, title: "Color Theory", creator: "Marcus Webb", price: "2.1", likes: 367, category: "Art" },
  { id: "20", image: sports1, title: "Athletic Motion", creator: "Jordan Miles", price: "5.9", likes: 712, category: "Sports" },
];
