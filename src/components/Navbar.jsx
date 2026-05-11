import { motion } from "framer-motion";

function Navbar() {
  return (
    <nav className="flex justify-between p-5 bg-slate-900 text-white">

      {/* LEFT SIDE LOGO */}
      <h1 className="text-2xl font-bold text-cyan-400">
        My Portfolio
      </h1>

      {/* RIGHT SIDE LINKS */}
      <div className="flex gap-6">

        <a href="#about" className="hover:text-cyan-400 cursor-pointer">
          About
        </a>

        <a href="#projects" className="hover:text-cyan-400 cursor-pointer">
          Projects
        </a>

        <a href="#contact" className="hover:text-cyan-400 cursor-pointer">
          Contact
        </a>

      </div>

    </nav>
  );
}

export default Navbar;