import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Download,
  Layers,
  FileText,
  BarChart2,
  Ship,
  Boxes,
} from "lucide-react";
import { Card, CardContent } from "../src/components/ui/card";
import { Button } from "../src/components/ui/button";

// Animation Variants
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
  hover: { scale: 1.03, boxShadow: "0 8px 20px rgba(0,0,0,0.25)" },
};

export default function Portfolio() {
  const primary = "bg-black";
  const accent = "bg-emerald-600 hover:bg-emerald-700";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React JS",
    "Vue JS",
    "Ionic Vue",
    "Express JS",
    "MongoDB",
    "Manual Testing",
    "GitHub",
    "Figma",
  ];

  const projects = [
    {
      title: "Fumigation Platform Development",
      subtitle: "Front-End React / Ionic Vue",
      highlights: [
        "Role-based navigation with categorized menus: Masters, Transactions, Reports",
        "Master data screens: Material, Place, Vessel, Party, Exporter, Consignee, Country, Port",
        "Reporting: Bill Report, Monthly Bill Report, Tally Report",
        "Integrated with backend APIs for create/update of masters & transactions",
      ],
      tags: ["React", "Vue", "Ionic", "REST APIs", "UI/UX"],
      icon: <Ship className="w-5 h-5" />,
    },
    {
      title: "CFS Platform Development",
      subtitle: "Full-stack collaboration",
      highlights: [
        "Masters, Transactions, Reports modules to manage container logistics",
        "Transactions module to track container movements with Axios integration",
        "Profile Update flows; responsive mobile screens in Ionic Vue",
        "Built and tested Android APKs for field operations",
      ],
      tags: ["React", "Node/Express", "MongoDB", "Ionic", "Axios"],
      icon: <Boxes className="w-5 h-5" />,
    },
  ];

  const softSkills = [
    "Teamwork",
    "Time Management",
    "Leadership",
    "Effective Communication",
    "Critical Thinking",
  ];

  return (
    <div
      className={`min-h-screen w-full text-slate-50 bg-gradient-to-br ${primary} pb-24`}
    >
      {/* Header / Hero */}
      <header className="max-w-6xl mx-auto px-6 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                Sam Edwin. E
              </h1>
              <p className="mt-3 text-emerald-100/90 text-lg md:text-xl">
                Front-End Developer · React JS · Ionic Vue
              </p>
              <p className="mt-2 text-slate-10/80 max-w-2xl">
                1.5+ years building responsive, high-performance web & mobile
                apps. Strong in state management, API integration, and
                accessible UI/UX.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="/resume.pdf" download>
                  <Button
                    variant="outline"
                    className="rounded-2xl border-emerald-300 text-emerald-100"
                  >
                    <Download className="w-4 h-4 mr-2" /> Resume
                  </Button>
                </a>
              </div>
            </div>
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-3 min-w-[260px]"
            >
              <Card className="bg-white/10 backdrop-blur border-white/20 rounded-2xl">
                <CardContent className="p-4 text-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>Tuticorin, India</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4" />
                    <span>samedwin152@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4" />
                    <span>+91 82205 23246</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </header>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-6 mt-12">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-4"
        >
          Tech Stack
        </motion.h2>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-white/10 border-white/20 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-3">
                {skills.map((s, idx) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="px-3 py-1 rounded-lg bg-white/20 text-sm font-medium"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto px-6 mt-14">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-6"
        >
          Selected Projects
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="h-full"
            >
              <Card className="bg-white/10 border-white/20 rounded-2xl h-full">
                <CardContent className="p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-semibold flex items-center gap-2">
                      {p.icon}
                      {p.title}
                    </div>
                    <span className="text-xs text-emerald-200/80">
                      {p.subtitle}
                    </span>
                  </div>
                  <ul className="list-disc ml-5 space-y-2 text-sm text-emerald-50/90">
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 rounded-full bg-emerald-600/40 border border-emerald-300/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience / Impact */}
      {/* <section className="max-w-6xl mx-auto px-6 mt-14">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-6"
        >
          Impact Highlights
        </motion.h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Layers className="w-5 h-5" />,
              title: "Modular Architecture",
              text: "Built scalable master & transaction modules; reduced duplication and simplified future additions.",
            },
            {
              icon: <FileText className="w-5 h-5" />,
              title: "Robust Forms",
              text: "Implemented validated forms and state management for reliable data entry across web & mobile.",
            },
            {
              icon: <BarChart2 className="w-5 h-5" />,
              title: "Reporting",
              text: "Delivered Bill, Monthly Bill, and Tally reports enabling faster finance & ops decisions.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="bg-white/10 border-white/20 rounded-2xl">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 font-semibold mb-2">
                    {item.icon}
                    {item.title}
                  </div>
                  <p className="text-sm text-emerald-50/90">{item.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section> */}

      {/* Education & Soft Skills */}
      <section className="max-w-6xl mx-auto px-6 mt-14 flex justify-center">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-white/10 border-white/20 rounded-2xl">
              <CardContent className="p-5 text-center">
                <h3 className="text-xl font-semibold mb-2">Education</h3>
                <p className="text-sm">
                  Bachelor of Computer Technology (2019–2022)
                </p>
                <p className="text-sm">
                  Hindusthan College of Arts and Science, Coimbatore
                </p>
                <p className="text-sm text-emerald-100/80">CGPA: 6.40</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="bg-white/10 border-white/20 rounded-2xl">
              <CardContent className="p-5 text-center">
                <h3 className="text-xl font-semibold mb-2">Soft Skills</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {softSkills.map((s, idx) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      viewport={{ once: true }}
                      className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
