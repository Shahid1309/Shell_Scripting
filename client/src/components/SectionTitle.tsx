import { motion } from "framer-motion";

interface SectionTitleProps {
  subtitle: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export default function SectionTitle({ subtitle, title, description, centered = true }: SectionTitleProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : "text-left"}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-2 block">
          {subtitle}
        </span>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
          {title}
        </h2>
        {description && (
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {description}
          </p>
        )}
        <div className={`mt-6 h-1 w-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full ${centered ? "mx-auto" : ""}`} />
      </motion.div>
    </div>
  );
}
