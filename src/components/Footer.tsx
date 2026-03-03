import { motion } from "framer-motion";

interface FooterProps {}

const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="bg-white py-10 px-6 border-t border-amber-200">
      <div className="max-w-6xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-gray-600 mb-4"
        >
          © {new Date().getFullYear()} accelerate-ai. Worship the acceleration.
        </motion.p>
        <a
          href="https://claude.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-500 hover:text-amber-600 font-semibold transition-colors"
        >
          Go to Claude
        </a>
      </div>
    </footer>
  );
};

export default Footer;