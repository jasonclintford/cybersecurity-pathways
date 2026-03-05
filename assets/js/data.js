export const siteData = {
  updatedAt: "2026-03-05",
  domains: [
    {
      id: "blue-team",
      name: "Blue Team & Security Operations",
      whoItsFor: "People who want to monitor, detect, respond, and harden systems.",
      coreKnowledge: [
        "SIEM fundamentals and log pipelines",
        "Incident response lifecycle (NIST SP 800-61r2)",
        "Endpoint detection and response (EDR) workflows",
        "Network traffic analysis and detection engineering",
        "Threat intel triage with MITRE ATT&CK mapping"
      ],
      starterTools: ["Splunk", "Microsoft Sentinel", "Elastic", "Wireshark", "Sysmon"],
      firstProjects: [
        "Build a home SOC with Windows + Linux telemetry and alert rules",
        "Write 10 detection rules and map each to ATT&CK techniques",
        "Create an incident playbook for phishing and credential theft"
      ]
    },
    {
      id: "red-team",
      name: "Offensive Security & Pentesting",
      whoItsFor: "People who enjoy adversary simulation and hands-on technical testing.",
      coreKnowledge: [
        "Reconnaissance and attack surface mapping",
        "Web exploitation aligned to OWASP Top 10",
        "Privilege escalation on Linux and Windows",
        "Active Directory attack paths and lateral movement",
        "Report writing with remediation quality"
      ],
      starterTools: ["Nmap", "Burp Suite", "Metasploit", "BloodHound", "ffuf"],
      firstProjects: [
        "Document a full test of a vulnerable lab with methodology and fixes",
        "Create a custom checklist for web app assessments",
        "Perform an internal AD lab attack chain and write executive + technical reports"
      ]
    },
    {
      id: "cloud-security",
      name: "Cloud Security",
      whoItsFor: "People interested in securing AWS, Azure, and cloud-native services.",
      coreKnowledge: [
        "Shared responsibility models across providers",
        "Identity and access management design",
        "Cloud logging, posture management, and misconfiguration detection",
        "Container and Kubernetes security basics",
        "Infrastructure as code guardrails and policy checks"
      ],
      starterTools: ["AWS IAM", "Azure Entra", "Defender for Cloud", "Trivy", "Terraform"],
      firstProjects: [
        "Harden a cloud account baseline with least privilege policies",
        "Deploy a sample app and add threat-aware logging + alerts",
        "Implement IaC security checks in CI for misconfiguration prevention"
      ]
    },
    {
      id: "appsec",
      name: "Application Security",
      whoItsFor: "Builders who want to secure SDLC, code, APIs, and deployments.",
      coreKnowledge: [
        "Secure coding principles and threat modeling",
        "Dependency and supply-chain risk management",
        "SAST, DAST, and secrets scanning workflows",
        "API security controls (OWASP API Top 10)",
        "Security requirements in CI/CD pipelines"
      ],
      starterTools: ["Semgrep", "OWASP ZAP", "Dependabot", "Gitleaks", "Snyk"],
      firstProjects: [
        "Threat-model a small web app and prioritize security controls",
        "Integrate SAST + dependency scanning into a CI pipeline",
        "Build a secure coding checklist for your primary language stack"
      ]
    },
    {
      id: "grc",
      name: "GRC, Risk, and Compliance",
      whoItsFor: "People who prefer governance, policy, control validation, and stakeholder coordination.",
      coreKnowledge: [
        "Risk assessment and treatment workflows",
        "NIST CSF 2.0 core functions and implementation tiers",
        "Control frameworks (CIS Controls, ISO 27001, SOC 2 concepts)",
        "Third-party and vendor risk reviews",
        "Security metrics, reporting, and audit evidence management"
      ],
      starterTools: ["Risk register templates", "Control matrix", "Policy-as-code basics", "Ticketing systems"],
      firstProjects: [
        "Create a mini risk register for a hypothetical startup",
        "Map 10 CIS controls to practical implementation tasks",
        "Build an audit evidence tracker and monthly security KPI report"
      ]
    }
  ],
  certs: [
    {
      id: "isc2-cc",
      name: "ISC2 Certified in Cybersecurity (CC)",
      provider: "ISC2",
      domainIds: ["blue-team", "grc"],
      level: "Entry",
      prereqs: ["No paid work experience required"],
      estStudyHours: "60-120",
      estCostUSD: "Exam fees vary by region and promotions",
      renewal: "Annual maintenance requirements apply",
      outcomes: ["Security fundamentals", "Common controls", "Risk and governance vocabulary"]
    },
    {
      id: "comptia-security-plus",
      name: "CompTIA Security+ (SY0-701)",
      provider: "CompTIA",
      domainIds: ["blue-team", "grc", "cloud-security"],
      level: "Entry to Early-Career",
      prereqs: ["Basic networking and systems fundamentals recommended"],
      estStudyHours: "120-200",
      estCostUSD: "~400-450",
      renewal: "CompTIA CE renewal cycle",
      outcomes: ["Broad baseline across threats, architecture, ops, governance"]
    },
    {
      id: "cisco-ccst",
      name: "Cisco CCST Cybersecurity",
      provider: "Cisco",
      domainIds: ["blue-team"],
      level: "Entry",
      prereqs: ["No formal prerequisite"],
      estStudyHours: "50-100",
      estCostUSD: "~125",
      renewal: "Provider policy",
      outcomes: ["SOC basics", "network and endpoint security fundamentals"]
    },
    {
      id: "microsoft-sc900",
      name: "Microsoft SC-900 Security, Compliance, and Identity Fundamentals",
      provider: "Microsoft",
      domainIds: ["cloud-security", "grc"],
      level: "Entry",
      prereqs: ["Basic cloud concepts helpful"],
      estStudyHours: "40-80",
      estCostUSD: "~99",
      renewal: "Fundamentals exam policies apply",
      outcomes: ["Microsoft security stack baseline", "Identity and compliance concepts"]
    },
    {
      id: "aws-clf-c02",
      name: "AWS Certified Cloud Practitioner (CLF-C02)",
      provider: "AWS",
      domainIds: ["cloud-security", "grc"],
      level: "Entry",
      prereqs: ["General cloud awareness"],
      estStudyHours: "40-100",
      estCostUSD: "100",
      renewal: "AWS certification validity policy",
      outcomes: ["Cloud security shared responsibility", "AWS foundational services"]
    },
    {
      id: "comptia-cysa",
      name: "CompTIA CySA+ (CS0-003)",
      provider: "CompTIA",
      domainIds: ["blue-team", "cloud-security"],
      level: "Intermediate",
      prereqs: ["Security+ level knowledge"],
      estStudyHours: "140-220",
      estCostUSD: "~400-450",
      renewal: "CompTIA CE renewal cycle",
      outcomes: ["Threat detection and response", "analysis and incident handling"]
    },
    {
      id: "comptia-pentest",
      name: "CompTIA PenTest+ (PT0-003)",
      provider: "CompTIA",
      domainIds: ["red-team", "appsec"],
      level: "Intermediate",
      prereqs: ["Security+ / equivalent knowledge"],
      estStudyHours: "150-240",
      estCostUSD: "~400-450",
      renewal: "CompTIA CE renewal cycle",
      outcomes: ["Hands-on testing methodology", "vulnerability assessment and reporting"]
    }
  ],
  roadmapPhases: [
    {
      phase: "Phase 1 - Weeks 1-8",
      durationWeeks: 8,
      goals: [
        "Build computing, networking, and Linux command-line foundations",
        "Learn core cybersecurity concepts: CIA triad, identity, access, and attack lifecycle",
        "Set up a secure personal cyber lab"
      ],
      requiredSkills: ["TCP/IP basics", "CLI fluency", "log reading", "threat vocabulary"],
      certOptions: ["ISC2 CC", "Cisco CCST Cybersecurity"],
      deliverables: [
        "Personal notes/wiki with 40+ core concepts",
        "Home lab topology diagram",
        "First 5 write-ups from beginner labs"
      ]
    },
    {
      phase: "Phase 2 - Weeks 9-16",
      durationWeeks: 8,
      goals: [
        "Pick two primary tracks (e.g., Blue Team + Cloud Security)",
        "Practice daily labs and weekly mini-projects",
        "Develop scripting basics for automation"
      ],
      requiredSkills: ["Python/Bash basics", "SIEM query basics", "web/API fundamentals"],
      certOptions: ["Security+", "SC-900", "AWS CLF-C02"],
      deliverables: [
        "Portfolio repo with at least 3 security projects",
        "Detection rule set or hardening baseline",
        "One polished project README with threat model"
      ]
    },
    {
      phase: "Phase 3 - Weeks 17-32",
      durationWeeks: 16,
      goals: [
        "Go deeper into one technical track and one adjacent track",
        "Simulate real incidents and produce professional reports",
        "Strengthen job-readiness artifacts"
      ],
      requiredSkills: ["incident response", "vulnerability triage", "control validation", "communication"],
      certOptions: ["CySA+", "PenTest+"],
      deliverables: [
        "2 full incident or pentest reports",
        "Interview-ready project portfolio",
        "Role-targeted resume and skills matrix"
      ]
    },
    {
      phase: "Phase 4 - Weeks 33-52",
      durationWeeks: 20,
      goals: [
        "Specialize for target roles and build depth",
        "Contribute publicly (blog posts, detection content, open-source, talks)",
        "Prepare for applications and interviews"
      ],
      requiredSkills: ["specialization depth", "stakeholder communication", "operational consistency"],
      certOptions: ["Role-dependent next certs (e.g., BTL1, PNPT, AZ-500, AWS SCS-C02)"],
      deliverables: [
        "Public evidence of practical work",
        "Targeted role applications",
        "90-day upskilling plan for first job"
      ]
    }
  ],
  skillsMatrix: [
    {
      skill: "Networking and protocols",
      category: "Foundation",
      beginnerTarget: "Explain packet flow, DNS, HTTP/S, VPN, segmentation",
      proofOfSkill: "Packet capture analysis with clear findings"
    },
    {
      skill: "Operating systems",
      category: "Foundation",
      beginnerTarget: "Administer basic Linux and Windows security settings",
      proofOfSkill: "System hardening checklist and before/after evidence"
    },
    {
      skill: "Scripting",
      category: "Engineering",
      beginnerTarget: "Automate repetitive parsing and enrichment tasks",
      proofOfSkill: "Scripts that process logs/alerts with documentation"
    },
    {
      skill: "Threat detection",
      category: "Blue Team",
      beginnerTarget: "Write and tune simple alert rules",
      proofOfSkill: "Mapped detections to ATT&CK with false-positive notes"
    },
    {
      skill: "Vulnerability management",
      category: "Operations",
      beginnerTarget: "Prioritize vulnerabilities using context and risk",
      proofOfSkill: "Risk-ranked remediation plan"
    },
    {
      skill: "Web and API security",
      category: "AppSec",
      beginnerTarget: "Identify common injection/auth/config flaws",
      proofOfSkill: "Lab findings with exploit + fix verification"
    },
    {
      skill: "Cloud IAM and posture",
      category: "Cloud Security",
      beginnerTarget: "Implement least-privilege and logging baselines",
      proofOfSkill: "Cloud hardening script or Terraform guardrails"
    },
    {
      skill: "Risk communication",
      category: "GRC",
      beginnerTarget: "Translate technical findings into business impact",
      proofOfSkill: "Executive summary linked to control and risk outcomes"
    }
  ],
  weeklyCadence: [
    "6-8 focused study hours",
    "2-4 hands-on lab sessions",
    "1 documentation/write-up session",
    "1 career block (resume, networking, applications)"
  ],
  starterLabPlatforms: ["TryHackMe", "Hack The Box", "OverTheWire", "PortSwigger Web Security Academy", "CyberDefenders"],
  portfolioBlueprint: [
    "One SOC/detection project",
    "One offensive or appsec assessment report",
    "One cloud hardening or IAM project",
    "One risk/control mapping artifact"
  ]
};
