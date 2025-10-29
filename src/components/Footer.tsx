import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Twitter, Github, MessageCircle } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    Product: [
      { name: "Marketplace", path: "/marketplace" },
      { name: "Dashboard", path: "/dashboard" },
      { name: "Mint NFT", path: "/mint" },
    ],
    Resources: [
      { name: "Documentation", path: "#" },
      { name: "API", path: "#" },
      { name: "Support", path: "#" },
    ],
    Company: [
      { name: "About", path: "#" },
      { name: "Blog", path: "#" },
      { name: "Careers", path: "#" },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: MessageCircle, href: "#", label: "Discord" },
  ];

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-2xl font-bold text-gradient mb-4">x402 NFTs</div>
            <p className="text-muted-foreground text-sm">
              The world's first payment-native NFT protocol. Every NFT powered by 402.
            </p>
            <div className="flex gap-4 mt-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 x402 NFTs. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
