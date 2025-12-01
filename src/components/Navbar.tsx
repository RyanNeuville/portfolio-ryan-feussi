import {
  ArrowBigUp,
  Binary,
  BriefcaseBusiness,
  CurlyBraces,
  Github,
  Home,
  Info,
  Linkedin,
  Mail,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
const Navbar = () => {
  return (
    <div
      className="flex justify-center md:justify-between items-start p-4"
      id="Home"
    >
      <motion.div
        className="flex items-center gap-2 flex-col"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <a
          href="#Home"
          className="flex font-bold text-3xl md:text-xl items-center flex-col gap-2"
        >
          <span className="flex items-center">
            <Binary className="mr-2" />
            {"<"}Ryan
            <span className="text-accent">Feussi {"/>"}</span>
          </span>
        </a>
        <ul className="flex items-center gap-1 ml-2">
          <li className="hover:text-accent hover:border-dashed hover:border-accent btn btn-ghost">
            <a
              href="https://www.linkedin.com/in/ryan-neuville-feukouo-feussi-221012342/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
            </a>
          </li>
          <li className="hover:text-accent hover:border-dashed hover:border-accent btn btn-ghost">
            <a
              href="https://github.com/RyanNeuville"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github />
            </a>
          </li>
          <li className="hover:text-accent hover:border-dashed hover:border-accent btn btn-ghost">
            <a
              href="https://www.youtube.com/@ryanneuville"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube />
            </a>
          </li>
        </ul>
      </motion.div>
      <motion.ul
        className="hidden md:flex space-x-2"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <li>
          <a
            href="#Home"
            className="btn btn-ghost hover:bg-accent hover:text-black"
          >
            Accueil
          </a>
        </li>
        <li>
          <a
            href="#About"
            className="btn btn-ghost hover:bg-accent hover:text-black"
          >
            APropos
          </a>
        </li>
        <li>
          <a
            href="#Experiences"
            className="btn btn-ghost hover:bg-accent hover:text-black"
          >
            Experiences
          </a>
        </li>
        <li>
          <a
            href="#Projects"
            className="btn btn-ghost hover:bg-accent hover:text-black"
          >
            Projets
          </a>
        </li>
        <li>
          <a
            href="mailto:neuvilleryan123@gmail.com"
            className="btn btn-ghost hover:bg-accent hover:text-black tooltip"
            data-tip="Contactez-moi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Mail className="w-5 h-5" />
          </a>
        </li>
      </motion.ul>

      {/* navbar mobile  */}
      <motion.div
        className="md:hidden fixed bottom-0 z-50"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <ul className="flex w-full bg-base-300 px-2 py-2 rounded-tl-3xl rounded-tr-3xl border">
          <li>
            <a
              href="#Home"
              className="btn btn-ghost hover:bg-accent hover:text-black tooltip"
              data-tip="Accueil"
            >
              <Home />
            </a>
          </li>
          <li>
            <a
              href="#About"
              className="btn btn-ghost hover:bg-accent hover:text-black tooltip"
              data-tip="A Propos"
            >
              <Info />
            </a>
          </li>
          <li>
            <a
              href="#Experiences"
              className="btn btn-ghost hover:bg-accent hover:text-black tooltip"
              data-tip="Experiences"
            >
              <BriefcaseBusiness />
            </a>
          </li>
          <li>
            <a
              href="#Projects"
              className="btn btn-ghost hover:bg-accent hover:text-black tooltip"
              data-tip="Projets"
            >
              <CurlyBraces />
            </a>
          </li>
          <li>
            <a
              href="mailto:neuvilleryan123@gmail.com"
              className="btn btn-ghost hover:bg-accent hover:text-black tooltip"
              data-tip="Contactez-moi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail className="w-5 h-5" />
            </a>
          </li>
        </ul>
      </motion.div>

      <a
        href="#Home"
        className="fixed bottom-5 hidden md:block right-5 z-50 bg-base-300 text-accent border-accent border p-2 rounded-full hover:bg-accent hover:text-base-300"
      >
        <ArrowBigUp />
      </a>
    </div>
  );
};

export default Navbar;
