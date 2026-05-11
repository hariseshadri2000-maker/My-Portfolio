import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import myPhoto from "../assets/WhatsApp Image 2026-05-06 at 5.31.54 PM.jpeg";

function Hero() {

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-10"
    >

      {/* LEFT SIDE - TEXT */}
      <div className="text-center md:text-left max-w-xl">

        <motion.h1 variants={item} className="text-5xl font-bold">
          Hi, I'm Hariseshadri 👋
        </motion.h1>

        <motion.div variants={item} className="text-2xl mt-4 text-cyan-400">
          <TypeAnimation
            sequence={[
              "React Developer",
              2000,
              "Frontend Developer",
              2000,
              "UI Designer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        <motion.p variants={item} className="mt-6 text-gray-300">
          I build modern and responsive web applications using React and Tailwind CSS.
        </motion.p>

        <motion.div variants={item} className="flex gap-5 mt-6 justify-center md:justify-start">

          <button className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-bold">
            Hire Me
          </button>

          <button className="border border-cyan-400 px-6 py-3 rounded-xl">
            Resume
          </button>

        </motion.div>

        <motion.div variants={item} className="flex gap-6 mt-6 text-3xl justify-center md:justify-start">

          <FaGithub className="cursor-pointer hover:scale-110 transition" />
          <FaLinkedin className="cursor-pointer hover:scale-110 transition" />

        </motion.div>

      </div>

      {/* RIGHT SIDE - IMAGE */}
      <motion.div variants={item}>

        <motion.img
          src={myPhoto}
          alt="profile"
          className="w-30 h-30 md:w-72 md:h-72 rounded-full object-cover border-4 border-cyan-400 shadow-lg"
          whileHover={{ scale: 1.05 }}
        />

      </motion.div>

    </motion.section>
  );
}

export default Hero;