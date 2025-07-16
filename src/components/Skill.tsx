
import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Skills() {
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

  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React.js", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
      color: "bg-blue-500",
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "Java", "Spring Boot", "RESTful APIs", "GraphQL"],
      color: "bg-green-500",
    },
    {
      title: "Database",
      skills: ["MongoDB", "MySQL", "Redis"],
      color: "bg-purple-500",
    },
    {
      title: "Tools & Others",
      skills: ["Git", "Docker", "Postman", "VS Code", "Jira"],
      color: "bg-orange-500",
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-6 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <Card
                key={categoryIndex}
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${category.color} group-hover:animate-pulse`}></div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors duration-200 cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full">
              <span className="text-slate-600 dark:text-slate-400">Experience Level:</span>
              <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">1+ Years</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
