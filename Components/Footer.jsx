export default function Footer() {
  return (
    <footer className="relative w-full bg-[#06080f] text-gray-300">
      {/* TOP FOOTER */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-extrabold text-yellow-400">
            CineRate
          </h3>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Stream trending, top-rated, and exclusive movies anytime, anywhere.
            Experience cinema like never before.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="mb-4 text-lg font-semibold text-white">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-400 cursor-pointer">Home</li>
            <li className="hover:text-yellow-400 cursor-pointer">Trending</li>
            <li className="hover:text-yellow-400 cursor-pointer">Subscriptions</li>
            <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h4 className="mb-4 text-lg font-semibold text-white">
            Support
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-400 cursor-pointer">Help Center</li>
            <li className="hover:text-yellow-400 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-yellow-400 cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="mb-4 text-lg font-semibold text-white">
            Connect With Us
          </h4>
          <div className="flex gap-4 mt-10 ">
            <i className="fa-brands fa-instagram fa-xl hover:text-pink-500 hover:scale-110"></i>
            <i className="fa-brands fa-twitter fa-xl px-2 hover:text-cyan-600 hover:scale-110"></i>
            <i className="fa-brands fa-youtube fa-xl hover:text-orange-700 hover:scale-110"></i>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CineRate. All rights reserved.
      </div>
    </footer>
  );
}

/* SOCIAL ICON PLACEHOLDER */
function SocialIcon({ label }) {
  return (
    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-sm transition hover:bg-yellow-400 hover:text-black">
      {label[0]}
    </div>
  );
}
