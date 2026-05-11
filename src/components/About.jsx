import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="py-24 px-10"
    >
         <section id="about" className="py-20 px-10">
      <h2 className="text-4xl font-bold text-cyan-400">
        About Me
      </h2>

      <p className="mt-6 text-gray-300 max-w-3xl">
        I'm a passionate React developer
        focused on building beautiful and
        performant web applications.
      </p>
      </section>
    </motion.section>
  );
}

export default About;