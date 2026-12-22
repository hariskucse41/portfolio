"use client"
import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent } from "@components/ui/card"
import { Badge } from "@components/ui/badge"
import { Button } from "@components/ui/button"
import { GithubIcon, ExternalLinkIcon } from "lucide-react"

type Project = {
  title: string
  description: string
  image: string
  imageFit?: "cover" | "contain"
  category: "web" | "mobile" | "iot" | "data"
  technologies: string[]
  github: string
  demo: string
}

export default function Projects() {
  const [filter, setFilter] = useState("all")

  const projects: Project[] = [
    {
      title: "E-Saline",
      description:
        "A Flutter crop-selection app for saline-prone farming. Users choose season, crop type, and salinity, then get suitable crop varieties from cached Google Sheets data, with offline handling when there is no internet.",
      image: "/images/esaline.png",
      imageFit: "contain",
      category: "mobile",
      technologies: ["Flutter", "Dart", "Provider", "HTTP", "CSV", "Shared Preferences", "Connectivity Plus"],
      github: "#",
      demo: "#",
    },
    {
      title: "Compliant App",
      description:
        "A multi-platform Flutter compliance app for food-safety procedures, checks, goods-in, purchase orders, exceptions, and locations. It supports camera and signature capture, PDF viewing, barcode scanning, offline Hive storage, and sync.",
      image: "/images/compliant-app.png",
      imageFit: "contain",
      category: "mobile",
      technologies: ["Flutter", "Dart", "BLoC", "Dio", "Hive", "GetIt", "Secure Storage", "Mobile Scanner"],
      github: "#",
      demo: "#",
    },
    {
      title: "Taskmaster",
      description:
        "A Flutter field-service app for jobs, scheduling, timesheets, checklists, and holidays. It includes sync, signatures, geolocation, push notifications, and background work for engineers on site.",
      image: "/images/taskmaster.png",
      imageFit: "contain",
      category: "mobile",
      technologies: ["Flutter", "Dart", "BLoC", "GoRouter", "Dio", "Hive", "Geolocator", "OneSignal", "Workmanager"],
      github: "#",
      demo: "#",
    },
    {
      title: "Compliant Visitor App",
      description:
        "A Flutter visitor-management app for sign-in and sign-out, pre-registered visitors, procedure steps, QR scanning, signatures, image capture, roll-call printing, and parcel delivery.",
      image: "/images/compliant-visitor.png",
      imageFit: "contain",
      category: "mobile",
      technologies: ["Flutter", "Dart", "BLoC", "Dio", "Hive", "Mobile Scanner", "Signature", "Camera", "Printing"],
      github: "#",
      demo: "#",
    },
    {
      title: "Compliant Handset App",
      description:
        "A Flutter Android and iOS field client for online and offline login, compliance capture, sales orders, and visitor logs. It stores data locally with Hive and syncs when a connection is available.",
      image: "/images/compliant-handset.png",
      imageFit: "contain",
      category: "mobile",
      technologies: ["Flutter", "Dart", "BLoC", "Dio", "Hive", "GetIt", "Secure Storage", "Signature", "Image Picker"],
      github: "#",
      demo: "#",
    },
    {
      title: "Stock Controller NAV",
      description:
        "A Flutter warehouse handset app connected to Microsoft Dynamics NAV. Staff can receive goods, pick orders, and put stock away with barcode scanning, plus an offline demo mode for training.",
      image: "/images/stock-controller-nav.png",
      imageFit: "contain",
      category: "mobile",
      technologies: ["Flutter", "Dart", "BLoC", "GoRouter", "Mobile Scanner", "Workmanager", "Secure Storage", "XML"],
      github: "#",
      demo: "#",
    },
    {
      title: "Hospital Management System",
      description:
        "A comprehensive system for managing hospital operations including patient, doctor, and appointment management.",
      image: "/images/hospital.jpg",
      category: "web",
      technologies: ["Angular", "ASP.NET", "SQL Server", "Tailwind CSS"],
      github: "https://github.com/asifmehedi41/Hospital-Manage-Angular/tree/master",
      demo: "#",
    },
    {
      title: "E-Learning System",
      description: "A responsive e-learning platform with course management, user & Teacher & Admin Profile.",
      image: "/images/AfterLoginPage.png",
      category: "web",
      technologies: ["Next", "Asp.NET", "SQL Server", "Tailwind CSS", "Typescript"],
      github: "#",
      demo: "#",
    },
    {
      title: "CRUD Application",
      description: "A simple CRUD application for managing products.",
      image: "/images/productshow.png",
      category: "web",
      technologies: ["ASP.NET Core", "MVC", "Tailwind CSS"],
      github: "#",
      demo: "#",
    },
    {
      title: "news-portal",
      description: "A news portal application with user authentication and article management.",
      image: "/images/prohoranto.png",
      category: "web",
      technologies: ["Wordpress", "Html", "CSS"],
      github: "#",
      demo: "https://prohoranto.com/",
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website built with modern web technologies.",
      image: "/images/portfolio.png",
      category: "web",
      technologies: ["Next.js", "Tailwind CSS", "Typescript"],
      github: "#",
      demo: "#",
    },
    {
      title: "Dizi Cashier App",
      description: "A team work with Dizi cashier app,implement some features like(Sale Quotation,Sale return,Courier Details, Reports etc).",
      image: "/images/diziapp.jpeg",
      category: "mobile",
      technologies: ["Flutter", "Dart"],
      github: "#",
      demo: "#",
    },
  ]

  const filteredProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter)

  return (
    <section id="projects" className="py-4 px-4 md:px-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          My <span className="text-primary">Projects</span>
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Recent Flutter and web work, including E-Saline, Compliant apps, Taskmaster, and Stock Controller NAV.
        </p>
      </motion.div>

      <div className="flex justify-center mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {["all", "web", "mobile", "iot", "data"].map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(category)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => {
          const hasGithub = project.github !== "#"
          const hasDemo = project.demo !== "#"
          const imageFit = project.imageFit ?? "cover"

          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden h-full flex flex-col">
                <div
                  className={`relative h-48 w-full overflow-hidden ${
                    imageFit === "contain" ? "bg-gray-50" : ""
                  }`}
                >
                  <div className={imageFit === "contain" ? "absolute inset-5" : "absolute inset-0"}>
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className={`${
                        imageFit === "contain" ? "object-contain" : "object-cover"
                      } transition-transform duration-300 hover:scale-105`}
                    />
                  </div>
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-black">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  {(hasGithub || hasDemo) && (
                    <div className="flex gap-2 mt-auto">
                      {hasGithub && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <GithubIcon className="h-4 w-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      )}
                      {hasDemo && (
                        <Button size="sm" asChild>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLinkIcon className="h-4 w-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
