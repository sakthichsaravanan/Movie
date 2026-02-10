import { useState } from "react";
import profileIcon from "../assets/Profile.jpg"; // add your profile logo here

/* ✅ YOUR JSON DATA */
const moviesData = [
 {
      id: 1,
      title: "Vaaranasi",
      image: "src/assets/telugu3.jpg",
    },
    {
      id: 2,
      title: "Pushpa 2",
      image: "src/assets/telugu2.jpg",
    },
    {
      id: 3,
      title: "Jana Nayagan",
      image: "src/assets/tamil6.jpg",
    },
    {
      id: 4,
      title: "Virumandi",
      image: "src/assets/tamil5.webp",
    },
    {
      id: 5,
      title: "Thalapathi",
      image: "src/assets/tamil3.jpg",
    },
    {
      id: 6,
      title: "Jai Bhim",
      image: "src/assets/tamil.jpg",
    },
     {
      id: 7,
      title: "Soorarai Pottru",
      image: "src/assets/tamil1.jpg",
    },
     {
      id: 8,
      title: "Tourist Family",
      image: "src/assets/tamil2.jpg",
    },
        {
      id: 9,
      title: "Godzilla x Kong",
      image: "src/assets/kong.jpg",
    },
    {
      id: 10,
      title: "Pirates of Carebien",
      image: "src/assets/POC.jpeg",
    },
    {
      id: 11,
      title: "Avatar",
      image: "src/assets/avatar.jpeg",
    },
    {
      id: 12,
      title: "Transformers",
      image: "src/assets/transformers.jpg",
    },
    {
      id: 13,
      title: "Rampage",
      image: "src/assets/hall1.webp",
    },
    {
      id: 14,
      title: "Avengers",
      image: "src/assets/hall2.webp",
    },
    {
      id: 15,
      title: "Money Heist",
      rating: 8.8,
      image: "src/assets/series8.webp",
      gif: "src/assets/.gif",
    },
    {
      id: 16,
      title: "Stranger Things",
      image: "src/assets/series1.jpg",
      gif: "src/assets/stanger_things.gif",
    },
    {
      id: 17,
      title: "The Boys",
      image: "src/assets/series3.jpg",
    },
    {
      id: 18,
      title: "Wednesday",
      rating: 8.2,
      image: "src/assets/series4.jpg",
      gif: "/movies/inception.gif",
    },
    {
      id: 19,
      title: "Game of thrones",
      rating: 9.3,
      image: "src/assets/series2.jpg",
      gif: "/movies/interstellar.gif",
    },
    {
      id: 20,
      title: "Breaking Bad",
      rating: 8.4,
      image: "src/assets/series5.jpg",
      gif: "/movies/avatar.gif",
    },
     {
      id: 21,
      title: "Solo leveling",
      rating: 8.5,
      image: "src/assets/anime7.webp",
      gif: "/",
    },
    {
      id: 22,
      title: "Naruto",
      rating: 9.0,
      image: "src/assets/anime3.webp",
      gif: "/",
    },
    {
      id: 23,
      title: "One piece",
      rating: 8.8,
      image: "src/assets/anime4.jpg",
      gif: "/movies/deadpool.gif",
    },
    {
      id: 24,
      title: "Attack on Titan",
      rating: 9.2,
      image: "src/assets/anime5.jpg",
      gif: "/movies/inception.gif",
    },
    {
      id: 25,
      title: "Jujutsu kaisen",
      rating: 8.7,
      image: "src/assets/anime6.jpg",
      gif: "/movies/interstellar.gif",
    },
    {
      id: 26,
      title: "Dragon Ball",
      rating: 8.8,
      image: "src/assets/anime8.jpg",
      gif: "/movies/avatar.gif",
    },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [showSignup, setShowSignup] = useState(false); // 🔑 signup modal toggle

  /* 🔍 FILTER LOGIC */
  const filteredMovies =
    query.length > 0
      ? moviesData.filter((movie) =>
          movie.title.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* LOGO */}
          <div className="text-2xl font-extrabold tracking-wide text-white">
            Cine<span className="text-yellow-400">Rate</span>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 text-sm text-white/80 ">
            <a className="hover:text-yellow-400" href="#trending">Movies</a>
            <a className="hover:text-yellow-400" href="#top-rated">Web Series</a>
            <a className="hover:text-yellow-400" href="#reviews">Reviews</a>

            {/* SEARCH ICON */}
            <button onClick={() => setShowSearch(!showSearch)}>
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>

            <a
              href="#rate"
              className="px-4 py-2 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-black hover:text-yellow-400"
            >
              Rate a Movie
            </a>

            {/* PROFILE ICON */}
            <img
              src={profileIcon}
              alt="Profile"
              className="w-8 h-8 rounded-full cursor-pointer hover:scale-110 transition"
              onClick={() => setShowSignup(true)}
            />
          </div>

          {/* MOBILE */}
          <div className="flex items-center gap-4 md:hidden">
            <button onClick={() => setShowSearch(!showSearch)}>
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
            <button onClick={() => setOpen(!open)}>☰</button>
          </div>
        </div>

        {/* SEARCH BAR */}
        <div
          className={`relative overflow-hidden transition-all duration-300 ${
            showSearch ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 pb-4">
            <input
              type="text"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl bg-white/10 px-4 py-3 text-white outline-none
                         placeholder:text-gray-400 focus:ring-2 focus:ring-yellow-400"
            />

            {/* 🔽 SUGGESTIONS */}
            {filteredMovies.length > 0 && (
              <div className="mt-3 max-h-64 overflow-y-auto rounded-xl bg-black/90 border border-white/10">
                {filteredMovies.map((movie) => (
                  <div
                    key={movie.id}
                    onClick={() => setQuery(movie.title)}
                    className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-white/10 transition"
                  >
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="h-12 w-10 rounded-md object-cover"
                    />
                    <span className="text-white">{movie.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden px-6 pb-6 space-y-4 bg-black/70">
            <a href="#trending" className="block text-white/80">
              Trending
            </a>
            <a href="#top-rated" className="block text-white/80">
              Top Rated
            </a>
            <a href="#reviews" className="block text-white/80">
              Reviews
            </a>
          </div>
        )}
      </nav>

      {/* SIGNUP MODAL */}
      {showSignup && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-yellow/70 rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-2xl text-yellow-600 font-bold mb-5 ml-25" >Create Account</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="User Name"
                className="w-full px-4 py-2 border rounded-md text-white shadow-md shadow-amber-600 border-amber-400"
              />
              <input
                type="email"
                placeholder="Email ID"
                className="w-full px-4 py-2 border rounded-md text-white shadow-md shadow-amber-600 border-amber-400"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-md text-white shadow-md shadow-amber-600 border-amber-400"
              />
              <button className="w-full py-2 bg-yellow-600 text-white hover:bg-black hover:text-yellow-400 rounded-md">
                Sign Up
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-yellow-600">Or sign up with</p>
              <div className="flex justify-center gap-6 mt-2">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
                  alt="Google"
                  className="w-8 cursor-pointer hover:scale-110 transition shadow-md m-1 shadow-amber-500"
                />
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                  alt="Facebook"
                  className="w-8 cursor-pointer hover:scale-110 transition shadow-md m-1 shadow-amber-500"
                />
              </div>
            </div>

            <button
              onClick={() => setShowSignup(false)}
              className="mt-6 w-full py-2 text-gray-300 bg-yellow-600  hover:bg-black hover:text-yellow-400 rounded-md"
            >
              Logout
            </button>
            
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;