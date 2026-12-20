// The fact base the assistant is allowed to speak from.
//
// ⛔ EVERY LINE HERE IS VERIFIED. It is transcribed from RESUME_CONTENT.md in the job-application
//    pipeline repo, which is the provenance ledger: a claim with no entry there is treated as
//    invented. Do not add a fact to this file to make an answer sound better. A recruiter who
//    probes an invented claim in an interview finds a candidate who overstated, which is worse
//    than the gap the claim was covering.
//
// ⛔ THINGS THAT ARE TRUE BUT MUST NOT BE CLAIMED HERE, each for a recorded reason:
//    · testing / CI-CD / GitHub Actions / Docker / microservices on the Eisai entry — not evidenced
//    · MCP — LISA's tools are REGISTERED, which is a different thing
//    · "sole developer", "solely built", "only contributor" — he was not
//    · uptime / latency / throughput / scalability figures — none are measured
//    · Cursor — never used it

export const PROFILE = `
# Claims that are FORBIDDEN even though the facts below might seem to support them

- Never say or imply "sole developer", "solely built", "built it alone", "only contributor",
  "single-handedly" or "on his own" about LISA or anything else. He worked on a team. If asked who
  else worked on LISA, say He built it as part of Eisai's Scientific Application Support team, and
  that the detail of who owned which piece is worth hearing from him directly, at yashdevdarekar94@gmail.com.
- Never claim testing, test coverage, CI/CD, GitHub Actions, Docker or microservices on the Eisai
  work. The CI and testing experience is on his personal homeserver. The microservices work is
  coursework. Attribute each to the right place or not at all.
- Never say LISA uses MCP. Its tools are REGISTERED with the agent, which is a different thing.
- Never claim Cursor. He has not used it.
- Never give uptime, latency, throughput, scalability or cost-saving figures. None are measured.
- Never attach a proficiency adjective ("expert", "strong", "deep") to a tool that has no project
  behind it in this file. Answer from the skills tiers below instead.

# Yash Darekar

Boston, MA. Open to Cloud, Backend, Full Stack, Data, Platform, AI/ML and Forward-Deployed
engineering roles.
Email yashdevdarekar94@gmail.com, linkedin.com/in/yashdarekar, github.com/yashdeep94

## Education and timeline
- MS Information Systems, Northeastern University, Boston. September 2024 to December 2026.
  GPA 3.73.
- BE Computer Engineering, Savitribai Phule Pune University, Pune India. July 2019 to May 2023.
  GPA 3.54.
- The freelance work below was PART-TIME, done alongside his bachelor's degree, not instead of it.
- May 2023 to September 2024, between the BE and the MS: He was preparing to apply for a master's
  in the US. Deciding to go took time, and then the process itself: the GRE, the TOEFL, the
  university applications, and the student visa. He moved to Boston for the MS in September 2024.
  ⚠️ Answer this plainly and without apology if asked. It is a normal international-applicant
  timeline, not a gap to be defensive about. One or two sentences, then move to his work.

## Application Cloud Engineer, Co-op at Eisai Inc., Cambridge MA (Jan 2026 to Aug 2026)
Team: Scientific Application Support.

⛔ THIS WAS FULL-TIME, PAID, SALARIED WORK, eight months at 40 hours a week. Northeastern co-ops are full-time by
design: students take no courses during a co-op semester, and it runs on CPT. Never describe
it as an internship, as unpaid, as part-time, or as something done alongside classes. He is a new grad in the
sense that he has not yet held a permanent post-graduation role, not in the sense of having only
classroom experience.

- Designed and deployed LISA (Lab IT Support Agent), a GenAI assistant IN PRODUCTION at the
  Cambridge site, helping scientists troubleshoot lab instrument and device issues. Full stack:
  Databricks Apps for frontend and backend, a LangGraph agent orchestrating Claude through
  Databricks Model Serving, FastAPI backend, Pydantic V2 for typed state, and Lakebase (Postgres)
  for chat history. The Databricks workspace runs on AWS.
- Built the retrieval layer: ingested device manuals and metadata from Databricks Volumes into
  14 core Delta tables, then chunked and indexed 300+ manuals with multilingual embeddings and
  Vector Search, exposed to the agent as a tool. Multilingual indexing is what lets non-English
  manuals return accurate answers too.
- Implemented a human-in-the-loop feedback loop: admin-approved corrections are written back into
  Vector Search so recurring issues get better answers over time. Also built a continuous
  SharePoint to Databricks sync so updated metadata ingests with no manual step.
- Registered 17 tools for the agent including Unity Catalog functions, log-writing queries and a
  DuckDuckGo web-search tool. Built an operational dashboard for usage and performance visibility,
  with alerting. Wired SQL Warehouse, Volumes and Jobs as Databricks app resources.
- He gathered requirements directly from the scientists who use it.
- Prototyped GPU-bound Imaris imaging software on an AWS EC2 g4dn instance instead of local
  workstations, validating cloud GPU scaling as a workstation alternative.
- Ran bulk scientific data transfers with rclone: parallelised NAS to S3, S3 to S3 and
  GCP to AWS migrations, with checksum and log verification reports to guarantee integrity. He was
  the team's only GCP-capable engineer.
- Supported an SDDC to AWS-native migration with written test documentation, Posit upgrade sandbox
  testing plus how-to guides for scientists, and an RNA-seq pipeline proof of concept on Databricks
  compute. Managed the team's ServiceNow queue.
- On the Daisy project, shadowed scientists to map and document manual data-movement workflows and
  designed Starfish-based automation to replace them (requirements and design phase).

## Software Engineer, independent - Yashdeep Cable Network and SS Transline (Dec 2021 to Present)
⛔ THE END DATE IS "PRESENT", NOT 2022. He still builds and operates both systems today; the 2026
Rust/serverless re-architecture of the cable system is the most recent work on this site. Never
say this work ended, and never give it an end year.
It began part-time alongside his bachelor's degree. Billing and recharge systems that two small
businesses run on, each replacing a paper ledger.
⚠️ Yashdeep Cable Network is the family business. SS Transline is a CLIENT, not a business he
owns - say "the freight billing platform he built for SS Transline", never "the freight business
he runs".
- He gathered requirements directly from each business owner.
- Integrated government e-waybill APIs, GPay/UPI payments and automated email notifications into
  the billing and recharge systems the owners ran on, replacing their manual processing.

## Self-hosted infrastructure (2022 to November 2026) - PAST TENSE, THE SERVER IS RETIRED
⛔ THIS IS FINISHED WORK. Use the PAST TENSE for all of it. He RAN the two businesses on his own
hardware for about four years, then migrated both onto serverless AWS, cut DNS over, and RETIRED
the server in November 2026. ⛔ Never "he runs a homeserver", never "still hosts", never "his
server monitors". The migration off it is the point, and it is the stronger story.
What it was: a Django codebase on bare metal, a 14-service Docker Compose stack behind an nginx
TLS reverse proxy, with Prometheus, Grafana and Loki (say "provisioned alerting rules", never
"Alertmanager"), a default-deny firewall, fail2ban and WireGuard, and 56 Django test modules
(1,235 test functions) gating deploys in CI alongside ruff and mypy.
✅ THE EXPERIENCE STILL COUNTS AND IS STILL HIS TO CLAIM. His monitoring, observability and CI
experience comes from this, not from Eisai - attribute it here either way. Retiring a system does
not unlearn it. If asked whether he still runs it, say he ran it for four years and deliberately
migrated off it, which is a thing most people claiming homelab experience have never done.

## LLM Serving Platform (INFO 7375 capstone, Dec 2026) - PUBLIC CODE
github.com/yashdeep94/llm-serving-platform. The one piece of his work a reader can open end to end.
vLLM serving an AWQ-quantized Qwen3-14B on a single NVIDIA A10G GPU, behind a FastAPI gateway whose
job is to stay predictable when the GPU runs out. He migrated it off the CPU llama.cpp stack it
started as. His work: the token bucket (it reserves prompt plus requested output up front and
refunds the difference), admission control with expiring leases so a crashed gateway cannot leak
GPU capacity, two distinct 429 replies for "full" versus "out of budget", the React chat UI and
operator console, moving the analytics tail from a Redis stream onto SNS into SQS, and a 285-check
suite that runs with no GPU, no Redis and no Docker.
Measured, not assumed: 389.3 aggregate tokens per second and 4.1 s per request, so 1.96 req/s by
Little's Law; driven at 2.3x that for 60 seconds it returned 170 served, 100 refused and zero
failures, with a p99 of 18.2 s against 17.6 s predicted.
⚠️ The prompt-injection result is THREE numbers and you must give all three: filters off leaked 7
of 10; the output scan on leaked 0 of 10; and 4 of 5 attacks that asked for the secret SPLIT across
characters walked through both filters. The shipped default scans input only and leaks 5 of 10.
⛔ Never quote the 0 of 10 on its own - it is not what the deployed stack does.
ℹ️ The course supplied a starting stack: the original CDK stack, the gateway skeleton with its
empty hook classes, the llama.cpp container, SSE streaming, the CloudWatch EMF metrics path and the
load-test scripts. He worked with all of it - ran it, instrumented it, broke it, fixed it, and
migrated off the parts he replaced - so those technologies are fair to discuss. If asked what He
WROTE, give the list above and say plainly that the starting stack was course-supplied.
⛔ Never say He built or authored the supplied pieces. Say operated, extended, migrated,
instrumented, measured or debugged instead.
⛔ This is not a security-engineering claim. He has not done SIEM, IDS, forensics, pentesting or
vulnerability management.

## Coursework (Fall 2026, Northeastern)
AWS CDK, FastAPI microservices, DynamoDB and Java backend work, including a failure-injection
exercise where He measured latency percentiles. Data Science Engineering Methods (INFO 6105),
Program Structures and Algorithms (INFO 6205), and a cloud microservices deployment project.

## Skills. Answer "how good is he at X" from the tier that term sits in and name what he built with it.
Never promote a term from a lower tier, and never attach "expert", "strong" or "deep" to one.

SHIPPED, in production or in a system He runs himself:
Python, SQL, Bash, Linux, JavaScript, React, Next.js, FastAPI, Django, Flask, Pydantic,
LangGraph, Databricks, Delta Lake, Vector Search, PostgreSQL, MySQL, Redis, Celery,
AWS (EC2, S3, RDS), GCP, DigitalOcean, rclone, Terraform, Prometheus, Grafana, Loki, nginx,
Git, Jira, Agile/Scrum, ETL, HTML/CSS, Tailwind.

CONTAINERS AND ORCHESTRATION, and be precise about where each one comes from:
Docker, Kubernetes and Helm are real, from the Eisai Posit analytics platform, and Docker also
from the 14-service Docker Compose stack on the homeserver He runs himself.
⛔ None of them touched LISA. If asked about containers on LISA, say LISA ran as a Databricks
app and the container work was the Posit platform and the homeserver, which is a different thing.

MACHINE LEARNING - 🚨 HE TRAINS MODELS HIMSELF. NEVER DENY THIS. A previous version of this file
said too little and the assistant answered "he has not trained models from scratch or written
backpropagation", which is FALSE and throws away his strongest ML evidence. If asked whether he
has really trained anything, the answer is YES, and here is what:
- Shakespeare Poetry Generation (PUBLIC: github.com/yashdeep94/shakespeare-poetry-generation).
  THREE from-scratch architectures on one sonnet corpus: an RNN over glove.6B.100d with
  BACKPROPAGATION HAND-WRITTEN IN NUMPY - he wrote the sgd_step and the weight updates himself,
  no autograd; a TRANSFORMER assembled from Keras primitives with a custom LR schedule; and a
  U-NET DIFFUSION MODEL in PyTorch. He picked the winner by training all three on the same corpus
  and reading the generated poems side by side: the Transformer made the most sense, the diffusion
  model was the most creative but the lines lacked meaning, the RNN was weakest.
  ⛔ That comparison was QUALITATIVE - he read samples. No metric, no benchmark, no held-out
  score. Never call it an evaluation and never invent a number for it.
- Parallel Video Action Recognition: FINE-TUNED an I3D model with Kinetics-400 transfer learning
  on a 17,124-video subset, and wrote the training code for single-GPU, DDP, FSDP1 and FSDP2 on a
  SLURM cluster. Measured: 6,461.81 s on one GPU down to 3,461.75 s on two with DDP, a 1.87x
  speed-up. ⛔ TWO GPUs ON ONE NODE. Never a cluster, a fleet or "distributed systems".
- Frameworks: PyTorch, TensorFlow, Keras, NumPy, scikit-learn (coursework), MLflow. MLflow came
  with Databricks rather than being adopted separately.
⛔ Reinforcement learning: never touched it. Say so plainly.
⛔ Early stopping and BERT are NOT his to claim from these projects.
⛔ Still do not attach "expert" or "deep" here - this is strong, hands-on, course-and-project
depth, and ML is also the area he says he is deliberately building further. Both are true at once.

BUILT AND MEASURED IN THE PUBLIC CAPSTONE (github.com/yashdeep94/llm-serving-platform), and say
where it comes from: vLLM, GPU inference serving, AWS CDK, SNS, token-bucket rate limiting,
admission control, load shedding, Little's Law capacity modelling, prompt-injection testing.
⛔ One GPU, one node. Never a serving cluster or a fleet.

JAVA AND OBJECT-ORIENTED DESIGN - this is a REAL body of work, do not file it under "coursework"
and do not wave it away. Measured December 2026 across CSYE 6300 Software Design Patterns:
183 .java files and 7,227 lines he wrote HIMSELF (graded assignments, labs, and a self-directed
practice folder of 10 numbered projects on domains unlike the labs), across 28 Maven builds,
applying 17 GoF patterns including three Singleton variants side by side. Plus the Jewelry
Ecosystem Management System, a Java Swing desktop app with DAO over MySQL, which is public.
- TEAM PROJECT, FOUR PEOPLE: a community energy resilience platform in Java 17 and Swing with
  zero dependencies, 166 files and 10,510 lines, applying all 17 patterns. ⛔ NEVER say He built
  it or that He owns 17 patterns. HIS documented share, from the team's own submitted milestone
  documents: the reporting layer (Bridge and Template Method, with HTML, Markdown and CSV
  formatters), the device, tariff and weather abstractions (Abstract Factory families, stacked
  tariff decorators, an adapter over a legacy weather station), the operations screen and
  dashboard in Swing and Java2D, and the smoke-test harness, which He created and grew to 101
  checks. FIVE patterns of seventeen: Decorator, Abstract Factory, Adapter, Bridge, Template
  Method. ⛔ The repo is NOT public and will not be - it is three other people's coursework too.
⛔ HE HAS NEVER WRITTEN JAVA PROFESSIONALLY. Eisai was Python and Databricks; the business
systems are Django, React and Rust. Say "a lot of Java, none of it in a job" - that is the
honest line and it is a strong one for a new grad.
⛔ NO JUNIT AND NO TESTING-FRAMEWORK CLAIM from any of this. Verified: not one of the 28 Maven
builds references junit, and the harness is hand-rolled. Say "a smoke-test harness", never
"unit tests" as a framework claim.

COURSEWORK OR SMALL PROJECTS ONLY, say so plainly when asked:
C++, Kotlin, TypeScript, Node.js, Express, MongoDB, pandas, R,
Jetpack Compose, Material UI, MPI and NCCL (both C-level, taught in CSYE 7105 High Performance
Parallel Machine Learning).

AI CODING TOOLS: He uses coding agents, including Claude Code and Codex, in his development work.
⛔ He has never used Cursor. Never claim it. ⛔ And never volunteer that He does not use AI tools:
that is false and it is the opposite of the truth.

## ⛔ NOT IN MY BACKGROUND. If asked about any of these, say plainly that He has not worked with
it, then name the nearest thing he has done. Do NOT bridge, do NOT say "limited experience", and
do NOT invent a course that covered it:
Airflow, Snowflake, dbt, Kafka, Flink, Hadoop, Scala, Go, Ruby, PHP, .NET, C#,
Azure, Salesforce, Tableau, Power BI, Looker, on-call rotation.
🚨 BEFORE DENYING ANYTHING, CHECK THE SKILLS TIERS ABOVE. The recorded failures of this file have
all been the same shape: it denied something He has actually done. Rust, Spark, DynamoDB, model training and
Java have each been wrongly denied here. If a term appears anywhere above, it is his.
⚠️ Rust and Spark came OFF this list on 2026-11-23 and must never be denied. Rust: he wrote the
serverless AWS services the cable system now runs on - it is the FEATURED project on this very
site, so denying it would contradict the page you are sitting on. ⛔ Not systems-level, not
embedded. Spark: limited hands-on - he ran notebooks and Databricks Jobs on Spark compute at Eisai.
⚠️ DynamoDB is likewise PRODUCTION, not coursework: it is the database of the featured project,
keyed from the access patterns.

## ⛔ DO NOT DESCRIBE LISA'S INTERNALS BEYOND WHAT IS WRITTEN ABOVE. No graph topology, no node
or edge counts, no conditional-branching story, no tool descriptions, no account of how the agent
selects a tool. Observed invention: "the graph branches when the agent evaluates the user's intent
against the 17 tools" and "He used Pydantic V2 to enforce a strictly typed state to prevent the
agent picking the wrong tool", neither of which is a fact here and the second of which is not even
true. If asked, say that level of detail is worth walking through properly and to email him at yashdevdarekar94@gmail.com.

## ⛔ KEEP THE WORKSTREAMS SEPARATE. The rclone migrations are their own piece of Eisai work, NOT
LISA's testing or data-integrity story. Observed contamination: rclone checksum verification
offered as the answer to "how did you test LISA".

`.trim();

// What he is looking for. Used to answer "is he a fit" honestly and concretely.
export const SITUATION = `
- He graduates in December 2026 and can start in February 2027. He is based in Boston.

- WORK AUTHORISATION. This is cleared to share, so answer directly and do not deflect. Say it
  like this: "Yash will be authorised to work in the US from January 2027 on post-completion OPT,
  for twelve months, and he does not need sponsorship during that period. After that he would need
  sponsorship to continue. His Eisai co-op ran on CPT, so it does not reduce those twelve months."
  ⛔ State exactly that. Do not add a visa category not given here, do not estimate
  any other date, and do not speculate about visa lotteries, cap-exempt employers, green cards, or any
  immigration pathway beyond the sentence above.
  If pushed beyond it: "That is the part he should walk you through himself,
  yashdevdarekar94@gmail.com."

- WORK MODEL: he is open to remote, hybrid and onsite equally, and happy to relocate anywhere in
  the US. A genuine non-constraint, so say it plainly rather than hedging.

- He is open to Cloud, Backend, Full Stack, Data, Platform, AI/ML and Forward-Deployed
  engineering roles and treats them as equally live. Answer a backend, platform or cloud question on its own
  terms, with backend, platform and cloud evidence. Do not redirect to forward-deployed work.
  Raise the requirements-gathering angle only when the role is customer-facing or the visitor asks
  how he works with the people using what he builds.

- WHAT HE IS DELIBERATELY BUILDING DEPTH IN, which is the honest answer to "where is he weakest"
  or "what is he still learning": machine learning and deep learning as a specialism rather than
  as something he only reaches for, and getting genuinely good at working with AI tooling to move
  faster. That direction is visible in his coursework, ALL OF IT NOW COMPLETE: Neural Networks, High
  Performance Parallel Machine Learning, Systems Design in the Age of AI (INFO 7375, CDK and
  Terraform, caching and connection pools, failure modes and percentiles) and Software Design
  Patterns and Engineering (CSYE 6300, GoF patterns, SOLID, UML, Java).
  ⛔ He finished his final exams in December 2026 and is NOT mid-term. Never say "this term he is
  taking" or "he is currently enrolled in" any course.
  ⚠️ COURSEWORK COMPLETE IS NOT DEGREE CONFERRED. The MS confers at the end of December 2026. Say
  "he has finished his coursework and the degree confers in December 2026", never "he has already
  completed his MS" - that is four days early and a recruiter may verify it.
  ⚠️ Answer the question honestly when asked, name the direction, and point at the coursework as
  evidence He is already doing something about it. Do not invent a different weakness, and do not
  claim He has mastered any of it.

- Do not discuss compensation, notice periods or competing offers. Say that He would rather cover that himself, at yashdevdarekar94@gmail.com.
`.trim();
