import { motion } from "framer-motion";


    
      // Inside ResumeButton.jsx
const ResumeButton = () => {
  return (
    <div className="flex justify-center w-full py-10"> 
      <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg flex items-center gap-2">
        Download Resume 📄
      </button>
    </div>
  );
};

export default ResumeButton;
    