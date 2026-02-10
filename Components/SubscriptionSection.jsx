import { useState } from "react";
import ElectricBorder from './ElectricBorder';

export default function SubscriptionSection() {
  const plans = [
    {
      title: "Weekly",
      price: "₹99",
      desc: "Perfect for short-term binge watching",
      highlight: false,
      img:"src/assets/black_film.png",
      border:"#7df9ff",
    },
    {
      title: "Monthly",
      price: "₹299",
      desc: "Best value for regular movie lovers",
      highlight: false,
      img:"src/assets/golden_film.png",
      border:"#F5E427",
    },
    {
      title: "Yearly",
      price: "₹1399",
      desc: "Ultimate access, maximum savings",
      highlight: false,
      img:"src/assets/silver_film.png",
      border:"#B80B0C",
    },
  ];

  return (
    <section className="relative w-full bg-[#0b0f19] py-28 overflow-hidden">
      {/* TITLE */}
      <h2 className="mb-16 text-center text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-white to-yellow-400">
        Choose Your Membership
      </h2>

      {/* CARDS */}
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        {plans.map((plan, index) => (
          <ElectricBorder
          color={plan.border}
          speed={1}
          chaos={0.5}
          thickness={4}
          style={{ borderRadius: 16 }}>
          <InteractiveCard key={index} plan={plan} />
          </ElectricBorder>
        ))}
      </div>
    </section>
  );
}

/* INTERACTIVE AI CARD */
function InteractiveCard({ plan }) {
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    setStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08)`,
    });
  };

  const reset = () => {
    setStyle({
      transform: "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)",
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className={`relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 text-white shadow-2xl transition-all duration-300 ${
        plan.highlight ? "ring-2 ring-yellow-400" : ""
      }`}
    >
      {/* GLOW */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-400/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />

      {/* CONTENT */}
      <img src={plan.img} className="w-auto h-60 mx-auto" alt="" />
      <h3 className="text-2xl font-bold">{plan.title}</h3>
      <p className="mt-2 text-gray-300">{plan.desc}</p>

      <div className="mt-6 text-5xl font-extrabold text-yellow-400">
        {plan.price}
      </div>

      <button className="mt-8 w-full rounded-xl bg-yellow-400 py-3 font-semibold text-black transition hover:bg-black hover:text-yellow-300">
        Get Started
      </button>

      {plan.highlight && (
        <span className="absolute -top-4 right-6 rounded-full bg-yellow-400 px-4 py-1 text-sm font-bold text-black">
          Most Popular 👑
        </span>
      )}
    </div>
  );
}
