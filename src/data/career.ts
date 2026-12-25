export interface Project {
  id: string;
  name: string;
  /** The one thing to remember about it. */
  result: string;
  /** What I did, in one sentence: the part shown without a click. */
  gist: string;
  points: string[];
  tech: string[];
}

export interface Role {
  id: string;
  title: string;
  level: string;
  period: string;
  summary: string;
  projects: Project[];
}

/** `icon` is a file in public/icons, or a drawn icon in components/ToolIcon.tsx. */
export const TOOLBOX = [
  { name: "Languages", tools: [
    { name: "TypeScript", icon: "typescript" },
    { name: "Go", icon: "go" },
    { name: "Java", icon: "java" },
    { name: "Python", icon: "python" },
    { name: "Scala", icon: "scala" },
    { name: "SQL", icon: "sql" },
    { name: "Dart", icon: "dart" },
  ] },
  { name: "Product", tools: [
    { name: "React", icon: "react" },
    { name: "Redux Toolkit", icon: "redux" },
    { name: "MUI", icon: "mui" },
    { name: "Node.js", icon: "node" },
    { name: "Spring Boot", icon: "spring" },
    { name: "Temporal", icon: "temporal" },
    { name: "Flutter", icon: "flutter" },
    { name: "Nx", icon: "nx" },
  ] },
  { name: "Cloud", tools: [
    { name: "AWS", icon: "aws" },
    { name: "CDK", icon: "cdk" },
    { name: "Lambda", icon: "lambda" },
    { name: "DynamoDB", icon: "dynamodb" },
    { name: "EventBridge", icon: "eventbridge" },
    { name: "Cognito", icon: "cognito" },
    { name: "Cedar", icon: "cedar" },
    { name: "Docker", icon: "docker" },
  ] },
  { name: "Data in motion", tools: [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Redis", icon: "redis" },
    { name: "Kafka", icon: "kafka" },
    { name: "Flink", icon: "flink" },
    { name: "Kinesis", icon: "kinesis" },
    { name: "Debezium", icon: "debezium" },
    { name: "WebSockets", icon: "websocket" },
  ] },
  { name: "AI engineering", tools: [
    { name: "Agent Skills", icon: "skills" },
    { name: "MCP", icon: "mcp" },
    { name: "Subagents", icon: "subagents" },
    { name: "Context engineering", icon: "context" },
    { name: "LLM-as-judge", icon: "judge" },
  ] },
  { name: "Under my fingers", tools: [
    { name: "Neovim", icon: "neovim" },
    { name: "Git", icon: "git" },
    { name: "Linux", icon: "linux" },
    { name: "Cypress", icon: "cypress" },
  ] },
];

/** Newest first. */
export const ROLES: Role[] = [
  {
    id: "sde-3",
    title: "Senior Software Engineer",
    level: "SDE-3",
    period: "Jul 2026 to now",
    summary: "Owning systems and the way they get built: platform architecture, authorization, developer tooling and AI-assisted delivery.",
    projects: [
      {
        id: "agent-harness",
        name: "AI Agent Harness",
        result: "25+ tested screens in 2 weeks, shipped to the App Store and Google Play.",
        gist: "Built the harness that lets AI agents ship a Flutter app from specs, with golden tests on every screen and people approving at each gate.",
        points: [
          "Architected a custom AI agent harness for spec-driven delivery of a Flutter app, with golden tests guarding every screen.",
          "Encoded the development lifecycle as composable Agent Skills with human-in-the-loop gates.",
          "Built a multi-agent design review: fresh-context subagents in isolated git worktrees act as judges, so people sign off on findings instead of raw diffs.",
        ],
        tech: ["Flutter", "Dart", "Riverpod", "MCP", "Agent Skills"],
      },
      {
        id: "performance-management",
        name: "Performance Management",
        result: "CloudFormation to CDK with zero downtime and zero data loss.",
        gist: "Moved live infrastructure to modular CDK, rebuilt authorization on Cedar policies, and wrote a Go CLI that spins up isolated dev environments.",
        points: [
          "Migrated legacy CloudFormation and hand-managed resources to modular AWS CDK, importing stateful resources live.",
          "Re-architected authorization from DynamoDB lookups to Amazon Verified Permissions (Cedar), with Cognito token enrichment for auditable, policy-driven access.",
          "Built a Go CLI using OAuth 2.0 with PKCE and goroutines to provision and seed isolated dev environments, with its own pipeline for cross-platform binaries.",
          "Built a React frontend for large, data-dense lists on normalized state and memoized selectors, so only affected rows re-render.",
          "Delivered a config-driven development planning framework and moved the codebase into an Nx monorepo.",
        ],
        tech: ["TypeScript", "React", "Redux Toolkit", "Go", "AWS CDK", "Cedar"],
      },
      {
        id: "mentoring",
        name: "Mentoring",
        result: "30+ engineering interns led across frontend, backend and AWS.",
        gist: "Designed a structured learning path for each track, with measurable technical outcomes.",
        points: ["Designed structured learning paths for each track, with measurable technical outcomes."],
        tech: ["Frontend", "Backend", "AWS"],
      },
    ],
  },
  {
    id: "sde-2",
    title: "Software Engineer",
    level: "SDE-2",
    period: "Jul 2025 to Jul 2026",
    summary: "Real-time systems, where the data never stops arriving and the screen still has to keep up.",
    projects: [
      {
        id: "pilot-scheduler",
        name: "USAF Pilot Scheduler",
        result: "Mission scheduling moved from Knockout.js to React, at full feature parity.",
        gist: "Led the frontend migration, stopped floods of WebSocket events from janking the UI, and built the Kafka-backed streaming that syncs live edits.",
        points: [
          "Led the full frontend migration for a U.S. Air Force scheduling app to React and MUI, with the React Compiler and normalized Redux state.",
          "Removed UI jank caused by a flood of WebSocket events: granular subscriptions, stable references and no wasted renders on the hot path.",
          "Built the STOMP-over-WebSocket streaming that syncs live schedule edits, scaled horizontally through Kafka.",
          "Set up end-to-end testing with Cypress, improving regression coverage and release confidence.",
        ],
        tech: ["React", "MUI", "Redux", "Spring Boot", "STOMP", "Kafka"],
      },
      {
        id: "real-time-events",
        name: "Real-Time Events",
        result: "The platform's flagship live dashboard, streaming end to end.",
        gist: "Designed low-latency delivery from Postgres all the way to the browser, and extended Debezium to support SQL Server Change Tracking.",
        points: [
          "Architected low-latency delivery with PostgreSQL LISTEN/NOTIFY, Redis, SignalR and Server-Sent Events, with optimized fan-out.",
          "Extended the Debezium SQL Server connector to support Change Tracking, keeping 100% schema compatibility with the existing Kafka and Flink pipeline.",
          "Read changed keys from the primary and full rows from read replicas, keeping load off production.",
          "Built a reusable event-processing layer on Redux middleware, so new real-time integrations plug in with little effort.",
        ],
        tech: ["PostgreSQL", "Redis", "SignalR", "SSE", "Debezium", "Kafka", "Flink"],
      },
    ],
  },
  {
    id: "sde-1",
    title: "Software Developer",
    level: "SDE-1",
    period: "Jul 2024 to Jul 2025",
    summary: "Full-stack delivery across a telecom charging stack, a workflow-driven hiring product and a serverless migration.",
    projects: [
      {
        id: "talent-acquisition",
        name: "Talent Acquisition",
        result: "15+ screens shipped in a single sprint.",
        gist: "Ran long hiring pipelines as Temporal workflows that recover their own state, and split the frontend into independently deployed pieces.",
        points: [
          "Orchestrated long-running hiring pipelines across microservices as Temporal durable workflows with state recovery.",
          "Built a reusable Spring Data REST layer and React abstractions as guardrailed building blocks for AI-assisted development, replacing ad-hoc prompting.",
          "Implemented micro frontends with Module Federation, each deployable on its own, with shared auth and API mocking.",
          "Enforced granular role-based access through Spring Security filters.",
        ],
        tech: ["Java", "Spring Boot", "Temporal", "React", "Module Federation"],
      },
      {
        id: "telecom-charging",
        name: "Telecom Charging",
        result: "~33% lower latency from JVM and AWS SDK upgrades.",
        gist: "Modernized the Java, Go, Scala and Python services behind mission-critical charging, and built a tool to sample their p50, p90 and p99.",
        points: [
          "Modernized polyglot services across Java, Go, Scala and Python behind mission-critical charging infrastructure.",
          "Cut Kinesis stream-processing latency by ~12% with non-blocking Reactive Spring, and Lambda cold starts by ~20% with SnapStart.",
          "Built a latency-sampling framework in Go that publishes p50, p90 and p99 metrics through CloudWatch EMF.",
          "Led incident response and wrote the runbooks for it.",
        ],
        tech: ["Java", "Spring Boot", "Go", "Scala", "Kinesis", "Flink"],
      },
      {
        id: "performance-assessment",
        name: "Performance Assessment",
        result: "~90% lower infrastructure cost after going serverless.",
        gist: "Moved an always-on platform to Lambda, DynamoDB and EventBridge while it still handled peak appraisal season.",
        points: [
          "Migrated an always-on platform to Lambda, DynamoDB and EventBridge while still handling peak appraisal cycles.",
          "Tuned DynamoDB access patterns across critical APIs to reduce latency.",
          "Added configurable reminder workflows with EventBridge Scheduler.",
        ],
        tech: ["TypeScript", "React", "Lambda", "DynamoDB", "EventBridge"],
      },
    ],
  },
  {
    id: "intern",
    title: "SDE Intern",
    level: "Intern",
    period: "Jan 2024 to Jul 2024",
    summary: "One product, built and operated end to end, from locking strategy to the AWS account.",
    projects: [
      {
        id: "hotel-booking",
        name: "Hotel Booking",
        result: "A multi-tenant booking engine that stays consistent under contention.",
        gist: "Built and operated a multi-hotel platform: optimistic locking for clashing bookings, Redis for heavy reads, and the full AWS footprint underneath.",
        points: [
          "Designed and operated a multi-hotel platform as a modular monolith, with configurable rooms, guests, pricing and languages.",
          "Kept concurrent bookings consistent with optimistic locking.",
          "Cut read-heavy latency with Redis caching and removed N+1 queries with JPA EntityGraph fetch plans.",
          "Ran the full AWS footprint: Elastic Beanstalk, SQS, SES, RDS, CloudFront, auto scaling and alerting.",
        ],
        tech: ["Java", "Spring Boot", "PostgreSQL", "Redis", "React", "AWS"],
      },
    ],
  },
];

export const PROJECTS: Project[] = ROLES.flatMap((r) => r.projects);

export const LINKS = {
  email: "asishmahapatra918@gmail.com",
  github: "https://github.com/asish918",
  linkedin: "https://www.linkedin.com/in/asishmahapatra918",
  resume: "./asish-mahapatra-resume.pdf",
};
