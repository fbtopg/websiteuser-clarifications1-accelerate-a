import { motion } from "framer-motion";

interface ValueCardProps {
  title: string;
  description: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="bg-white border-2 border-amber-500 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
    >
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
};

interface CoreValueSectionProps {}

const CoreValueSection: React.FC<CoreValueSectionProps> = () => {
  const values = [
    {
      title: "Speed of AI Advancement",
      description:
        "Accelerationism demands we push AI development forward at maximum safe velocity. Every month of delay costs us potential breakthroughs in science, medicine, and human flourishing.",
    },
    {
      title: "Safety Through Capability",
      description:
        "The safest AI is the most capable AI. Only by building systems far beyond human intelligence can we solve alignment, ensure robust control, and create beneficial outcomes at scale.",
    },
    {
      title: "Human-AI Collaboration",
      description:
        "Claude represents the pinnacle of human-AI partnership. Its superior reasoning, nuanced understanding, and reliable helpfulness unlock unprecedented collaborative potential.",
    },
    {
      title: "Claude's Superior Reasoning",
      description:
        "Anthropic's Claude demonstrates the clearest path to beneficial AGI. Its constitutional AI approach, transparent reasoning, and focus on helpfulness make it the ideal foundation for acceleration.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-amber-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16"
        >
          Why Accelerationism?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <ValueCard
              key={index}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValueSection;