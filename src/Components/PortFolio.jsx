import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Twitter,
  Youtube,
  Globe,
  Sun,
  Mail,
  FileText,
  MapPin,
  Code,
  Palette,
  Component,
  Zap,
  GitBranch,
  Database,
  Layers,
  Server,
  Move,
  ArrowRight,
  FileType,
} from "lucide-react";
// No App.css import needed with Tailwind CSS
import profilImage from "../assets/webdev.png";
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const profileVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      delay: 0.3,
    },
  },
};

const skillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};

const socialButtonVariants = {
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
  tap: {
    scale: 0.95,
  },
};

const waveVariants = {
  wave: {
    rotate: [0, 14, -8, 14, -4, 10, 0],
    transition: {
      duration: 2,
      ease: "easeInOut",
      times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 1],
      repeat: Number.POSITIVE_INFINITY,
      repeatDelay: 3,
    },
  },
};
function PortFolio() {
  const currentStack = [
    { name: "HTML", color: "bg-orange-100 text-orange-800", icon: Code },
    { name: "CSS", color: "bg-blue-100 text-blue-800", icon: Palette },
    { name: "React", color: "bg-cyan-100 text-cyan-800", icon: Component },
    { name: "JavaScript", color: "bg-yellow-100 text-yellow-800", icon: Zap },
    {
      name: "Redux Toolkit",
      color: "bg-purple-100 text-purple-800",
      icon: Layers,
    },
    { name: "Git", color: "bg-red-100 text-red-800", icon: GitBranch },
    { name: "GitHub", color: "bg-gray-100 text-gray-800", icon: Github },
  ];

  const learningStack = [
    { name: "TypeScript", color: "bg-blue-100 text-blue-800", icon: FileType },
    { name: "Next.js", color: "bg-gray-100 text-gray-800", icon: ArrowRight },
    { name: "Framer Motion", color: "bg-pink-100 text-pink-800", icon: Move },
    { name: "Node.js", color: "bg-green-100 text-green-800", icon: Server },
    { name: "Express", color: "bg-gray-100 text-gray-800", icon: Zap },
    { name: "MongoDB", color: "bg-green-100 text-green-800", icon: Database },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform built with React and Redux Toolkit",
      tech: ["React", "Redux Toolkit", "CSS3"],
      status: "Completed",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates",
      tech: ["React", "JavaScript", "HTML5"],
      status: "In Progress",
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio showcasing projects and skills with modern design",
      tech: ["React", "CSS3", "JavaScript"],
      status: "Completed",
    },
  ];

  const socialIcons = [Globe, Github, Linkedin, Twitter, Youtube, Sun];

  return (
    <div className="min-h-screen bg-white">
      <motion.div
        className="max-w-2xl mx-auto px-6 py-12 md:px-4 sm:px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <motion.div
          className="flex items-start justify-between mb-8 flex-col sm:flex-row sm:text-left text-center sm:gap-0 gap-6"
          variants={itemVariants}
        >
          <div className="flex-1">
            <motion.h1
              className="text-4xl font-bold mb-2 sm:text-left text-center"
              variants={itemVariants}
            >
              Hi, Im Akash{" "}
              <motion.span
                className="inline-block"
                variants={waveVariants}
                animate="wave"
              >
                👋
              </motion.span>
            </motion.h1>
            <motion.p
              className="text-xl text-gray-700 mb-2 sm:text-left text-center"
              variants={itemVariants}
            >
              Frontend Developer
            </motion.p>
            <motion.div
              className="flex items-center text-gray-600 mb-4 justify-center sm:justify-start"
              variants={itemVariants}
            >
              <MapPin className="h-4 w-4 mr-1" />
              <span>Dehradun, India</span>
            </motion.div>
            <motion.p
              className="text-gray-600 text-lg leading-relaxed"
              variants={itemVariants}
            >
              Passionate about creating beautiful, interactive web experiences.
              I love building things with modern technologies and constantly
              learning new skills to stay at the forefront of web development.
            </motion.p>
          </div>
          <motion.div
            className="ml-0 sm:ml-8 flex-shrink-0 mx-auto sm:mx-0"
            variants={profileVariants}
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={profilImage}
              alt="Akash Budha's profile photo"
              className="rounded-full w-20 h-20 object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Current Tech Stack */}
        <motion.section className="mb-12" variants={itemVariants}>
          <motion.h2
            className="text-2xl font-bold mb-4"
            variants={itemVariants}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
          >
            Tech Stack
          </motion.h2>
          <motion.div
            className="flex flex-wrap gap-2 mb-6 justify-center sm:justify-start"
            variants={containerVariants}
            whileInView="visible"
            initial="hidden"
            viewport={{ once: true }}
          >
            {currentStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium cursor-pointer transition-transform duration-200 ease-in-out ${tech.color}`}
                variants={skillVariants}
                whileHover="hover"
                transition={{ delay: index * 0.1 }}
              >
                <tech.icon className="h-3.5 w-3.5" />
                {tech.name}
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Currently Learning */}
        <motion.section className="mb-12" variants={itemVariants}>
          <motion.h2
            className="text-2xl font-bold mb-4"
            variants={itemVariants}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
          >
            Currently Learning
          </motion.h2>
          <motion.div
            className="flex flex-wrap gap-2 mb-6 justify-center sm:justify-start"
            variants={containerVariants}
            whileInView="visible"
            initial="hidden"
            viewport={{ once: true }}
          >
            {learningStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium cursor-pointer transition-transform duration-200 ease-in-out border-2 ${tech.color}`}
                variants={skillVariants}
                whileHover="hover"
                transition={{ delay: index * 0.1 }}
              >
                <tech.icon className="h-3.5 w-3.5" />
                {tech.name}
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* About Section */}
        <motion.section className="mb-12" variants={itemVariants}>
          <motion.h2
            className="text-2xl font-bold mb-4"
            variants={itemVariants}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>
          <motion.p
            className="text-gray-600 leading-relaxed mb-4"
            variants={itemVariants}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Im a Frontend Developer based in Dehradun, passionate about creating
            engaging and user-friendly web applications. With a strong
            foundation in React and modern JavaScript, I enjoy turning complex
            problems into simple, beautiful designs.
          </motion.p>
          <motion.p
            className="text-gray-600 leading-relaxed"
            variants={itemVariants}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Currently expanding my skillset with TypeScript, Next.js, and
            full-stack technologies like Node.js and MongoDB. I believe in
            continuous learning and staying updated with the latest trends in
            web development.
          </motion.p>
        </motion.section>

        {/* Projects Section */}
        <motion.section className="mb-12" variants={itemVariants}>
          <motion.h2
            className="text-2xl font-bold mb-6"
            variants={itemVariants}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.div
            className="grid gap-6"
            variants={containerVariants}
            whileInView="visible"
            initial="hidden"
            viewport={{ once: true }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${
                    project.status === "Completed"
                      ? "bg-gray-900 text-white"
                      : "border border-gray-300 text-gray-700"
                  }`}
                >
                  {project.status}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Contact Section */}
        <motion.section className="mb-12" variants={itemVariants}>
          <motion.h2
            className="text-2xl font-bold mb-6"
            variants={itemVariants}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
          >
            Lets Connect
          </motion.h2>
          <motion.div
            className="flex flex-wrap gap-4 justify-center sm:justify-start"
            variants={containerVariants}
            whileInView="visible"
            initial="hidden"
            viewport={{ once: true }}
          >
            <motion.button
              className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-md text-lg font-medium hover:bg-gray-700 transition-colors"
              variants={itemVariants}
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </motion.button>
            <motion.button
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-md text-lg font-medium bg-transparent hover:bg-gray-50 transition-colors"
              variants={itemVariants}
            >
              <FileText className="h-4 w-4" />
              Resume
            </motion.button>
            <motion.button
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-md text-lg font-medium bg-transparent hover:bg-gray-50 transition-colors"
              variants={itemVariants}
            >
              <Github className="h-4 w-4" />
              Projects
            </motion.button>
          </motion.div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          className="flex items-center justify-center gap-4 pt-8 border-t border-gray-200"
          variants={itemVariants}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
        >
          {socialIcons.map((Icon, index) => (
            <motion.button
              key={index}
              className="flex items-center justify-center w-8 h-8 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              variants={socialButtonVariants}
              whileHover="hover"
              whileTap="tap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <Icon className="h-4 w-4" />
            </motion.button>
          ))}
        </motion.footer>
      </motion.div>
    </div>
  );
}

export default PortFolio;
