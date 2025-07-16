"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Coffee, Lightbulb, Users } from "lucide-react"

export function About() {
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

  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable and scalable code",
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Creative solutions to complex challenges",
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborative development approach",
    },
    {
      icon: Coffee,
      title: "Continuous Learner",
      description: "Always exploring new technologies",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 px-6">
      <div className="container mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                I'm a passionate Full Stack Developer with over a year of hands-on experience in building modern web
                applications. My journey in software development has been driven by curiosity and a love for creating
                solutions that make a difference.
              </p>

              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Specializing in the MERN stack, I've developed a strong foundation in React.js, Node.js, Express.js, and
                MongoDB. Additionally, I have experience with Angular for frontend development and Java for backend
                solutions, giving me a well-rounded perspective on software architecture.
              </p>

              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends and
                best practices. When I'm not coding, you'll find me exploring new technologies or contributing to
                open-source projects.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                >
                  <CardContent className="p-6 text-center">
                    <item.icon className="w-8 h-8 mx-auto mb-4 text-blue-600 group-hover:text-purple-600 transition-colors duration-300" />
                    <h3 className="font-semibold mb-2 text-slate-800 dark:text-slate-200">{item.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
