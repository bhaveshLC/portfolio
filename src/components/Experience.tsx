import { Section, Tags } from "./PortfolioUI"

const jobs = [
  {
    title: "Software Engineer",
    company: "Angular Minds",
    location: "Pune",
    period: "Sep 2024 – Present",
    work: [
      {
        title: "Insurance Suite · Policy issuance",
        contributions: [
          "Built Spring Boot REST APIs for agents to create and manage policy indications, and implemented pricing logic for premiums, fees, and total policy costs.",
          "Integrated PDF generation, eSign, and document upload and merge for quote packs and final policies.",
          "Worked with underwriters, QA, and backend engineers to turn policy issuance requirements into features.",
        ],
        stack: ["Java", "Spring Boot", "REST APIs", "React", "Tailwind CSS"],
      },
      {
        title: "QueryDash · Internal analytics",
        contributions: [
          "Built a connection manager for PostgreSQL, MySQL, and AWS Athena with AES-256-GCM credential encryption.",
          "Fixed a transaction-context bug that crashed MySQL schema syncs and a stale-data bug that mixed results after a scope change.",
          "Contributed to APIs that compile multi-stage query pipelines into CTE-based SQL and built schema drift detection that flags affected saved reports.",
        ],
        stack: ["REST APIs", "PostgreSQL", "MySQL", "AWS Athena", "React", "TypeScript"],
      },
    ],
  },
  {
    title: "Frontend Developer Intern",
    company: "Yogleads",
    location: "Remote",
    period: "Dec 2023 – Jan 2024",
    work: [{
      title: "B2B sales and marketing dashboard",
      contributions: [
        "Built dashboard interfaces in React and Tailwind CSS, integrated APIs with backend developers to display real-time data, and resolved frontend defects.",
      ],
      stack: ["React.js", "Tailwind CSS"],
    }],
  },
]

export function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <div className="timeline">
        {jobs.map(({ title, company, location, period, work }) => (
          <article className="timeline-row" key={company}>
            <div className="timeline-date"><p>{period}</p><p>{location}</p></div>
            <div className="surface role">
              <header><h3>{title}</h3><p>{company}</p></header>
              {work.map((item) => <div className="work" key={item.title}>
                <h4>{item.title}</h4>
                <ul className="bullets">{item.contributions.map((line) => <li key={line}>{line}</li>)}</ul>
                <Tags items={item.stack} />
              </div>)}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
