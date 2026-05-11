import { motion } from "framer-motion";

const projects = [
  {
    title: "Netflix Clone",
    desc: "React + Firebase.js app",
  },
  {
    title: "Portfolio Website",
    desc: "My personal portfolio using React",
  },
  {
    title: "Spotify Clone",
    desc: "React + Tailwind Css",
  },
  {
    title: "Cricket ScoreBoard",
    desc: "JavaScript",
  },
  {
    title: "Toggle Theme",
    desc: "JavaScript",
  },
];

function Projects() {
  return (
     <section id="projects" className="py-20 px-10">
      <h2 className="text-4xl font-bold text-cyan-400 text-center mb-10">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 p-6 rounded-2xl shadow-lg"
          >

            <h3 className="text-2xl font-bold text-white">
              {project.title}
            </h3>

            <p className="text-gray-300 mt-3">
              {project.desc}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Projects;