export type Candidate = {
  id: string;
  slug: string;
  name: string;
  email: string;
  telegram: string;
  phone: string;
  location: string;
  headline: string;
  stack: string[];
  noticePeriod: string;
  linkedin: string | null;
  /** Shown instead of a link when there is no LinkedIn URL (e.g. "blocked, under recovery"). */
  linkedinNote?: string;
  cvUrl: string;
  videoUrl: string;
  /** Photo file placed in /public/photos/<slug>.jpg (or .png). Optional until provided. */
  photo?: string;
  appliedAt: string;
};

/**
 * Turns a stack string into a clean list of tags.
 * The CSV mixes ", " and stray whitespace / newlines, so normalise here.
 */
function toStack(raw: string): string[] {
  return raw
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const candidates: Candidate[] = [
  {
    id: "1",
    slug: "paul-kulinovich",
    name: "Paul Kulinovich",
    email: "kulinovi4@gmail.com",
    telegram: "pkulinovich",
    phone: "+34605110613",
    location: "Madrid/Alicante, Spain",
    headline: "Go Backend Engineer · Microservices",
    stack: toStack("Go, AWS, Microservices, PostgreSQL/MySQL, Redis, Kafka, gRPC"),
    noticePeriod: "1 month",
    linkedin: "https://www.linkedin.com/in/ipaulk/",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1yKfJrpObyohWDIfDp19BAhRB8wvC9u5l",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1dVk3mjfis_eokJf3wgVGlYNzRigZbIJu",
    appliedAt: "2026-06-03",
  },
  {
    id: "2",
    slug: "denis-volkov",
    name: "Denis Volkov",
    email: "obkashlim.voprosik@gmail.com",
    telegram: "callmedenchick",
    phone: "+381638218902",
    location: "Serbia",
    headline: "Go + Python Engineer · Distributed Systems & Highload",
    stack: toStack("Go+Python, AWS, GCP, Terraform, K8s, Distributed Systems, Highload"),
    noticePeriod: "1 month",
    linkedin: "https://www.linkedin.com/in/denchick/",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1c_wPmgQca3e-OS-p4R2MgpYX1iNI-g7n",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1FAwxInEQLOKN5BqJ636S1dfri9cpy5R0",
    appliedAt: "2026-06-03",
  },
  {
    id: "3",
    slug: "george-korolev",
    name: "George Korolev",
    email: "zheorgyan@gmail.com",
    telegram: "zheorgyan",
    phone: "+49 1577 0996562",
    location: "Berlin, Germany",
    headline: "Go + C# Engineer · Distributed Systems & Highload",
    stack: toStack("Go+C#, AWS, GCP, Distributed Systems, Highload, K8s"),
    noticePeriod: "2 weeks",
    linkedin: "https://www.linkedin.com/in/george-korolev-dev",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1oEwQDjm1Qo95KSDIvjsNTFyCc0XgoMV-",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1siC4eoR7Tn53HaulUQj4nlLNTm4jPlaX",
    appliedAt: "2026-06-03",
  },
  {
    id: "4",
    slug: "vladislav-pustobaev",
    name: "Vladislav Pustobaev",
    email: "pustobaev_v.a@outlook.com",
    telegram: "@obviamente0",
    phone: "+995568637890",
    location: "Berlin",
    headline: "Go & Node.js/TypeScript Engineer · CQRS/DDD",
    stack: toStack(
      "Go, Node.js/TypeScript, PostgreSQL, Redis, MongoDB, ClickHouse, Kafka, RabbitMQ, gRPC, REST, WebSocket, GraphQL, Protobuf, AWS (S3, EKS/ECS, RDS, SQS/SNS, IAM, VPC), Docker, Kubernetes, GitHub Actions, CQRS, DDD, SAGA, Circuit Breaker, integrations, pgx, go-redis, zap, pprof, testify, NestJS"
    ),
    noticePeriod: "2 weeks",
    linkedin: "https://www.linkedin.com/in/enhh290",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1Ybi0-LHUtlG-o2s-NX7JBNqrLGAnR0Vi",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1iqN5tr3RdEuAekovL3c7SglPq26g8jTz",
    appliedAt: "2026-06-04",
  },
  {
    id: "5",
    slug: "egor-zrobko",
    name: "Egor Zrobko",
    email: "zrobko.egor.go@gmail.com",
    telegram: "lmatrix_ai",
    phone: "+79282481704",
    location: "Spain (digital nomad) or Moscow",
    headline: "Go + Python Engineer · ML / LLM / AI Agents",
    stack: toStack(
      "Go+Python, DS, ML, NLP, LLM, Kafka, Redis, AWS, LangGraph, AI Safety, RAG systems, AI Agents"
    ),
    noticePeriod: "2 weeks",
    linkedin: "https://www.linkedin.com/in/zrobko/",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1qguAQLjMv99Mq9xJ5JnGt9bIUILtJmtM",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1pqHV9NpExm33eJss9ESirn0I8ikhyJNT",
    appliedAt: "2026-06-04",
  },
  {
    id: "6",
    slug: "gene-ustin",
    name: "Gene Ustin",
    email: "evgeny.ustinkin@gmail.com",
    telegram: "@jack_pavilion",
    phone: "+447916997074",
    location: "Dubai, UAE",
    headline: "Go + Python Engineer · Microservices & Highload",
    stack: toStack(
      "Go+Python, Microservices, distributed systems, Highload, REST APIs, GraphQL, gRPC, AWS, Amazon EKS, AWS Lambda, Kubernetes, Docker, Terraform, Apache Kafka, GitHub Actions, PostgreSQL, MariaDB, Redis, MongoDB, InfluxDB, Dgraph, Grafana, Prometheus, Kibana"
    ),
    noticePeriod: "7 days",
    linkedin: "https://www.linkedin.com/in/gene-ustin/",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1bwUbTdFMaZtklIlavcrdVbt5YQ5p9hZa",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1tAfrOtgC-nPG9Pheg_-WzhS3VWKZG9p9",
    appliedAt: "2026-06-05",
  },
  {
    id: "7",
    slug: "olga-barkhatova",
    name: "Olga Barkhatova",
    email: "olgabarkhatovajob@gmail.com",
    telegram: "@olgabarkhatova",
    phone: "+995 511164930 / +7 9056608048",
    location: "Tbilisi, Georgia / Nizhny Novgorod, RF",
    headline: "Go Backend Engineer · Event-Driven & Observability",
    stack: toStack(
      "Go, Kafka, PostgreSQL, Kubernetes, gRPC, REST API, Distributed Systems, Microservices, Event-Driven Architecture, Redis, ClickHouse, Prometheus, Grafana, OpenTelemetry, Jaeger, Docker, Python, GitLab CI/CD, ELK, Keycloak, S3-compatible Object Storage"
    ),
    noticePeriod: "1 week",
    linkedin: null,
    linkedinNote: "blocked, under recovery",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1mlJjMnvCpVHYKTn_xzrY12vksB-SVWfe",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1oCICWgdtNpGJW7csPYsYFrnwlYASOSmr",
    appliedAt: "2026-06-05",
  },
  {
    id: "8",
    slug: "stanislav-grishaev",
    name: "Stanislav Grishaev",
    email: "grishaevsd@gmail.com",
    telegram: "stalevar0",
    phone: "+4915777122745",
    location: "Munich, Germany",
    headline: "Go / Kotlin / Java Engineer · Highload & Microservices",
    stack: toStack("Go, Kotlin, Java, AWS, GCP, Highload, Microservices, k8s, PostgreSQL, Kafka"),
    noticePeriod: "1 month",
    linkedin: "https://www.linkedin.com/in/grishaevsd/",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1LjVsLBCYwQxx9D5yxMcmO7JT55kYaC1y",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1GL0pjxECVqVisf5G1_Qoc27ItealKG7q",
    appliedAt: "2026-06-09",
  },
  {
    id: "9",
    slug: "vitalii-emelianov",
    name: "Vitalii Emelianov",
    email: "vitaliygolang@proton.me",
    telegram: "@kernelpunik",
    phone: "+48 732 127 209",
    location: "Wroclaw, Poland",
    headline: "Go Backend Engineer · Cloud & Observability",
    stack: toStack("Go, AWS, GCP, K8s, Grafana, Prometheus, PostgreSQL, Redis"),
    noticePeriod: "2 weeks",
    linkedin: null,
    linkedinNote: "currently blocked :(",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=19QJl9cHyzF9IP-3F0928jvh3ODT1PuQU",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=1IgvpAxi2jlKd10lWYzcVHWczXxO_lBXj",
    appliedAt: "2026-06-15",
  },
  {
    id: "10",
    slug: "timur-karimov",
    name: "Timur Karimov",
    email: "timur.karimov89@gmail.com",
    telegram: "harribo777",
    phone: "+994557464618",
    location: "Baku, Azerbaijan",
    headline: "Go + Python Engineer · Distributed Systems & Highload",
    stack: toStack(
      "Go+Python, AWS, Terraform, K8s, Distributed Systems, Highload, DBs (Postgres, Mongo, ScyllaDB), Durable workflow orchestration: Temporal"
    ),
    noticePeriod: "1 week",
    linkedin: "https://www.linkedin.com/in/timurkarimov/",
    cvUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=191MpVBvLrg12PeFp0X_DJ9pTF2MQS5th",
    videoUrl: "https://drive.google.com/u/0/open?usp=forms_web&id=12Sfy2zxJcvFOZ8PSa2fqpzmbq5XyAiK3",
    appliedAt: "2026-06-20",
  },
];

export function getCandidate(slug: string): Candidate | undefined {
  return candidates.find((c) => c.slug === slug);
}
