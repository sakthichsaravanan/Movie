import { useEffect, useState } from "react";

const movies = [
  {
    title: "Avatar: Fire and Ash",
    gif: "src/assets/avatar.gif",
  },
  {
    title: "Godzilla x Kong: The New Empire",
    gif: "src/assets/godzilla_2.gif",
  },
  {
    title: "Black Myth: Wukong",
    gif: "src/assets/blackmyth.gif",
  },
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {movies.map((movie, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* FULL WIDTH GIF */}
          <img
            src={movie.gif}
            alt={movie.title}
            className="w-full h-screen object-cover"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-top from-black/90 via-black/40 to-black/10" />

          {/* MOVIE TITLE – LEFT BOTTOM */}
          <div className="absolute bottom-10 left-10 z-10">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white text-shadow-lg text-shadow-red-800 mb-5">
              {movie.title}
            </h1>
            <span className="text-yellow-600 text-md  tracking-widest mt-3">
              TRENDING
            </span>
          </div>
        </div>
      ))}
    </section>
  );
};

export default HeroSlider;
