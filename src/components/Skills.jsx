import { motion } from "framer-motion";

const skills = [
  "React",
  "JavaScript",
  "Tailwind",
  "Firebase",
  "Node.js",
];

function Skills() {
  return (
    <section className="py-20 px-10">

      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Skills
      </h2>

      <div className="flex flex-wrap gap-5">

        {skills.map((skill, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            className="bg-slate-800 px-6 py-3 rounded-xl"
          >
            {skill}
          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Skills;