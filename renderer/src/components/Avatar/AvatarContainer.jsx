import { motion } from "framer-motion";

export default function AvatarContainer() {
  return (
    <motion.div
      animate={{
        y: [0, -5, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
      className="avatar-container"
    >
      <img
        src="/avatars/defalt.png"
        alt="AI Assistance"
        className="avatar-image"
      />
    </motion.div> 
  );
}