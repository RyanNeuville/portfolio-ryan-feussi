import Title from "./Title";

import imgCSS from "../assets/techno/css.png";
import imgJS from "../assets/techno/js.png";
import imgREACT from "../assets/techno/react.png";
import imgHTML from "../assets/techno/html.png";
import imgNEXT from "../assets/techno/next-js.webp";
import imgNODE from "../assets/techno/node-js.png";
import imgTAILWIND from "../assets/techno/tailwind.png";
import imgPYTHON from "../assets/techno/python.jpeg";
import imgSPRING from "../assets/techno/springboot.webp";
import imgFigma from "../assets/techno/figma.png";
import imgGit from "../assets/techno/git.png";
import imgPhp from "../assets/techno/php.png";

import freelancer from "../assets/companies/freelancer.png";
import kozao from "../assets/companies/kozao.jpeg";
import cij from "../assets/companies/cij.jpeg";
import { motion } from "motion/react";

const skills = [
  { id: 1, name: "HTML", image: imgHTML },
  { id: 2, name: "CSS", image: imgCSS },

  { id: 6, name: "Tailwind CSS", image: imgTAILWIND },
  { id: 3, name: "JavaScript", image: imgJS },

  { id: 13, name: "PHP", image: imgPhp },
  { id: 4, name: "React", image: imgREACT },

  { id: 8, name: "Next.js", image: imgNEXT },
  { id: 5, name: "Node.js", image: imgNODE },
  { id: 7, name: "Python", image: imgPYTHON },
  { id: 10, name: "Springboot", image: imgSPRING },
  { id: 11, name: "Figma", image: imgFigma },
  { id: 12, name: "Git", image: imgGit },
];

const experiences = [
  {
    id: 1,
    role: "Freelancer",
    company: "CodexMakers",
    period: "Sep 2025 - Présent",
    description: [
      "Développement de nouvelles applications pour des clients et particuliers.",
      "Formation et accompagnement des clients pour le developpement de leurs applications.",
    ],
    image: freelancer,
  },
  {
    id: 2,
    role: "Developpeur Fullstack ~ stagiaire",
    company: "Kozao Africa",
    period: "Juin 2025 - Septembre 2025",
    description: [
      "Création d'un porlet de demande de conge.",
      "Mise en place complete d'un intranet collaboratif ~ exo platform.",
    ],
    image: kozao,
  },
  {
    id: 3,
    role: "Developpeur ~ stagiaire",
    company: "Cij",
    period: "Juillet 2024 - Septembre 2024",
    description: [
      "Développement d'une application de gestion de stagiaires.",
      "Expression des besoins, Analyse, conception et implementation du projet de A a Z",
    ],
    image: cij,
  },
];

const Experiences = () => {
  return (
    <div id="Experiences">
      <Title title="Mes Experiences" />
      <div className="flex flex-col-reverse md:flex-row">
        <div className="flex flex-wrap gap-4 justify-center w-full items-center md:w-1/3 mt-4 md:mt-0">
          {skills.map((skill) => (
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8 }}
              viewport={{ once: true }}
              key={skill.id}
              className="flex justify-center items-center flex-col"
            >
              <div className="w-25 h-25 p-2 rounded-full border-2 border-accent">
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="object-cover rounded-full h-full w-full"
                />
              </div>
              <span className="mt-2 text-sm">{skill.name}</span>
            </motion.div>
          ))}
        </div>
        <div className="md:ml-4 flex flex-col space-y-4">
          {experiences.map((experience) => (
            <motion.div
              className="flex flex-col bg-base-200 p-5 rounded-xl gap-2 shadow-lg"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.8 }}
              viewport={{ once: true }}
            >
              <div key={experience.id} className="flex items-center gap-3">
                <img
                  src={experience.image}
                  alt={experience.company}
                  className="object-cover h-14 w-14 rounded-full"
                />
                <div>
                  <h1 className="text-xl text-accent font-bold">
                    {experience.role} , {experience.company}
                  </h1>
                  <span className="text-sm">{experience.period}</span>
                </div>
              </div>
              <ul className="list-disc  ml-16 mt-2">
                {experience.description.map((description, index) => (
                  <li key={index}>{description}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experiences;
