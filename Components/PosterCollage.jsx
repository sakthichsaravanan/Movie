import { motion } from "framer-motion";

const posters = [
  {
    src: "src/assets/Sign4.png",
    top: "15%",
    left: "5%",
    size: "w-44",
  },
  {
    src: "src/assets/Sign1.png",
    top: "45%",
    left: "22%",
    size: "w-48",
  },
    {
    src: "src/assets/Sign3.png",
    top: "75%",
    left: "6%",
    size: "w-48",
  },
  {
    src: "src/assets/Sign5.png",
    top: "45%",
    left: "70%",
    size: "w-44",
  },
  // 🔥 NEW TOP-RIGHT POSTER
  {
    src: "src/assets/Sign6.png",
    top: "12%",
    left: "78%",
    size: "w-52",
  },
    {
    src: "src/assets/Sign2.png",
    top: "75%",
    left: "82%",
    size: "w-52",
  },
];

export default function PosterCollage() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {posters.map((poster, i) => (
        <motion.img
          key={i}
          src={poster.src}
          alt="movie poster"
          className={`absolute ${poster.size} rounded-xl
                      opacity-30 shadow-2xl`}
          style={{
            top: poster.top,
            left: poster.left,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [-1, 1, -1],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
