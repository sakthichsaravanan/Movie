import { FaGoogle } from "react-icons/fa";
import { motion, useMotionValue, useTransform } from "framer-motion";
import PosterCollage from "./PosterCollage";

export default function Signup({ onSuccess }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const bgX = useTransform(mouseX, [-100, 100], ["-2%", "2%"]);
  const bgY = useTransform(mouseY, [-100, 100], ["-2%", "2%"]);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-black"
      onMouseMove={(e) => {
        mouseX.set(e.clientX - window.innerWidth / 2);
        mouseY.set(e.clientY - window.innerHeight / 2);
      }}
    >
      {/* CINEMA CHAIRS PARALLAX */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-bottom scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
          x: bgX,
          y: bgY,
        }}
      >
        {/* IMPORTANT: lighter overlay so blur works */}
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      {/* POSTER COLLAGE */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <PosterCollage />
      </div>

      {/* SOFT DEPTH GRADIENT */}
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/10 via-transparent to-black/20" />

      {/* SIGNUP CARD */}
      <div className="relative z-30 flex min-h-screen items-center justify-center px-4">
        <div
          className="w-full max-w-md rounded-2xl
                     bg-white/1 backdrop-blur-xl
                     border border-white/2
                     shadow-[0_0_60px_rgba(0,0,0,0.7)]
                     p-8"
        >
          <h2 className="text-center text-3xl font-extrabold text-yellow-400 mb-2">
            CinemaVerse
          </h2>

          <p className="text-center text-gray-300 mb-8 text-sm">
            Step Into the World of Cinema
          </p>

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border-b-2 border-white/40
                       text-white placeholder-white/60 py-3 mb-6
                       focus:outline-none focus:border-yellow-400 transition"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-transparent border-b-2 border-white/40
                       text-white placeholder-white/60 py-3 mb-8
                       focus:outline-none focus:border-yellow-400 transition"
          />

          <button
            onClick={onSuccess}
            className="w-full rounded-xl bg-yellow-400 py-3
                       font-semibold text-black
                       hover:bg-black hover:text-yellow-400 transition mb-4"
          >
            Create Account
          </button>

          <div className="flex items-center gap-3 my-4">
            <span className="flex-1 h-px bg-white/20" />
            <span className="text-white/60 text-sm">OR</span>
            <span className="flex-1 h-px bg-white/20" />
          </div>

          <button
            onClick={onSuccess}
            className="w-full flex items-center justify-center gap-3
                       rounded-xl border border-white/30 py-3
                       text-white hover:bg-white/10 transition"
          >
            <FaGoogle />
            Continue with Google
          </button>

          <p className="text-xs text-center text-gray-400 mt-5">
            By signing up, you agree to our Terms & Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
