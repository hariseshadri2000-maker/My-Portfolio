import { motion } from "framer-motion";

function ResumeButton() {
  return (
    <motion.a
      href="/resume.pdf"
      download
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      style={{
        padding: "12px 20px",
        borderRadius: "10px",
        background: "#4f46e5",
        color: "white",
        textDecoration: "none",
        display: "inline-block"
      }}
    >
      Download Resume 📄
    </motion.a>
  );
}

export default ResumeButton;