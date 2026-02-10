import { useState } from "react";

export default function Series() {
  const [paused, setPaused] = useState(false);

  const movies = [
    {
      id: 1,
      title: "Money Heist",
      rating: 8.8,
      image: "src/assets/series8.webp",
      gif: "src/assets/Money.gif",
    },
    {
      id: 2,
      title: "Stranger Things",
      rating: 9.0,
      image: "src/assets/series1.jpg",
      gif: "src/assets/Stranger_things.gif",
    },
    {
      id: 3,
      title: "The Boys",
      rating: 8.7,
      image: "src/assets/series3.jpg",
      gif: "src/assets/the_boys.gif",
    },
    {
      id: 4,
      title: "Wednesday",
      rating: 8.2,
      image: "src/assets/series4.jpg",
      gif: "src/assets/wednesday.gif",
    },
    {
      id: 5,
      title: "Game of thrones",
      rating: 9.3,
      image: "src/assets/series2.jpg",
      gif: "src/assets/game_of_thrones.gif",
    },
    {
      id: 6,
      title: "Breaking Bad",
      rating: 8.4,
      image: "src/assets/series5.jpg",
      gif: "src/assets/Bad.gif",
    },
  ];

  const scrollingMovies = [...movies, ...movies];

  return (
    <section className="relative w-full overflow-hidden bg-[#0b0f19] py-2">
      {/* TITLE */}
      <h2 className="mb-4 pl-10 text-2xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 mix-blend-screen animate-pulse">
        Top Rated Movies
      </h2>

      {/* SCROLL CONTAINER */}
      <div className="relative w-full overflow-hidden p-14">
        <div
          className="flex w-max gap-10 px-10 animate-scroll"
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
