import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Teen() {

  useEffect(() => {
    document.title = "Funngro for Teens | Learn & Earn";
  }, []);

  return (
    <motion.div 
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >

      <motion.section 
        className="hero"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h1>Learn Skills. Do Projects. Get Paid.</h1>
        <p>Your talent deserves real rewards.</p>

        <motion.button 
          className="cta"
          whileHover={{ scale: 1.1, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Earning
        </motion.button>
      </motion.section>

      <motion.section className="grid">
        {["Earn Money", "Learn Skills", "Build Portfolio"].map((item, i) => (
          <motion.div
            key={i}
            className="card"
            whileHover={{ rotate: 1 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <h3>{item}</h3>
            <p>Designed for students and teens.</p>
          </motion.div>
        ))}
      </motion.section>

    </motion.div>
  );
}
