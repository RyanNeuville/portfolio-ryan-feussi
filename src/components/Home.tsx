import { Mail } from "lucide-react";
import image from "../assets/img.png";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10">
      <div className="w-full h-[350px] overflow-hidden absolute">
        <motion.img
          src="src/assets/techno/react.png"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="floating-icon absolute w-12 top-[20%] left-[10%]"
        />

        <motion.img
          src="src/assets/techno/postgresql.svg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="floating-icon absolute w-10 top-[40%] left-[70%] rotate-2 animate-spin animation-delay-500"
        />

        <motion.img
          src="src/assets/techno/docker.svg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="floating-icon absolute w-12 top-[70%] left-[30%] animation-delay-2000"
        />

        <motion.img
          src="src/assets/techno/github.png"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="floating-icon absolute w-10 top-[50%] left-[85%] animation-delay-500"
        />

        <motion.img
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          src="src/assets/techno/tailwind.png"
          className="floating-icon absolute w-10 top-[10%] left-[50%] animation-delay-1000"
        />

        <motion.img
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8 }}
          viewport={{ once: true }}
          src="src/assets/techno/linux.png"
          className="floating-icon absolute w-12 top-[65%] left-[5%] animation-delay-2000"
        />
      </div>

      <motion.div
        className="flex flex-col justify-end"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-center md:text-left">
          Bonjour , je suis{" "}
          <span>
            {"<"}Ryan<span className="text-accent">Feussi{" />"}</span>
          </span>
        </h1>
        <p className="my-4 text-md text-center md:text-left">
          Je suis{" "}
          <span className="text-accent btn btn-ghost border-1 border-accent btn-sm bg-accent/10">
            Développeur FullStack Junior
          </span>{" "}
          et{" "}
          <span className="text-accent btn btn-ghost border-1 border-accent btn-sm bg-accent/10">
            Data Analyst
          </span>{" "}
          basé au Cameroun avec <span className="font-bold">1 ans</span>{" "}
          d'experience.
          <br />
          Je conçois des applications modernes, performantes et centrées
          utilisateur.
          <br />
          <span className="text-accent btn btn-ghost border-1 border-accent btn-sm bg-accent/10">
            Ma vision
          </span>{" "}
          : apprendre chaque jour, construire des projets concrets et utiliser
          la tech pour résoudre des problèmes réels.
        </p>
        <a
          href="mailto:neuvilleryan123@gmail.com"
          className="btn btn-accent md:w-fit cursor-pointer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Mail className="w-5 h-5" />
          Contactez-moi
        </a>
      </motion.div>

      <motion.div
        className="md:ml-20 photo-wrapper"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.8 }}
        viewport={{ once: true }}
      >
        <img src={image} alt="" />
      </motion.div>
    </div>
  );
};

export default Home;
