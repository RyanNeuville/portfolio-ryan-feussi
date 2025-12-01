import { Binary, Github, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center bg-base-200  p-10 mb-10">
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
          <a>
            <Linkedin />
          </a>
          <a>
            <Github />
          </a>
          <a>
            <Youtube />
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
