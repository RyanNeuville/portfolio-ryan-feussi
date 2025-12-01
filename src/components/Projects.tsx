import Title from "./Title";

import img1 from "../assets/projects/1.png";
import img2 from "../assets/projects/2.png";
import img3 from "../assets/projects/3.png";
import img4 from "../assets/projects/4.png";
import img5 from "../assets/projects/5.png";
import img6 from "../assets/projects/6.png";
import { motion } from "motion/react";

import { Github, Video } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Made in cameroon",
    description:
      "Une plateforme web dédiée à la promotion de produits et services camerounais, conçue avec des technologies web standards pour une interface utilisateur moderne et responsive.",
    technologies: ["HTML", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
    demoLink: "#",
    repoLink: "https://github.com/RyanNeuville/made-in-cameroon.git",
    image: img1,
  },
  {
    id: 2,
    title: "Analyse Vol aeroport",
    description:
      "Projet d'analyse de données sur les vols aéroportuaires, utilisant Python avec Pandas pour la manipulation des données, Matplotlib et Cartopy pour la visualisation géographique, et SQLite3 pour la gestion de la base de données.",
    technologies: ["Python", "Pandas", "matplotlib", "sqlite3", "cartopy"],
    demoLink: "#",
    repoLink:
      "https://github.com/RyanNeuville/euro-control-analyse-donnees-vols-aeroports.git",
    image: img2,
  },
  {
    id: 3,
    title: "Gestion de Citations",
    description:
      "Application full-stack pour la gestion et l'affichage de citations, développée avec Next.js pour le frontend, Prisma comme ORM, et Supabase pour le backend et la base de données.",
    technologies: ["React", "Tailwind CSS", "Next.js", "Prisma", "Supabase"],
    demoLink: "http://citation-master-dev.vercel.app/",
    repoLink: "https://github.com/RyanNeuville/citation-master-dev.git",
    image: img3,
  },
  {
    id: 4,
    title: "Portfolio",
    description:
      "Site web portfolio personnel, créé avec React pour une interface utilisateur dynamique et stylisé efficacement avec Tailwind CSS pour présenter mes projets et compétences de manière moderne.",
    technologies: ["React", "Tailwind CSS"],
    demoLink: "#",
    repoLink: "https://github.com/RyanNeuville/portfolio-ryan-feussi.git",
    image: img4,
  },
  {
    id: 5,
    title: "Mise en place d'un Intranet",
    description:
      "Implémentation d'un système intranet robuste utilisant Java, géré avec Maven, intégrant le SDK d'Exo Platform, et conteneurisé avec Docker pour un déploiement et une gestion simplifiés.",
    technologies: ["Java", "Maven", "Exo SDK", "docker"],
    demoLink: "#",
    repoLink: "https://github.com/RyanNeuville/exo-demande-conge-extension.git",
    image: img5,
  },
  {
    id: 6,
    title: "Gestion de colis",
    description:
      "Système complet de gestion de colis, développé avec Next.js pour une expérience utilisateur fluide, Node.js pour la logique métier, Prisma pour l'interaction avec la base de données, et Supabase comme backend as a service.",
    technologies: ["Next.js", "Tailwind CSS", "Prisma", "Node.js", "Supabase"],
    demoLink: "#",
    repoLink: "https://github.com/RyanNeuville/track-it.git",
    image: img6,
  },
];

const Projects = () => {
  return (
    <div className="mt-10" id="Projects">
      <Title title="Mes Projets" />
      <div className="grid md:grid-cols-3 gap-4">
        {projects.map((project) => (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8 }}
            viewport={{ once: true }}
            key={project.id}
            className="bg-base-300 p-5 h-fit rounded-xl shadow-lg"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover rounded-xl"
            />
            <div>
              <h1 className="my-2 font-bold">{project.title}</h1>
              <p className="text-sm">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 my-3">
              {project.technologies.map((techno) => (
                <span className="badge badge-accent badge-sm">{techno}</span>
              ))}
            </div>
            <div className="flex gap-2">
              {project.demoLink === "#" ? (
                <p className="w-2/3 btn bg-accent/20">Demo non disponible</p>
              ) : (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent w-2/3"
                >
                  <Video className="w-6" /> Demo
                </a>
              )}
              <a
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-neutral w-1/3"
              >
                <Github className="w-6" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
