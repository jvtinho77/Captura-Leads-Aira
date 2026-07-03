import { motion } from "framer-motion";

export default function StepShell({ children, className = "" }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 sm:px-6 ${className}`}
    >
      {children}
    </motion.section>
  );
}
