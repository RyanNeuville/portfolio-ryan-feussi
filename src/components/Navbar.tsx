import {
  Backpack,
  Binary,
  BriefcaseBusiness,
  CurlyBraces,
  Github,
  Home,
  Info,
  Linkedin,
  Youtube,
} from "lucide-react";

const Navbar = () => {
  return (
    <div
      className="flex justify-center md:justify-between items-start p-4"
      id="Home"
    >
      <div className="flex items-center gap-2 flex-col">
        <a
          href="#"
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
            <a href="#" target="_blank" rel="noopener noreferrer">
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
      </div>
      <ul className="hidden md:flex space-x-4">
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
      </ul>

      {/* navbar mobile  */}
      <div className="md:hidden fixed bottom-0 z-50">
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
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
