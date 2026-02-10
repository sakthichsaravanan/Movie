import { motion, useMotionValue, useTransform } from "framer-motion";

export default function ChairsParallax() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useTransform(mouseX, [-100, 100], ["-2%", "2%"]);
  const y = useTransform(mouseY, [-100, 100], ["-2%", "2%"]);

  return (
    <motion.div
      className="absolute inset-0 z-0 bg-cover bg-bottom"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c')",
        x,
        y,
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.width / 2);
        mouseY.set(e.clientY - rect.height / 2);
      }}
    >
      {/* Dark overlay for cinematic depth */}
      <div className="absolute inset-0 bg-black/80" />
    </motion.div>
  );
}
