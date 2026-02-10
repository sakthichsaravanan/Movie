import { useState } from "react";


export default function Anime() {
  const [paused, setPaused] = useState(false);

  const movies = [
    {
      id: 1,
      title: "Solo leveling",
      rating: 8.5,
      image: "src/assets/anime7.webp",
      gif: "src/assets/solo_leveling.gif",
    },
    {
      id: 2,
      title: "Naruto",
      rating: 9.0,
      image: "src/assets/anime3.webp",
      gif: "src/assets/naruto.gif",
    },
    {
      id: 3,
      title: "One piece",
      rating: 8.8,
      image: "src/assets/anime4.jpg",
      gif: "src/assets/one_piece.gif",
    },
    {
      id: 4,
      title: "Attack on Titan",
      rating: 9.2,
      image: "src/assets/anime5.jpg",
      gif: "src/assets/Aot.gif",
    },
    {
      id: 5,
      title: "Jujutsu kaisen",
      rating: 8.7,
      image: "src/assets/anime6.jpg",
      gif: "src/assets/Jujutsu_Kaisen.gif",
    },
    {
      id: 6,
      title: "Dragon Ball",
      rating: 8.8,
      image: "src/assets/anime8.jpg",
      gif: "src/assets/dragonball.gif",
    },
  ];

  const scrollingMovies = [...movies, ...movies];

  return (
    <section className="relative w-full overflow-hidden bg-[#0b0f19] py-2">
      {/* TITLE */}
      <h2 className="my-4 pl-10 text-2xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 mix-blend-screen animate-pulse">
        Anime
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
                <div className="relative h-full w-full">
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

    </section>
  );
}
