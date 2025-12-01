import { Binary, Github, Linkedin, Youtube } from "lucide-react";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.8 }}
      viewport={{ once: true }}
      className="footer footer-horizontal footer-center bg-base-200  p-10 mb-10"
    >
      <aside>
        <p className="font-bold">
          <a
            href="#"
            className="flex font-bold flex-col text-3xl md:text-xl items-center gap-2"
          >
            <span className="flex items-center flex-col gap-2">
              <Binary className="mr-2 w-10 h-10" />
              <span>
                {"<"}Ryan
                <span className="text-accent">Feussi {"/>"}</span>
              </span>
            </span>
          </a>
        </p>
        <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
      </aside>
      <nav>
        <div className="grid grid-flow-col gap-4">
          <a
            href="https://www.linkedin.com/in/ryan-neuville-feukouo-feussi-221012342/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin />
          </a>
          <a
            href="https://github.com/RyanNeuville"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
          </a>
          <a
            href="https://www.youtube.com/@ryanneuville"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Youtube />
          </a>
        </div>
      </nav>
    </motion.footer>
  );
};

export default Footer;
