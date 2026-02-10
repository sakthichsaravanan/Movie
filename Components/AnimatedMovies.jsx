import { useState } from "react";

export default function AnimatedMovies() {
  const [paused, setPaused] = useState(false);

  const movies = [
    {
      id: 1,
      title: "Vaaranasi",
      rating: 8.8,
      image: "src/assets/telugu3.jpg",
      gif: "src/assets/varanaasi.gif",
    },
    {
      id: 2,
      title: "Pushpa 2",
      rating: 8.7,
      image: "src/assets/telugu2.jpg",
      gif: "src/assets/pushpa.gif",
    },
    {
      id: 3,
      title: "Jana Nayagan",
      rating: 9.4,
      image: "src/assets/tamil6.jpg",
      gif: "src/assets/Jana_nayagan.gif",
    },
    {
      id: 4,
      title: "Virumandi",
      rating: 9.0,
      image: "src/assets/tamil5.webp",
      gif: "src/assets/virumandi.gif",
    },
    {
      id: 5,
      title: "Thalapathi",
      rating: 8.9,
      image: "src/assets/tamil3.jpg",
      gif: "src/assets/thalapathy.gif",
    },
    {
      id: 6,
      title: "Jai Bhim",
      rating: 8.8,
      image: "src/assets/tamil.jpg",
      gif: "src/assets/Jai.gif",
    },
     {
      id: 7,
      title: "Soorarai Pottru",
      rating: 8.7,
      image: "src/assets/tamil1.jpg",
      gif: "src/assets/Soorarai.gif",
    },
     {
      id: 8,
      title: "Tourist Family",
      rating: 8.6,
      image: "src/assets/tamil2.jpg",
      gif: "src/assets/tourist_family.gif",
    },
  ];

  const scrollingMovies = [...movies, ...movies];

  return (
    <section className="relative w-full overflow-hidden bg-[#0b0f19] ">
      {/* TITLE */}
      <h2 className="pl-10 my-4 text-2xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 mix-blend-screen animate-pulse">
        Tamil Movies
      </h2>

      {/* SCROLL CONTAINER */}
      <div className="relative w-full overflow-hidden p-14">
        <div
          className="flex w-max gap-10 px-10 animate-scroll-reverse"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          <div className="grid grid-rows-1 grid-flow-col gap-10 p-6">
            {scrollingMovies.map((movie, index) => (
              <div
                key={index}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="group relative h-[420px] w-[320px] overflow-hidden rounded-3xl bg-black shadow-2xl
                           transition-transform duration-300 ease-out border-2 border-yellow-400 hover:scale-110 hover:border-none"
              >
                <div className="relative h-full w-full ">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={movie.gif}
                    alt={`${movie.title} gif`}
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mix-blend-screen">
                      {movie.title}
                    </h3>
                    <p className="my-2 text-yellow-400 text-sm">
                      ⭐ {movie.rating}
                    </p>
                      <button className="text-yellow-400 p-2 rounded-lg border-2 border-yellow-400  hover:bg-yellow-400 hover:text-black transitionduration-300">watch now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REVERSE SCROLL ANIMATION */}
      <style>{`
        @keyframes scrollReverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-reverse {
          animation: scrollReverse 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
