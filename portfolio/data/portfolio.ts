export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export type NavItem = {
  href: string;
  label: string;
};

export type Pillar = {
  title: string;
  description: string;
};

export type QuickFact = {
  label: string;
  value: string;
};

export type SkillCategory = {
  title: string;
  description: string;
  items: string[];
};

export type ProjectLink = {
  label: string;
  href?: string;
};

export type Project = {
  title: string;
  eyebrow: string;
  summary: string;
  problem: string;
  outcome: string;
  stack: string[];
  highlights: string[];
  links: ProjectLink[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type Certification = {
  name: string;
  status: string;
  detail: string;
  href?: string;
  credentialId?: string;
  certificationNumber?: string;
};

export type TechnicalPractice = {
  title: string;
  description: string;
  href: string;
  tags: string[];
};

export type SiteConfig = {
  siteUrl?: string;
  defaultLocale: Locale;
  locales: readonly Locale[];
};

export type PortfolioContent = {
  metadata: {
    title: string;
    description: string;
    locale: string;
  };
  ui: {
    skipToContent: string;
    languageSwitcherLabel: string;
    mobileSectionNavLabel: string;
    portfolioSnapshot: string;
    technicalRange: string;
    whereIFitBest: string;
    currentFocus: string;
    recruiterQuickScan: string;
    openToOpportunities: string;
    businessLens: string;
    coreStack: string;
    whatStandsOut: string;
    deliveryOutcome: string;
    projectSignal: string;
    projectPrefix: string;
    repository: string;
    viewRepository: string;
    expandableSection: string;
    placeholderNotice: string;
    viewCredential: string;
    credentialIdLabel: string;
    certificationNumberLabel: string;
    backToTop: string;
  };
  navigation: NavItem[];
  header: {
    summary: string;
    projectsLabel: string;
    contactLabel: string;
  };
  hero: {
    availability: string;
    headline: string;
    professionalLine: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    resumeAvailable: string;
    resumeUnavailable: string;
    quickScanPitch: string;
    quickFacts: QuickFact[];
    tags: string[];
    targetRoles: string[];
    pillars: Pillar[];
    fitSummary: string;
    focusSummary: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    panelText: string;
    educationLabel: string;
    education: string;
    locationLabel: string;
  };
  expertise: {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
    items: Project[];
    otherTitle: string;
    otherDescription: string;
    otherItems: Project[];
  };
  hiringCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExperienceItem[];
  };
  certifications: {
    eyebrow: string;
    title: string;
    description: string;
    items: Certification[];
  };
  github: {
    eyebrow: string;
    title: string;
    description: string;
    expandableText: string;
    items: TechnicalPractice[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    detailCards: string[];
    phoneLabel: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    phoneCta: string;
    emailCta: string;
    linkedinCta: string;
    githubCta: string;
  };
  footer: {
    builtWith: string;
  };
};

export const siteConfig: SiteConfig = {
  defaultLocale,
  locales,
  siteUrl: "https://kevinowona.com",
};

export const profile = {
  name: "Kevin Owona",
  location: "Ottawa, Canada",
  education: "Master's degree in Telecommunications and Networking",
};

export const contactLinks = {
  phone: "+16133163657",
  phoneDisplay: "+1 613 316 3657",
  email: "kf.owona@gmail.com",
  linkedin: "https://www.linkedin.com/in/franc-kevin-owona-nguini-575526395",
  github: "https://github.com/KevFranck",
  resume: "",
  website: "",
};

const portfolioContent: Record<Locale, PortfolioContent> = {
  en: {
    metadata: {
      "title": "Kevin Owona | IT Infrastructure, Systems & Cloud",
      "description": "Ottawa-based networking student and Azure Fundamentals certified IT professional with hands-on systems, networking, virtualization and cloud labs, plus software development experience.",
      "locale": "en_CA"
    },
    ui: {
      skipToContent: "Skip to content",
      languageSwitcherLabel: "Language",
      mobileSectionNavLabel: "Section shortcuts",
      portfolioSnapshot: "Portfolio Snapshot",
      technicalRange: "Technical Range",
      whereIFitBest: "Where I fit best",
      currentFocus: "Current Focus",
      recruiterQuickScan: "Recruiter Quick Scan",
      openToOpportunities: "Open to Opportunities",
      businessLens: "Business / Problem Lens",
      coreStack: "Core Stack",
      whatStandsOut: "What Stands Out",
      deliveryOutcome: "Delivery Outcome",
      projectSignal: "Project Signal",
      projectPrefix: "Project",
      repository: "Repository",
      viewRepository: "View Repository",
      expandableSection: "Lab documentation",
      placeholderNotice:
        "Resume available on request.",
      viewCredential: "View credential",
      credentialIdLabel: "Credential ID",
      certificationNumberLabel: "Certification Number",
      backToTop: "Back to top",
    },
    navigation: [
      { href: "#about", label: "About" },
      { href: "#expertise", label: "Expertise" },
      { href: "#projects", label: "Projects" },
      { href: "#experience", label: "Experience" },
      { href: "#certifications", label: "Certifications" },
      { href: "#github", label: "GitHub & Labs" },
      { href: "#contact", label: "Contact" },
    ],
    header: {
      summary: "IT Infrastructure, Systems & Cloud",
      projectsLabel: "Projects",
      contactLabel: "Let's Talk",
    },
    hero: {
      "availability": "Open to junior IT roles, co-op and technical opportunities",
      "headline": "IT Infrastructure, Systems & Cloud",
      "professionalLine": "Linux • Windows Server • Networking • Azure",
      "summary": "I build and troubleshoot IT environments across Linux, Windows Server, networking and cloud. I am studying Computer Systems Technician – Networking at Algonquin College and bring practical experience delivering software and automation for real organizations.",
      "primaryCta": "View Projects",
      "secondaryCta": "Contact Me",
      "resumeAvailable": "Download Resume",
      "resumeUnavailable": "Resume on Request",
      "quickScanPitch": "Hands-on infrastructure labs backed by a telecommunications master's degree, current networking studies and real application delivery experience.",
      "quickFacts": [
        {
          "label": "Current studies",
          "value": "Algonquin College — Computer Systems Technician – Networking (Co-op)"
        },
        {
          "label": "Technical focus",
          "value": "Linux, Windows Server, networking and virtualization"
        },
        {
          "label": "Certified",
          "value": "Microsoft Azure Fundamentals (AZ-900)"
        },
        {
          "label": "Location",
          "value": "Ottawa, Canada"
        }
      ],
      "tags": [
        "RHEL",
        "Windows Server",
        "Cisco",
        "Proxmox VE",
        "Azure",
        "PowerShell",
        "Python"
      ],
      "targetRoles": [
        "Junior Systems Administrator",
        "Network Support Technician",
        "IT Support Technician",
        "Junior Cloud / Infrastructure Administrator",
        "Co-op / Internship"
      ],
      "pillars": [
        {
          "title": "Systems administration",
          "description": "Linux and Windows Server labs: accounts, permissions, services and secure access."
        },
        {
          "title": "Networking & virtualization",
          "description": "Cisco networking, TCP/IP, troubleshooting and Proxmox virtual environments."
        },
        {
          "title": "Cloud & automation",
          "description": "Azure administration learning, scripting, infrastructure as code and automation."
        },
        {
          "title": "Software delivery",
          "description": "React, Django, FastAPI and PostgreSQL experience complements infrastructure skills."
        }
      ],
      "fitSummary": "IT teams supporting reliable systems, networks, users and hybrid infrastructure.",
      "focusSummary": "Building documented infrastructure labs while preparing for RHCSA and AZ-104."
    },
    about: {
      "eyebrow": "About",
      "title": "From telecommunications and software delivery to hands-on IT infrastructure.",
      "description": "I build and troubleshoot IT environments across Linux, Windows Server, networking and cloud. I am studying Computer Systems Technician – Networking at Algonquin College and bring practical experience delivering software and automation for real organizations.",
      "panelText": "My background includes a master's degree in telecommunications and networking, current college studies in Canada, IT support volunteering, and production application delivery. I use my homelab to practice server administration, network troubleshooting, secure remote access, virtualization and cloud integration.",
      "educationLabel": "Education",
      "education": "Computer Systems Technician – Networking (Co-op), Algonquin College — in progress since September 2026; Master's degree in Telecommunications and Networking (2021).",
      "locationLabel": "Location"
    },
    expertise: {
      "eyebrow": "Expertise",
      "title": "Practical skills across systems, networks and cloud.",
      "description": "Skills are grounded in coursework, personal labs and project experience; advanced cloud and Linux topics are being developed through certification-aligned labs.",
      "categories": [
        {
          "title": "Systems administration",
          "description": "Windows and Linux administration practice.",
          "items": [
            "Windows Server",
            "Active Directory (labs)",
            "Windows 11",
            "RHEL",
            "Ubuntu",
            "SSH",
            "systemd",
            "Permissions"
          ]
        },
        {
          "title": "Networking",
          "description": "Network configuration and troubleshooting.",
          "items": [
            "TCP/IP",
            "Subnetting",
            "VLANs",
            "Cisco IOS",
            "Routing & switching",
            "DNS",
            "DHCP",
            "Wireshark"
          ]
        },
        {
          "title": "Virtualization & security",
          "description": "Hands-on homelab and secure access.",
          "items": [
            "Proxmox VE",
            "VMware",
            "Virtual machines",
            "Snapshots",
            "Tailscale",
            "SELinux",
            "firewalld"
          ]
        },
        {
          "title": "Cloud & infrastructure as code",
          "description": "Foundational certification and ongoing cloud labs.",
          "items": [
            "Azure",
            "AWS",
            "Microsoft Entra ID (learning)",
            "Terraform (labs)",
            "Azure CLI (learning)"
          ]
        },
        {
          "title": "Automation & operations",
          "description": "Scripts and tools used in labs and applications.",
          "items": [
            "PowerShell",
            "Bash",
            "Python",
            "Git",
            "GitHub",
            "Docker",
            "n8n"
          ]
        },
        {
          "title": "Software development",
          "description": "Experience delivering real applications and integrations.",
          "items": [
            "React",
            "Next.js",
            "Django",
            "FastAPI",
            "PostgreSQL",
            "REST APIs"
          ]
        }
      ]
    },
    projects: {
      eyebrow: "Selected Projects",
      title: "Infrastructure labs and real-world technical projects.",
      description:
        "Current infrastructure labs come first, followed by applications and automation delivered for organizations.",
      note:
        "Lab projects are explicitly marked in progress. Planned architecture is not presented as deployed production infrastructure.",
      items: [
        {
          "title": "Hybrid Enterprise Infrastructure",
          "eyebrow": "Personal homelab • In progress",
          "summary": "Enterprise-style lab combining Proxmox, Windows Server, RHEL and Azure in a fictional small-company scenario.",
          "problem": "Practice managing local infrastructure and progressively integrating cloud services.",
          "outcome": "Proxmox-based environment and project documentation; hybrid identity, secure connectivity, monitoring and backup are progressive objectives.",
          "stack": [
            "Proxmox VE",
            "Windows Server",
            "RHEL",
            "Azure"
          ],
          "highlights": [
            "Virtualized Windows and Linux environment.",
            "Target architecture includes hybrid identity, networking, monitoring and automation."
          ],
          "links": [
            {
              "label": "View GitHub repository",
              "href": "https://github.com/KevFranck/hybrid-enterprise-infrastructure"
            }
          ]
        },
        {
          "title": "Secure Enterprise Linux Infrastructure",
          "eyebrow": "RHCSA-aligned lab • In progress",
          "summary": "Two RHEL 10 virtual servers with a focus on Linux administration and security.",
          "problem": "Build repeatable, secure Linux server configurations.",
          "outcome": "Initial setup validated: static addressing, administrator accounts, SSH key authentication, SELinux, firewalld and reference snapshots.",
          "stack": [
            "RHEL 10",
            "Proxmox VE",
            "OpenSSH",
            "SELinux",
            "firewalld"
          ],
          "highlights": [
            "Documented server setup and initial troubleshooting.",
            "LVM, systemd, Bash, backup and Podman are progressive learning objectives."
          ],
          "links": [
            {
              "label": "View GitHub repository",
              "href": "https://github.com/KevFranck/secure-enterprise-linux-infrastructure"
            }
          ]
        },
        {
          "title": "Hybrid Azure Enterprise Infrastructure",
          "eyebrow": "AZ-104-aligned lab • In progress",
          "summary": "Cost-conscious learning project connecting a local infrastructure design with Azure.",
          "problem": "Practice Azure identity, governance, compute, networking, storage and monitoring.",
          "outcome": "Architecture and roadmap documented; Azure resources will be implemented and validated progressively.",
          "stack": [
            "Azure",
            "Entra ID",
            "RBAC",
            "Virtual Networks",
            "Proxmox VE"
          ],
          "highlights": [
            "Target architecture and cost-management strategy documented.",
            "Azure prerequisites underway; identity, networking, compute and backup are planned."
          ],
          "links": [
            {
              "label": "View GitHub repository",
              "href": "https://github.com/KevFranck/azure-hybrid-enterprise-infrastructure"
            }
          ]
        },
        {
          title: "CESOC — Print Management System",
          eyebrow: "Full-Stack / Volunteer Developer • May 2026 – July 2026",
          summary:
            "Internal application developed to manage and control print usage at CESOC.",
          problem:
            "The organization needed a practical way to apply print quotas and business rules while giving administrators visibility and control.",
          outcome:
            "Deployed and currently used internally at CESOC.",
          stack: ["React", "FastAPI", "Python", "PostgreSQL"],
          highlights: [
            "React administration interface with FastAPI and Python backend services.",
            "Desktop application in Python, with quota management and business rules.",
            "Administrative and tracking features deployed in CESOC's internal environment.",
          ],
          links: [
            { label: "Private Project" },
          ],
        },
        {
          title: "Black Med Mentorship",
          eyebrow: "Full-Stack Web Developer • Two-developer team • 2026",
          summary:
            "Web platform supporting mentorship and community engagement in the medical field.",
          problem:
            "The platform needed reliable account, event, administrative, and data-management workflows.",
          outcome:
            "Contributed full-stack features as part of a two-developer team.",
          stack: ["React", "Django", "PostgreSQL"],
          highlights: [
            "Authentication, user accounts, and administrative dashboard contributions.",
            "Event management, React interfaces, backend functionality, and PostgreSQL data management.",
          ],
          links: [
            { label: "View Live Website", href: "https://blackmedmentorship.ca" },
          ],
        },
        {
          title: "Bravo Jeunesse — Mosaïque Interculturelle",
          eyebrow: "Sole Full-Stack Developer • February 2026 – April 2026",
          summary:
            "Web application that centralized participant, training, attendance, schedule, and program information management.",
          problem:
            "The Mosaïque Interculturelle program needed one place to organize participant and operational information.",
          outcome:
            "Delivered a centralized application and refined it through user feedback.",
          stack: ["React", "Django"],
          highlights: [
            "Participant, training/session, attendance, and schedule management.",
            "Administrative dashboard features and centralized program data.",
            "Built independently as the sole full-stack developer.",
          ],
          links: [{ label: "Private Project" }],
        },
        {
          title: "ZIM Shipment Tracking Automation",
          eyebrow: "API Integration & Automation",
          summary:
            "Automated workflow that returns shipment-tracking information through WhatsApp by connecting a conversational workflow to the ZIM API.",
          problem:
            "Tracking requests need consistent, timely responses without manual lookup for every message.",
          outcome:
            "WhatsApp → n8n workflow → ZIM API → processed shipment information → automated reply.",
          stack: ["n8n", "REST API", "OAuth2", "WhatsApp", "Webhooks", "Google Sheets"],
          highlights: [
            "ZIM API integration with OAuth2 authentication and shipment-data processing.",
            "Modular n8n workflows, error handling, and English/French automated responses.",
          ],
          links: [{ label: "Client Project" }],
        },
      ],
      otherTitle: "Other projects",
      otherDescription: "Additional application and automation experience.",
      otherItems: [
        {
          title: "Light Web Solutions Website + AI Assistant",
          eyebrow: "Live Project",
          summary: "Business website with a conversational assistant supporting lead qualification, communication, and scheduling.",
          problem: "Service businesses need faster first-contact handling and clearer lead capture.",
          outcome: "Combined web presentation with automation-supported engagement.",
          stack: ["Next.js", "AI Assistant", "Automation"],
          highlights: ["Conversational assistant integrated into the website experience."],
          links: [{ label: "View Live Website", href: "https://www.lightwebsolutions.ca" }],
        },
      ],
    },
    hiringCta: {
      "eyebrow": "Current Fit",
      "title": "Bring practical systems thinking and software delivery experience to your IT team.",
      "description": "I am targeting junior systems, network, infrastructure, cloud and IT support roles, including co-op opportunities.",
      "primaryCta": "Start a Conversation",
      "secondaryCta": "Review Experience"
    },
    experience: {
      eyebrow: "Experience",
      title: "IT support and technical delivery experience.",
      description:
        "Selected work and volunteer experience, alongside practical college and homelab training.",
      items: [
        {
          role: "Full-Stack Developer",
          company: "Bravo Jeunesse — Mosaïque Interculturelle",
          location: "Ottawa, Canada",
          period: "February 2026 – April 2026",
          summary:
            "Sole developer for a web application centralizing program participants, training sessions, attendance, schedules, and administrative data.",
          highlights: [
            "React and Django application delivery.",
            "Improved the application from user feedback.",
          ],
        },
        {
          role: "IT Support / Technical Volunteer",
          company: "CESOC",
          location: "Ottawa, Canada",
          period: "May 2026 – July 2026",
          summary: "Volunteer IT support experience and an internal print-management solution.",
          highlights: [
            "React, FastAPI, Python, and PostgreSQL.",
            "Quota rules, administration, and usage tracking.",
          ],
        },
        {
          role: "Full-Stack Web Developer",
          company: "Black Med Mentorship",
          location: "Canada",
          period: "2026",
          summary:
            "Contributed to a web platform for medical mentorship and community engagement as part of a two-developer team.",
          highlights: [
            "React, Django, and PostgreSQL contributions.",
            "Accounts, administration, events, and backend features.",
          ],
        },
      ],
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Certifications and professional development",
      description:
        "AZ-900 is earned. RHCSA and AZ-104 are currently in preparation, not yet certified.",
      items: [
        {
          name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
          status: "Certified",
          detail: "Credential verified via Microsoft Learn.",
          href: "https://learn.microsoft.com/en-ca/users/kevinowona-0067/credentials/b70f9dede1be1a35",
          credentialId: "B70F9DEDE1BE1A35",
          certificationNumber: "EB51DB-Q4B342",
        },
        {
          "name": "Red Hat Certified System Administrator (RHCSA / EX200)",
          "status": "In preparation",
          "detail": "Hands-on RHEL 10 administration and security lab."
        },
        {
          "name": "Microsoft Certified: Azure Administrator Associate (AZ-104)",
          "status": "In preparation",
          "detail": "Hands-on hybrid Azure infrastructure learning project."
        },
      ],
    },
    github: {
      eyebrow: "GitHub & Labs",
      title:
        "Technical repositories and documented practice.",
      description:
        "Explore public project documentation, implementation notes and infrastructure-as-code practice.",
      expandableText:
        "The featured infrastructure projects link to their public repositories. Documentation records progress, validation and troubleshooting as the labs evolve.",
      items: [
        {
          title: "Terraform AWS Learning Repository",
          description:
            "Ongoing infrastructure-as-code practice covering AWS concepts, provisioning workflows, and hands-on cloud learning.",
          href: "https://github.com/KevFranck/terraform_aws_learning",
          tags: ["Terraform", "AWS", "Infrastructure as Code", "Labs"],
        },
      ],
    },
    contact: {
      "eyebrow": "Contact",
      "title": "Let's discuss your IT infrastructure needs",
      "description": "I am open to junior IT support, systems, networking, cloud and infrastructure opportunities, including co-op positions.",
      "detailCards": [
        "Systems, networking and virtualization practice supported by current college studies.",
        "Software development and automation experience for real operational needs."
      ],
      "phoneLabel": "Phone",
      "emailLabel": "Email",
      "linkedinLabel": "LinkedIn",
      "githubLabel": "GitHub",
      "phoneCta": "Call",
      "emailCta": "Email Me",
      "linkedinCta": "LinkedIn",
      "githubCta": "GitHub"
    },
    footer: {
      builtWith: "Built with Next.js, TypeScript, and a reusable App Router structure.",
    },
  },
  fr: {
    metadata: {
      "title": "Kevin Owona | Systèmes, réseaux & cloud",
      "description": "Étudiant en réseautique à Ottawa, certifié Azure Fundamentals, avec une pratique des systèmes, réseaux, de la virtualisation et du cloud ainsi qu'une expérience en développement logiciel.",
      "locale": "fr_CA"
    },
    ui: {
      skipToContent: "Aller au contenu",
      languageSwitcherLabel: "Langue",
      mobileSectionNavLabel: "Raccourcis de sections",
      portfolioSnapshot: "Vue d'ensemble",
      technicalRange: "Champ technique",
      whereIFitBest: "Ou je peux apporter le plus",
      currentFocus: "Focus actuel",
      recruiterQuickScan: "Lecture rapide recruteur",
      openToOpportunities: "Ouvert aux opportunites",
      businessLens: "Probleme / besoin metier",
      coreStack: "Stack principale",
      whatStandsOut: "Points marquants",
      deliveryOutcome: "Resultat obtenu",
      projectSignal: "Signal projet",
      projectPrefix: "Projet",
      repository: "Depot",
      viewRepository: "Voir le depot",
      expandableSection: "Documentation des laboratoires",
      placeholderNotice:
        "CV disponible sur demande.",
      viewCredential: "Voir le certificat",
      credentialIdLabel: "ID du certificat",
      certificationNumberLabel: "Numero de certification",
      backToTop: "Retour en haut",
    },
    navigation: [
      { href: "#about", label: "A propos" },
      { href: "#expertise", label: "Expertise" },
      { href: "#projects", label: "Projets" },
      { href: "#experience", label: "Experience" },
      { href: "#certifications", label: "Certifications" },
      { href: "#github", label: "GitHub & Labs" },
      { href: "#contact", label: "Contact" },
    ],
    header: {
      summary: "Systèmes, réseaux & cloud",
      projectsLabel: "Projets",
      contactLabel: "Echanger",
    },
    hero: {
      "availability": "Ouvert aux postes TI juniors, stages coop et opportunités techniques",
      "headline": "Systèmes, réseaux & cloud",
      "professionalLine": "Linux • Windows Server • Réseaux • Azure",
      "summary": "Je configure et dépanne des environnements informatiques Linux, Windows Server, réseaux et cloud. Je poursuis le programme Computer Systems Technician – Networking au Collège Algonquin et j'apporte une expérience concrète en développement logiciel et automatisation pour des organisations.",
      "primaryCta": "Voir les projets",
      "secondaryCta": "Me contacter",
      "resumeAvailable": "Télécharger le CV",
      "resumeUnavailable": "CV disponible sur demande",
      "quickScanPitch": "Des laboratoires d'infrastructure concrets, une maîtrise en télécommunications, des études en réseautique et une expérience de livraison applicative.",
      "quickFacts": [
        {
          "label": "Études actuelles",
          "value": "Collège Algonquin — Computer Systems Technician – Networking (Co-op)"
        },
        {
          "label": "Axes techniques",
          "value": "Linux, Windows Server, réseaux et virtualisation"
        },
        {
          "label": "Certification",
          "value": "Microsoft Azure Fundamentals (AZ-900)"
        },
        {
          "label": "Localisation",
          "value": "Ottawa, Canada"
        }
      ],
      "tags": [
        "RHEL",
        "Windows Server",
        "Cisco",
        "Proxmox VE",
        "Azure",
        "PowerShell",
        "Python"
      ],
      "targetRoles": [
        "Administrateur systèmes junior",
        "Technicien réseaux",
        "Technicien support TI",
        "Administrateur infrastructure / cloud junior",
        "Stage coop"
      ],
      "pillars": [
        {
          "title": "Administration systèmes",
          "description": "Laboratoires Linux et Windows Server : comptes, permissions, services et accès sécurisés."
        },
        {
          "title": "Réseaux et virtualisation",
          "description": "Réseaux Cisco, TCP/IP, dépannage et environnements virtualisés Proxmox."
        },
        {
          "title": "Cloud et automatisation",
          "description": "Apprentissage Azure, scripts, infrastructure as code et automatisation."
        },
        {
          "title": "Développement logiciel",
          "description": "L'expérience React, Django, FastAPI et PostgreSQL complète les compétences infrastructure."
        }
      ],
      "fitSummary": "Équipes TI chargées de maintenir les systèmes, les réseaux, le support utilisateur et les infrastructures hybrides.",
      "focusSummary": "Construire et documenter des laboratoires d'infrastructure tout en préparant RHCSA et AZ-104."
    },
    about: {
      "eyebrow": "À propos",
      "title": "Des télécommunications et du développement logiciel vers l'infrastructure TI.",
      "description": "Je configure et dépanne des environnements informatiques Linux, Windows Server, réseaux et cloud. Je poursuis le programme Computer Systems Technician – Networking au Collège Algonquin et j'apporte une expérience concrète en développement logiciel et automatisation pour des organisations.",
      "panelText": "Mon parcours combine un master en télécommunications et réseaux, des études collégiales au Canada, du bénévolat en support TI et la livraison d'applications en production. Mon homelab me permet de pratiquer l'administration des serveurs, le dépannage réseau, les accès distants sécurisés, la virtualisation et l'intégration cloud.",
      "educationLabel": "Formation",
      "education": "Computer Systems Technician – Networking (Co-op), Collège Algonquin — en cours depuis septembre 2026 ; Master en télécommunications et réseaux (2021).",
      "locationLabel": "Localisation"
    },
    expertise: {
      "eyebrow": "Expertise",
      "title": "Des compétences pratiques en systèmes, réseaux et cloud.",
      "description": "Compétences développées par les cours, les laboratoires personnels et les projets ; les sujets avancés Linux et cloud sont approfondis dans le cadre de la préparation aux certifications.",
      "categories": [
        {
          "title": "Administration systèmes",
          "description": "Pratique de l'administration Windows et Linux.",
          "items": [
            "Windows Server",
            "Active Directory (labs)",
            "Windows 11",
            "RHEL",
            "Ubuntu",
            "SSH",
            "systemd",
            "Permissions"
          ]
        },
        {
          "title": "Réseaux",
          "description": "Configuration et dépannage réseau.",
          "items": [
            "TCP/IP",
            "Sous-réseaux",
            "VLAN",
            "Cisco IOS",
            "Routage et commutation",
            "DNS",
            "DHCP",
            "Wireshark"
          ]
        },
        {
          "title": "Virtualisation et sécurité",
          "description": "Homelab et accès sécurisés.",
          "items": [
            "Proxmox VE",
            "VMware",
            "Machines virtuelles",
            "Snapshots",
            "Tailscale",
            "SELinux",
            "firewalld"
          ]
        },
        {
          "title": "Cloud et infrastructure as code",
          "description": "Certification fondamentale et laboratoires cloud en cours.",
          "items": [
            "Azure",
            "AWS",
            "Microsoft Entra ID (apprentissage)",
            "Terraform (labs)",
            "Azure CLI (apprentissage)"
          ]
        },
        {
          "title": "Automatisation et exploitation",
          "description": "Scripts et outils utilisés en laboratoire et en développement.",
          "items": [
            "PowerShell",
            "Bash",
            "Python",
            "Git",
            "GitHub",
            "Docker",
            "n8n"
          ]
        },
        {
          "title": "Développement logiciel",
          "description": "Expérience de livraison d'applications et d'intégrations.",
          "items": [
            "React",
            "Next.js",
            "Django",
            "FastAPI",
            "PostgreSQL",
            "API REST"
          ]
        }
      ]
    },
    projects: {
      eyebrow: "Projets selectionnes",
      title: "Laboratoires d'infrastructure et réalisations techniques concrètes.",
      description:
        "Les laboratoires d'infrastructure actuels sont présentés en premier, suivis des applications et automatisations livrées pour des organisations.",
      note:
        "Les laboratoires sont identifiés comme projets en cours. Les architectures cibles ne sont pas présentées comme des infrastructures de production déployées.",
      items: [
        {
          "title": "Infrastructure hybride d'entreprise",
          "eyebrow": "Homelab personnel • En cours",
          "summary": "Laboratoire associant Proxmox, Windows Server, RHEL et Azure dans un scénario de PME fictive.",
          "problem": "Pratiquer l'administration d'une infrastructure locale et son intégration progressive au cloud.",
          "outcome": "Environnement Proxmox et documentation du projet ; identité hybride, connectivité sécurisée, supervision et sauvegarde sont des objectifs progressifs.",
          "stack": [
            "Proxmox VE",
            "Windows Server",
            "RHEL",
            "Azure"
          ],
          "highlights": [
            "Environnement Windows et Linux virtualisé.",
            "Architecture cible : identité hybride, réseaux, supervision et automatisation."
          ],
          "links": [
            {
              "label": "Voir le dépôt GitHub",
              "href": "https://github.com/KevFranck/hybrid-enterprise-infrastructure"
            }
          ]
        },
        {
          "title": "Infrastructure Linux d'entreprise sécurisée",
          "eyebrow": "Laboratoire RHCSA • En cours",
          "summary": "Deux serveurs virtuels RHEL 10 dédiés à l'administration et à la sécurité Linux.",
          "problem": "Construire des configurations Linux sécurisées et reproductibles.",
          "outcome": "Configuration initiale validée : adressage statique, comptes administrateurs, clés SSH, SELinux, firewalld et snapshots de référence.",
          "stack": [
            "RHEL 10",
            "Proxmox VE",
            "OpenSSH",
            "SELinux",
            "firewalld"
          ],
          "highlights": [
            "Installation et dépannage initial documentés.",
            "LVM, systemd, Bash, sauvegarde et Podman sont des objectifs progressifs."
          ],
          "links": [
            {
              "label": "Voir le dépôt GitHub",
              "href": "https://github.com/KevFranck/secure-enterprise-linux-infrastructure"
            }
          ]
        },
        {
          "title": "Infrastructure hybride Azure d'entreprise",
          "eyebrow": "Laboratoire AZ-104 • En cours",
          "summary": "Projet d'apprentissage à coûts maîtrisés reliant une architecture locale à Azure.",
          "problem": "Pratiquer l'identité, la gouvernance, le calcul, les réseaux, le stockage et la supervision Azure.",
          "outcome": "Architecture et feuille de route documentées ; les ressources Azure seront mises en œuvre et validées progressivement.",
          "stack": [
            "Azure",
            "Entra ID",
            "RBAC",
            "Virtual Networks",
            "Proxmox VE"
          ],
          "highlights": [
            "Architecture cible et stratégie de maîtrise des coûts documentées.",
            "Prérequis Azure en cours ; identité, réseaux, calcul et sauvegarde planifiés."
          ],
          "links": [
            {
              "label": "Voir le dépôt GitHub",
              "href": "https://github.com/KevFranck/azure-hybrid-enterprise-infrastructure"
            }
          ]
        },
        {
          title: "CESOC — Systeme de gestion des impressions",
          eyebrow: "Developpeur Full-Stack benevole • Mai 2026 – Juillet 2026",
          summary:
            "Application interne developpee pour gerer et controler l'utilisation des impressions au CESOC.",
          problem:
            "Le CESOC avait besoin d'appliquer des quotas et regles metier tout en donnant aux administrateurs de la visibilite et du controle.",
          outcome:
            "Deployee et actuellement utilisee en interne au CESOC.",
          stack: ["React", "FastAPI", "Python", "PostgreSQL"],
          highlights: [
            "Interface d'administration React avec services backend FastAPI et Python.",
            "Application desktop Python, gestion des quotas et regles metier.",
            "Fonctions administratives et de suivi dans l'environnement interne du CESOC.",
          ],
          links: [{ label: "Projet prive" }],
        },
        {
          title: "Black Med Mentorship",
          eyebrow: "Developpeur Web Full-Stack • Equipe de deux developpeurs • 2026",
          summary:
            "Plateforme web destinee a faciliter le mentorat et l'engagement communautaire dans le domaine medical.",
          problem:
            "La plateforme avait besoin de workflows fiables de comptes, evenements, administration et gestion des donnees.",
          outcome:
            "Contribution a des fonctionnalites full-stack au sein d'une equipe de deux developpeurs.",
          stack: ["React", "Django", "PostgreSQL"],
          highlights: [
            "Authentification, comptes utilisateurs et tableau de bord administrateur.",
            "Gestion des evenements, interfaces React, backend et donnees PostgreSQL.",
          ],
          links: [{ label: "Voir le site", href: "https://blackmedmentorship.ca" }],
        },
        {
          title: "Bravo Jeunesse — Mosaique Interculturelle",
          eyebrow: "Unique developpeur Full-Stack • Fevrier 2026 – Avril 2026",
          summary:
            "Application web centralisant la gestion des participants, formations, presences, horaires et informations du programme.",
          problem:
            "Le programme Mosaique Interculturelle avait besoin d'un espace unique pour organiser ses informations operationnelles.",
          outcome:
            "Application centralisee livree puis amelioree a partir des retours utilisateurs.",
          stack: ["React", "Django"],
          highlights: [
            "Gestion des participants, formations/sessions, presences et horaires.",
            "Tableau de bord administratif et centralisation des donnees du programme.",
            "Application construite de bout en bout par un unique developpeur.",
          ],
          links: [{ label: "Projet prive" }],
        },
        {
          title: "Automatisation du suivi d'expeditions ZIM",
          eyebrow: "Integration API & Automatisation",
          summary: "Workflow automatise qui fournit des informations de suivi via WhatsApp en se connectant a l'API de ZIM.",
          problem: "Les demandes de suivi necessitent des reponses coherentes et rapides sans recherche manuelle pour chaque message.",
          outcome: "WhatsApp → workflow n8n → API ZIM → traitement des informations → reponse automatisee.",
          stack: ["n8n", "API REST", "OAuth2", "WhatsApp", "Webhooks", "Google Sheets"],
          highlights: [
            "Integration de l'API ZIM avec OAuth2 et traitement des informations d'expedition.",
            "Workflows n8n modulaires, gestion des erreurs et reponses automatisees en francais et anglais.",
          ],
          links: [{ label: "Projet client" }],
        },
      ],
      otherTitle: "Autres projets",
      otherDescription: "Expérience complémentaire en développement et automatisation.",
      otherItems: [
        {
          title: "Site Light Web Solutions + assistant IA",
          eyebrow: "Projet en ligne",
          summary: "Site business avec assistant conversationnel pour la qualification, la communication et la planification.",
          problem: "Les entreprises de services ont besoin de mieux gerer les premiers contacts.",
          outcome: "Presentation web associee a une automatisation de l'engagement.",
          stack: ["Next.js", "Assistant IA", "Automatisation"],
          highlights: ["Assistant conversationnel integre au parcours web."],
          links: [{ label: "Voir le site", href: "https://www.lightwebsolutions.ca" }],
        },
      ],
    },
    hiringCta: {
      "eyebrow": "Positionnement actuel",
      "title": "Une approche pratique des systèmes et une expérience de livraison logicielle pour votre équipe TI.",
      "description": "Je cible les postes juniors en systèmes, réseaux, infrastructure, cloud et support TI, ainsi que les stages coop.",
      "primaryCta": "Démarrer un échange",
      "secondaryCta": "Voir l'expérience"
    },
    experience: {
      eyebrow: "Experience",
      title: "Expérience en support TI et réalisation de projets techniques.",
      description:
        "Expériences professionnelles et bénévoles, complétées par les études et les laboratoires personnels.",
      items: [
        {
          role: "Developpeur Full-Stack",
          company: "Bravo Jeunesse — Mosaique Interculturelle",
          location: "Ottawa, Canada",
          period: "Fevrier 2026 – Avril 2026",
          summary:
            "Unique developpeur d'une application web centralisant participants, formations, presences, horaires et donnees administratives.",
          highlights: [
            "Livraison d'une application React et Django.",
            "Ameliorations apportees a partir des retours utilisateurs.",
          ],
        },
        {
          role: "Bénévole en support TI",
          company: "CESOC",
          location: "Ottawa, Canada",
          period: "Mai 2026 – Juillet 2026",
          summary: "Expérience bénévole en support TI et réalisation d'une solution interne de gestion des impressions.",
          highlights: [
            "React, FastAPI, Python et PostgreSQL.",
            "Regles de quotas, administration et suivi d'utilisation.",
          ],
        },
        {
          role: "Developpeur Web Full-Stack",
          company: "Black Med Mentorship",
          location: "Canada",
          period: "2026",
          summary:
            "Contribution a une plateforme de mentorat medical et d'engagement communautaire au sein d'une equipe de deux developpeurs.",
          highlights: [
            "Contributions React, Django et PostgreSQL.",
            "Comptes, administration, evenements et fonctionnalites backend.",
          ],
        },
      ],
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Certifications et perfectionnement professionnel",
      description:
        "AZ-900 est obtenue. RHCSA et AZ-104 sont en préparation et ne sont pas encore obtenues.",
      items: [
        {
          name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
          status: "Certifie",
          detail: "Certification verifiee via Microsoft Learn.",
          href: "https://learn.microsoft.com/en-ca/users/kevinowona-0067/credentials/b70f9dede1be1a35",
          credentialId: "B70F9DEDE1BE1A35",
          certificationNumber: "EB51DB-Q4B342",
        },
        {
          "name": "Red Hat Certified System Administrator (RHCSA / EX200)",
          "status": "En préparation",
          "detail": "Laboratoire d'administration et de sécurisation RHEL 10."
        },
        {
          "name": "Microsoft Certified: Azure Administrator Associate (AZ-104)",
          "status": "En préparation",
          "detail": "Projet pratique d'infrastructure hybride Azure."
        },
      ],
    },
    github: {
      eyebrow: "GitHub & Labs",
      title:
        "Dépôts techniques et pratique documentée.",
      description:
        "Découvrez les documentations publiques, les notes de mise en œuvre et les exercices d'infrastructure as code.",
      expandableText:
        "Les laboratoires d'infrastructure présentés ci-dessus renvoient à leurs dépôts publics. La documentation suit leur progression, les validations et les dépannages.",
      items: [
        {
          title: "Depot d'apprentissage Terraform AWS",
          description:
            "Pratique continue de l'infrastructure as code autour d'AWS, du provisioning et de l'apprentissage cloud.",
          href: "https://github.com/KevFranck/terraform_aws_learning",
          tags: ["Terraform", "AWS", "Infrastructure as Code", "Labs"],
        },
      ],
    },
    contact: {
      "eyebrow": "Contact",
      "title": "Échangeons sur vos besoins en infrastructure TI",
      "description": "Je suis ouvert aux opportunités juniors en support TI, systèmes, réseaux, cloud et infrastructure, ainsi qu'aux stages coop.",
      "detailCards": [
        "Pratique des systèmes, réseaux et de la virtualisation, renforcée par mes études actuelles.",
        "Expérience en développement logiciel et automatisation de besoins opérationnels."
      ],
      "phoneLabel": "Téléphone",
      "emailLabel": "Email",
      "linkedinLabel": "LinkedIn",
      "githubLabel": "GitHub",
      "phoneCta": "Appeler",
      "emailCta": "Envoyer un email",
      "linkedinCta": "LinkedIn",
      "githubCta": "GitHub"
    },
    footer: {
      builtWith: "Construit avec Next.js, TypeScript et une architecture App Router reutilisable.",
    },
  },
};

export function getPortfolioContent(locale: Locale) {
  return portfolioContent[locale];
}
