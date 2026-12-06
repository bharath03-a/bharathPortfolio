import { useState } from 'react';
import ExperienceModal from './ExperienceModal';
import EducationModal from './EducationModal';
import { getAssetPath } from '@/utils/pathUtils';

interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  image: string;
  details: string;
  technologies: string[];
  achievements: string[];
}

interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
  gpa?: string;
  image: string;
  details: string;
  coursework: string[];
}

const experiences: Experience[] = [
  {
    company: 'Centauri Health Solutions',
    role: 'Software Engineer III, Data',
    location: 'Tempe, AZ',
    period: 'Jul 2025 - now',
    current: true,
    image: getAssetPath('/chs.png'),
    details:
      'Build production AI systems on top of data infrastructure. Built a configurable multi-stage LLM pipeline on Gemini for chart extraction and classification where each client configures what to extract (10M+ pages processed). Worked forward-deployed on Atlas, an AI risk-adjustment coding platform, running discovery sessions with new clients and shipping feedback-driven changes the same day. Built a GraphRAG patient-chat agent and a shared AI gateway with OpenTelemetry tracing and cost observability.',
    technologies: ['Gemini', 'Azure OpenAI', 'Semantic Kernel', 'GraphRAG', 'OpenTelemetry', 'Next.js', 'FastAPI', 'AlloyDB', 'OpenFGA', 'GCP'],
    achievements: [
      'Built a configurable multi-stage LLM extraction and classification pipeline on Gemini; 10M+ pages processed',
      'Worked forward-deployed on Atlas, an AI risk-adjustment coding platform, shipping client feedback the same day',
      'Built a GraphRAG patient-chat agent over FHIR data in Spanner, cutting answer latency from 3 s to 900 ms',
      'Built a shared AI gateway used by 3 teams with OpenTelemetry and Grafana; cut LLM spend 35%',
      'Designed hybrid authorization with OpenFGA (ReBAC) and PostgreSQL row-level security for 3,000+ users and 24+ roles across 11 microservices',
      'Led full-stack delivery of a medical coding SaaS (Next.js, FastAPI, AlloyDB); cut API p95 from 300 ms to 145 ms',
      'Eliminated out-of-memory crashes in the OCR pipeline for 5 GB+ PDFs by streaming byte ranges from Cloud Storage with adaptive batching',
      'Built a Gemini PR-review pipeline on GitHub Enterprise, with confidence scoring and audit trails for AI outputs',
    ],
  },
  {
    company: 'Mayo Clinic',
    role: 'Software Engineer, NLP',
    location: 'Rochester, MN',
    period: '2024 - 2025',
    image: getAssetPath('/MC.jpeg'),
    details:
      'Built production LangGraph/LangChain agentic workflows on Azure OpenAI for clinical extraction and NER. Co-authored and published medspaCyV (PMC12374723), an open-source clinical NLP tool with a custom sentence tokenizer and sectionizer. Built a graph database linking clinical entities across 10K+ patient records and landed extracted EHR entities into a Microsoft Fabric lakehouse.',
    technologies: ['LangGraph', 'LangChain', 'Azure OpenAI', 'medspaCy', 'Microsoft Fabric', 'Python'],
    achievements: [
      'Co-authored and published medspaCyV (PMC12374723), an open-source clinical NLP toolkit; custom tokenizer and sectionizer improved performance 50%',
      'Built LangGraph/LangChain agentic workflows on Azure OpenAI with Service Bus retries and dead-letter handling',
      'Built a graph database linking extracted clinical entities across 10K+ patient records for rare-disease research',
    ],
  },
  {
    company: 'HSBC',
    role: 'Software Engineer',
    location: 'Hyderabad, India',
    period: '2023',
    image: getAssetPath('/hsbc.png'),
    details:
      'Migrated mainframe corporate-card pipelines covering 1M+ accounts to GCP (Python, BigQuery, GKE). Designed a multi-tenant data access layer on PostgreSQL and Snowflake across 20+ business-critical data models.',
    technologies: ['GCP', 'BigQuery', 'GKE', 'Python', 'PostgreSQL', 'Snowflake'],
    achievements: [
      'Migrated mainframe corporate-card pipelines covering 1M+ accounts to GCP; ETL 50% faster with 30% less downtime',
      'Cut BigQuery cost 50% with partitioning and clustering, and set up alerting covering 100% of pipeline failures',
      'Designed a multi-tenant data access layer on PostgreSQL and Snowflake across 20+ data models',
    ],
  },
  {
    company: 'SpringML',
    role: 'Associate Software Engineer',
    location: 'Hyderabad, India',
    period: '2021 - 2022',
    image: getAssetPath('/springML.png'),
    details:
      'Built an event-driven Document AI service on Cloud Run and Pub/Sub handling 100K+ claim uploads, a health-incentive platform on Beam/Dataflow, and Terraform and Cloud Build IaC templates in a Shared VPC.',
    technologies: ['Apache Beam', 'Dataflow', 'Document AI', 'Pub/Sub', 'Airflow', 'Terraform', 'Redis'],
    achievements: [
      'Built an event-driven Document AI service handling 100K+ claim uploads, cutting manual verification latency 38%',
      'Built an idempotent gift-card redemption service serving 50K+ transactions with zero duplicates',
      'Cut deployment time 40% with Terraform and Cloud Build IaC templates',
    ],
  },
];

const educations: Education[] = [
  {
    institution: 'University of Arizona',
    degree: 'MS, Data Science',
    location: 'Tucson, AZ',
    period: '2023 - 2025',
    gpa: '4.0 / 4.0',
    image: getAssetPath('/uofa.png'),
    details:
      'Machine learning, statistical modeling, and big-data systems. Teaching Assistant for AI coursework, with industry-sponsored projects across healthcare and analytics.',
    coursework: ['Algorithms', 'Machine Learning', 'Operating Systems', 'Computer Architecture', 'Networks'],
  },
  {
    institution: 'IIT Patna',
    degree: 'BTech, Mechanical Engineering',
    location: 'Patna, India',
    period: '2017 - 2021',
    gpa: '3.5 / 4.0',
    image: getAssetPath('/iitp.png'),
    details:
      'A heavy mathematical and systems-thinking foundation, and the first real pull toward programming and data.',
    coursework: ['Engineering Math', 'Control Systems', 'Thermodynamics', 'Programming', 'Statistics'],
  },
];

// How I think - short, honest principles. Not a resume.
const principles = [
  {
    head: 'Correctness first, cleverness second.',
    body: 'A pipeline that is fast and wrong is just wrong, faster. I would rather make the boring guarantee hold than chase a benchmark.',
  },
  {
    head: 'Understand the layer below you.',
    body: 'I keep climbing down the stack, from BigQuery to Beam to Rust to the memory hierarchy, because abstractions leak and the leaks are where the real bugs live.',
  },
  {
    head: 'Let the deterministic parts be deterministic.',
    body: 'I like systems where the model proposes and a solver verifies. Reasoning where it helps, hard guarantees where they count.',
  },
];

const About = () => {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [selectedEducation, setSelectedEducation] = useState<Education | null>(null);

  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-28">
      {/* Bio */}
      <div className="max-w-2xl">
        <p className="eyebrow mb-6">// about</p>
        <div className="space-y-5 font-display text-xl font-medium leading-relaxed text-ink md:text-2xl">
          <p>
            I&apos;m Bharath, a data engineer who got curious about what holds the
            data up.
          </p>
          <p className="font-normal text-ink-soft">
            Most of my work has been close to infrastructure: cloud pipelines for
            healthcare and finance, clinical NLP, semantic search. The further I
            went, the more I wanted to know how the floor itself was built, so I
            started writing schedulers, consensus, and logs by hand to find out.
          </p>
        </div>
      </div>

      {/* How I think */}
      <div className="mt-20">
        <p className="eyebrow mb-8">// how i think</p>
        <div className="grid gap-10 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.head}>
              <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                {p.head}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="mt-20">
        <p className="eyebrow mb-8">// where i&apos;ve worked</p>
        <div className="space-y-3">
          {experiences.map((exp) => (
            <button
              key={exp.company}
              onClick={() => setSelectedExperience(exp)}
              className="group block w-full border-l-2 border-rule bg-paper-deep/40 p-5 text-left transition-colors hover:border-accent hover:bg-paper-deep/70 md:p-7"
            >
              <div className="grid gap-x-6 gap-y-4 md:grid-cols-[auto_1fr]">
                <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3">
                  <img
                    src={exp.image}
                    alt={exp.company}
                    className="h-12 w-12 flex-shrink-0 rounded-lg bg-paper object-contain p-1.5 grayscale transition duration-300 group-hover:grayscale-0 md:h-14 md:w-14"
                  />
                  <span className="font-mono text-[13px] text-ink-faint">{exp.period}</span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-accent md:text-2xl">
                      {exp.company}
                    </h3>
                    {exp.current && (
                      <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-green">
                        <span className="h-1.5 w-1.5 rounded-full bg-green" /> current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[13px] text-ink-soft">
                    {exp.role} <span className="text-ink-faint">· {exp.location}</span>
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.achievements.map((a, i) => (
                      <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-ink-soft">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 font-mono text-xs text-ink-faint">
                    {exp.technologies.join('  ·  ')}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mt-16">
        <p className="eyebrow mb-8">// studied at</p>
        <div className="grid gap-3 md:grid-cols-2">
          {educations.map((edu) => (
            <button
              key={edu.institution}
              onClick={() => setSelectedEducation(edu)}
              className="group block border-l-2 border-rule bg-paper-deep/40 p-5 text-left transition-colors hover:border-accent hover:bg-paper-deep/70 md:p-6"
            >
              <div className="flex items-start gap-4">
                <img
                  src={edu.image}
                  alt={edu.institution}
                  className="h-12 w-12 flex-shrink-0 rounded-lg bg-paper object-contain p-1.5 grayscale transition duration-300 group-hover:grayscale-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[13px] text-ink-faint">{edu.period}</span>
                    {edu.gpa && (
                      <span className="font-mono text-[11px] text-accent">GPA {edu.gpa}</span>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                    {edu.institution}
                  </h3>
                  <p className="font-mono text-[13px] text-ink-soft">{edu.degree}</p>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-ink-faint">
                    {edu.coursework.join('  ·  ')}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedExperience && (
        <ExperienceModal
          isOpen={!!selectedExperience}
          onClose={() => setSelectedExperience(null)}
          experience={selectedExperience}
        />
      )}
      {selectedEducation && (
        <EducationModal
          isOpen={!!selectedEducation}
          onClose={() => setSelectedEducation(null)}
          education={selectedEducation}
        />
      )}
    </section>
  );
};

export default About;
