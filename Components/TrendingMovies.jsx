import { useState } from "react";

export default function TrendingMovies() {
  const [paused, setPaused] = useState(false);

  const movies = [
    {
      id: 1,
      title: "Godzilla x Kong",
      rating: 8.5,
      image: "src/assets/kong.jpg",
      gif: "src/assets/godzilla_2.gif",
    },
    {
      id: 2,
      title: "Pirates of Carebien",
      rating: 8.7,
      image: "src/assets/POC.jpeg",
      gif: "src/assets/poc.gif",
    },
    {
      id: 3,
      title: "Avatar",
      rating: 8.4,
      image: "src/assets/avatar.jpeg",
      gif: "src/assets/avatar.gif",
    },
    {
      id: 4,
      title: "Transformers",
      rating: 8.2,
      image: "src/assets/transformers.jpg",
      gif: "src/assets/transformers.gif",
    },
    {
      id: 5,
      title: "Rampage",
      rating: 8.3,
      image: "src/assets/hall1.webp",
      gif: "src/assets/Rampage.gif",
    },
    {
      id: 6,
      title: "Avengers",
      rating: 9.1,
      image: "src/assets/hall2.webp",
      gif: "src/assets/Avangers.gif",
    },
  ];

  const scrollingMovies = [...movies, ...movies];

  return (
    <section className="relative w-full overflow-hidden bg-[#0b0f19] py-0">
      {/* TITLE */}
      <h2 className="mb-4 text-center text-8xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 mix-blend-screen animate-pulse">
        Top Rated Movies
      </h2>

      {/* SCROLL CONTAINER */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex w-max gap-10 px-10 animate-scroll"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          <div className="grid grid-rows-1 grid-flow-col gap-10 p-14">
            {scrollingMovies.map((movie, index) => (
              <div
                key={index}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="group relative h-[420px] w-[320px] overflow-hidden rounded-3xl bg-black shadow-2xl
                           transition-transform duration-300 ease-out border-2 border-yellow-400 hover:scale-110 hover:border-none"
              >
                {/* IMAGE / GIF */}
              
                <div className="relative h-full w-full">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={movie.gif}
                    alt={`${movie.title} gif`}
                    className="relative inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                  {/* TEXT */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mix-blend-screen">
                      {movie.title}
                    </h3>
                    <p className=" my-2 text-yellow-400 text-sm">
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

      {/* SCROLL ANIMATION */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
