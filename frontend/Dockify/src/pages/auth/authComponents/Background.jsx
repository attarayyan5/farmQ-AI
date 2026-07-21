import { motion } from "framer-motion";

export default function Background() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-green-200/40 blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-lime-200/40 blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-1/3 left-1/2 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl"
      />
    </>
  );
}