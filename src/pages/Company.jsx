import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Company() {

  useEffect(() => {
    document.title = "Funngro | Hire Skilled Teen Freelancers";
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
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1>Hire Smart Teen Talent</h1>
        <p>Get real work done by trained Gen-Z freelancers.</p>
        <motion.button 
          className="cta"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          Hire Teen Talent
        </motion.button>
      </motion.section>

      <motion.section 
        className="grid"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.2 }
          }
        }}
      >
        {["Cost Effective", "Fresh Ideas", "Verified Teens"].map((item, i) => (
          <motion.div 
            className="card"
            key={i}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
          >
            <h3>{item}</h3>
            <p>High-quality results with modern thinking.</p>
          </motion.div>
        ))}
      </motion.section>

    </motion.div>
  );
}
