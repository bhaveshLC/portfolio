"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

export function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      title: "Full Stack Developer",
      company: "Angular Minds PVT Ltd",
      location: "Pune",
      duration: "Sept 2024 - Present",
      description: [
        "Developed and maintained web applications using MERN stack",
        "Collaborated with cross-functional teams to deliver high-quality software solutions",
        "Implemented responsive UI components using React.js and Tailwind CSS",
        "Built RESTful APIs with Node.js and Express.js",
        "Worked with MongoDB for database design and optimization",
      ],
      technologies: ["React.js","Angular", "Node.js", "MongoDB", "Express.js", "JavaScript", "CSS3"],
    },
   {
  title: "Frontend Developer Intern",
  company: "Yogleads",
  location: "Remote",
  duration: "Dec 2023 – Jan 2024",
  description: [
    "Developed and maintained responsive client websites using HTML5, CSS, and JavaScript",
    "Gained hands-on experience with Angular for building dynamic UI components",
    "Participated in code reviews to improve code quality and follow best practices",
    "Collaborated with backend developers to integrate Java-based services",
    "Used Git for version control and collaborated in a team environment via pull requests"
  ],
  technologies: ["HTML5", "CSS3", "JavaScript", "Angular", "React.js", "Tailwind CSS", "Git"]
}

  ]

  return (
    <section id="experience" ref={sectionRef} className="py-20 px-6">
      <div className="container mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Experience
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

              {experiences.map((exp, index) => (
                <div key={index} className="relative mb-12">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white dark:border-slate-900 shadow-lg"></div>

                  <Card className="ml-20 group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 transition-colors duration-300">
                        {exp.title}
                      </CardTitle>
                      <div className="space-y-2">
                        <div className="text-lg font-semibold text-blue-600">{exp.company}</div>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {exp.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge
                            key={techIndex}
                            variant="outline"
                            className="hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
