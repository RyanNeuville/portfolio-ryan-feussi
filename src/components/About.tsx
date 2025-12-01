import Title from "./Title";
import image from "../assets/img2.png";
import { BrainCircuit, CalendarSync, LetterText } from "lucide-react";
import { motion } from "motion/react";

const aboutSections = [
  {
    id: 1,
    title: "Developpeur Frontend",
    description:
      "Je design et developpe des interfaces moderne, responsive et interactive afin d'ameliorer l'experience des utilisateurs",
    icon: <LetterText className="text-accent scale-150" />,
  },
  {
    id: 2,
    title: "Developpeur Backend",
    description:
      "Je maitrise les bases du developpement backend pour concevoir et cree des API robustes et performantes ",
    icon: <CalendarSync className="text-accent scale-150" />,
  },
  {
    id: 3,
    title: "Passionner par l'IA & DATA",
    description:
      "Je suis passionné par l'intelligence artificielle et l'analyse de données, explorant constamment de nouvelles façons d'utiliser ces technologies pour résoudre des problèmes.",
    icon: <BrainCircuit className="text-accent scale-150" />,
  },
];

const About = () => {
  return (
    <div className="bg-base-300 p-10 mb-10 md:mb-32" id="About">
      <Title title="A Propos" />
      <div className="flex justify-center items-center">
        <motion.div
          className="md:ml-20 photo-wrapper hidden md:block"
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8 }}
          viewport={{ once: true }}
        >
          <img src={image} alt="" />
        </motion.div>
        <div className="md:ml-4 space-y-4">
          {aboutSections.map((section) => (
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8 }}
              viewport={{ once: true }}
              key={section.id}
              className="flex flex-col md:flex-row items-center bg-base-100 p-4 rounded-xl shadow-black shadow"
            >
              <div className="mb-2 md:mb-0">{section.icon}</div>

              <div className="md:ml-4 text-center md:text-left">
                <h2 className="text-xl font-bold mb-1">{section.title}</h2>
                <p className="text-sm ">{section.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
