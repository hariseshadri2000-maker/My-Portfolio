import { motion } from "framer-motion";

function Contact() {
  return (
    <section id="contact" className="py-20 px-10 text-center">

      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Contact Me
      </h2>

      {/* CONTACT CARD */}
      <div className="bg-gradient-to-r from-cyan-800 to-blue-800 p-8 rounded-2xl shadow-xl max-w-2xl mx-auto">

        {/* HORIZONTAL ROW */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">

          {/* PHONE */}
          <div className="text-center md:text-left">
            <p className="text-white text-lg mb-2">
              📞 Phone
            </p>

            <a
              href="tel:+919876543210"
              className="text-xl font-bold text-white hover:underline"
            >
              +91 8883432867
            </a>
          </div>

          {/* DIVIDER (only desktop) */}
          <div className="hidden md:block h-10 border-l border-white/40"></div>

          {/* EMAIL */}
          <div className="text-center md:text-left">
            <p className="text-white text-lg mb-2">
              📧 Email
            </p>

            <a
              href="mailto:yourmail@gmail.com"
              className="text-xl font-bold text-white hover:underline"
            >
              hariseshadri2000@gmail.com
            </a>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;