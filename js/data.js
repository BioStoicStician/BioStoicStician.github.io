/**
 * Site content configuration for Sakib Abrar Hossain.
 * Update any field below (e.g., email, photo path, CV path, degree institutions/dates,
 * or new publications) and the website will update automatically.
 */
window.SITE_DATA = {
  profile: {
    name: "Sakib Abrar Hossain",
    shortName: "S. A. Hossain",
    initials: "SH",
    role: "PhD Researcher in Computational Systems Biology",
    statusBadge: "PhD Researcher · Computational Systems Biology",
    department: "Department of Biochemistry",
    labName: "Babu Lab",
    labUrl: "https://babulab.ca/",
    institution: "University of Regina",
    institutionUrl: "https://www.uregina.ca/",
    location: "Regina, SK, Canada",
    // Optional headshot file path (e.g., "assets/profile.jpg"):
    photo: "",
    orcid: "0000-0002-5000-761X",
    scopusId: "57202418009",
    wikidataId: "Q142468462",
    tagline:
      "Bridging computational systems biology, large-scale proteomics, and artificial intelligence to uncover the molecular architecture of human diseases and accelerate therapeutic discovery."
  },

  links: [
    {
      label: "Google Scholar",
      url: "https://scholar.google.com/citations?user=TB1ACNsAAAAJ",
      icon: "scholar",
      primary: true
    },
    {
      label: "ResearchGate",
      url: "https://www.researchgate.net/profile/Sakib-Hossain-27",
      icon: "researchgate",
      primary: true
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/sakib-abrar-hossain-765773185/",
      icon: "linkedin",
      primary: true
    },
    {
      label: "ORCID",
      url: "https://orcid.org/0000-0002-5000-761X",
      icon: "orcid",
      primary: false
    },
    {
      label: "GitHub",
      url: "https://github.com/BioStoicStician",
      icon: "github",
      primary: false
    },
    {
      label: "Babu Lab",
      url: "https://babulab.ca/",
      icon: "lab",
      primary: false
    }
  ],

  about: [
    "My research lies at the intersection of <strong>computational systems biology, bioinformatics, and artificial intelligence</strong>, with a particular focus on understanding the molecular architecture of human diseases.",
    "I integrate <strong>large-scale proteomics, protein–protein interaction networks, structural bioinformatics, and single-cell and spatial omics</strong> to decipher disease mechanisms, particularly in <strong>mitochondrial disorders</strong> and <strong>neurodegenerative diseases</strong>.",
    "My research also extends to <strong>AI-driven drug discovery, molecular modeling, knowledge graph–guided therapeutic discovery</strong>, and the development of <strong>agentic AI frameworks for genomics and proteomics</strong>.",
    "My overarching goal is to bridge computational innovation and experimental biology through <strong>lab-in-the-loop</strong> discovery—iteratively coupling AI-driven hypothesis generation with experimental validation to translate complex biological data into mechanistic insights and actionable therapeutic opportunities."
  ],

  keywords: [
    "Computational Systems Biology",
    "Bioinformatics",
    "Artificial Intelligence",
    "Large-Scale Proteomics",
    "Protein–Protein Interaction Networks",
    "Structural Bioinformatics",
    "Single-Cell & Spatial Omics",
    "Mitochondrial Disorders",
    "Neurodegenerative Disease Pathogenesis",
    "AI-Driven Drug Discovery",
    "Molecular Modeling",
    "Knowledge Graph Therapeutics",
    "Agentic AI for Genomics & Proteomics",
    "Lab-in-the-Loop Discovery",
    "Medical Computer Vision",
    "Biosignal Processing"
  ],

  researchImpact: {
    lastUpdated: "December 2026",
    sources: [
      {
        platform: "Google Scholar",
        url: "https://scholar.google.com/citations?user=TB1ACNsAAAAJ",
        citations: "540",
        hIndex: "13",
        extraLabel: "i10-index",
        extraValue: "14"
      },
      {
        platform: "ResearchGate",
        url: "https://www.researchgate.net/profile/Sakib-Hossain-27",
        citations: "510",
        hIndex: "13",
        extraLabel: "",
        extraValue: ""
      }
    ],
    metrics: [
      { value: "26", label: "Total Journal Articles", accent: "teal" },
      {
        value: "123.5",
        label: "Cumulative Journal Impact Factor",
        accent: "cyan",
        tooltip:
          "Descriptive publication metric (not a standardized measure of individual research impact): sum of Journal Impact Factors across 26 published journal articles, excluding preprints, conference papers, and book chapters."
      },
      { value: "4.75", label: "Average Journal Impact Factor", accent: "teal" },
      { value: "17", label: "Unique Journals", accent: "violet" },
      { value: "2", label: "Nature Communications", accent: "amber" },
      { value: "18.1", label: "Highest Journal Impact Factor", accent: "cyan" }
    ],
    resources: [
      {
        value: "3",
        label: "Interactive R Shiny Web Portals",
        detail: "yeastportaldb · scov2db · ecoliessportal"
      },
      {
        value: "11",
        label: "Public GitHub Repositories",
        detail: "Portfolio, bioinformatics & archived ML/embedded codebases"
      }
    ],
    coauthorInstitutions: [
      "University of Regina",
      "University of Toronto",
      "UCLA",
      "Stanford University",
      "University of Oxford",
      "McGill University",
      "Yale University",
      "Weill Cornell Medicine",
      "Icahn School of Medicine at Mount Sinai",
      "University of Illinois Chicago (UIC)",
      "University of Nottingham",
      "Qatar University",
      "Carleton University",
      "University of New Brunswick"
    ],
    methodologicalNote:
      "Data source: Google Scholar, ResearchGate publication records, and the latest available Journal Impact Factors (last updated: December 2026). Cumulative Journal Impact Factor is presented as a descriptive publication metric, not a standardized measure of individual research impact; it is calculated by summing the Journal Impact Factors for individual published journal articles (excluding preprints, conference papers, and book chapters), using 2025 Impact Factors wherever available and the 2023 Impact Factor for Neural Computing and Applications."
  },

  researchPillars: [
    {
      number: "01",
      title: "Neurodegenerative & Mitochondrial Disease Pathogenesis",
      description:
        "Deciphering the molecular mechanisms of neurodegenerative disease pathogenesis and mitochondrial disorders through large-scale mass spectrometry proteomics, protein–protein interaction networks, and conserved macromolecular assemblies.",
      tags: ["Neurodegenerative Disease Pathogenesis", "Proteomics & PPI", "Mitochondrial Biology"]
    },
    {
      number: "02",
      title: "Structural Bioinformatics & Multi-Omics",
      description:
        "Integrating structural bioinformatics and molecular modeling with single-cell and spatial omics to resolve cellular vulnerability and mechanistic pathways across human disease states.",
      tags: ["Structural Bioinformatics", "Single-Cell Omics", "Spatial Omics"]
    },
    {
      number: "03",
      title: "AI & Knowledge Graph Therapeutics",
      description:
        "Designing machine learning models, biomedical knowledge graphs, and molecular modeling pipelines to prioritize druggable targets and accelerate therapeutic discovery and repurposing.",
      tags: ["AI Drug Discovery", "Knowledge Graphs", "Molecular Modeling"]
    },
    {
      number: "04",
      title: "Lab-in-the-Loop & Agentic AI Discovery",
      description:
        "Building lab-in-the-loop workflows and autonomous agentic AI frameworks for genomics and proteomics—iteratively coupling computational prediction with wet-lab experimental feedback alongside biomedical imaging, metabolomics, and biosignal models.",
      tags: ["Lab-in-the-Loop", "Agentic AI", "Genomics & Proteomics"]
    }
  ],

  portals: [
    {
      name: "Yeast Mitochondrial Connectivity Portal",
      slug: "yeastportaldb",
      url: "https://babulab-uofr.shinyapps.io/yeastportaldb/",
      status: "Published · Nature Communications (2026)",
      published: true,
      role: "Lead Developer · R Shiny",
      description:
        "Interactive web database accompanying the global yeast mitochondrial connectivity map. Enables exploration of mitochondrial protein–protein interaction (mtPPI) networks, heteromeric assemblies, and cross-species conservation of human disease–linked orthologs.",
      tags: ["Mitochondrial PPI", "Protein Complexes", "Cross-Species Conservation"]
    },
    {
      name: "SARS-CoV-2 Human Interactome Portal",
      slug: "scov2db",
      url: "https://babulab-uofr.shinyapps.io/scov2db/",
      status: "Published · Nature Communications (2025)",
      published: true,
      role: "Lead Developer · R Shiny",
      description:
        "Interactive bioinformatics portal for exploring human protein interaction networks of ancestral and variant SARS-CoV-2 across organ-specific cells and bodily fluids, including mass spectrometry datasets and remodeled host protein complexes.",
      tags: ["Virus–Host PPI", "Mass Spectrometry", "Variant Interactomics"]
    },
    {
      name: "E. coli Essentiality & Systems Portal",
      slug: "ecoliessportal",
      url: "https://babulab-uofr.shinyapps.io/ecoliessportal/",
      status: "Manuscript in Preparation",
      published: false,
      role: "Lead Developer · R Shiny",
      description:
        "Interactive data visualization and query platform for exploring Escherichia coli essential gene systems and functional interaction datasets from the Babu Lab (pre-publication resource).",
      tags: ["E. coli", "Essential Genes", "Systems Biology"]
    }
  ],

  publications: [
    {
      title:
        "Global mitochondrial connectivity map reveals the landscape of yeast functional assemblies and conserved protein communities",
      authors:
        "M. Jessulat, S. Phanse, H. Aoki, K. Broderick, Q. Zhang, I. Gomes Castro, N. A. Novales, S. A. Hossain, et al., M. Babu",
      venue: "Nature Communications",
      year: 2026,
      category: "systems-biology",
      categoryLabel: "Systems Biology & Omics",
      featured: true,
      url: "https://scholar.google.com/citations?user=TB1ACNsAAAAJ",
      portalUrl: "https://babulab-uofr.shinyapps.io/yeastportaldb/",
      portalLabel: "Interactive Portal (yeastportaldb)",
      tags: ["Mitochondrial Proteomics", "PPI Networks", "Babu Lab"]
    },
    {
      title:
        "Human protein interaction networks of ancestral and variant SARS-CoV-2 in organ-specific cells and bodily fluids",
      authors:
        "K. Broderick, M. T. Moutaoufik, S. A. Hossain, M. M. Hossain, et al., M. Babu",
      venue: "Nature Communications",
      year: 2025,
      category: "systems-biology",
      categoryLabel: "Systems Biology & Omics",
      featured: true,
      url: "https://scholar.google.com/citations?user=TB1ACNsAAAAJ",
      portalUrl: "https://babulab-uofr.shinyapps.io/scov2db/",
      portalLabel: "Interactive Portal (scov2db)",
      tags: ["Interactomics", "Mass Spectrometry", "Babu Lab"]
    }
  ],

  experience: [
    {
      role: "Graduate Research Assistant & PhD Researcher",
      organization: "Babu Lab, Department of Biochemistry — University of Regina",
      organizationUrl: "https://babulab.ca/",
      location: "Regina, SK, Canada",
      period: "Aug 2023 – Present",
      highlights: [
        "Conducting doctoral and graduate research in computational systems biology under Dr. Mohan Babu, integrating large-scale proteomics, protein–protein interaction networks, structural bioinformatics, and single-cell/spatial omics.",
        "Investigating mitochondrial macromolecular assemblies and molecular mechanisms underlying mitochondrial and neurodegenerative disorders.",
        "Developing AI-driven therapeutic discovery pipelines, knowledge graph–guided target prioritization models, and agentic AI workflows for genomics and proteomics."
      ]
    },
    {
      role: "Research Engineer",
      organization: "Machine Learning Research Group, Qatar University",
      organizationUrl: "",
      location: "Doha, Qatar",
      period: "Aug 2021 – Jul 2023",
      highlights: [
        "Engineered deep learning and computer vision frameworks for biomedical imaging across MRI, CT, and chest X-ray modalities (organ/lesion segmentation, disease severity assessment, and 3D visualization).",
        "Built machine learning pipelines for physiological biosignals (EEG, ECG, PPG), clinical electronic health records, and small-molecule metabolomics biomarker discovery.",
        "Developed embedded engineering solutions, scalable backend services, and DevOps infrastructure to deploy and maintain production research applications and data pipelines.",
        "Contributed to comparative bacterial genomics and genome-wide association studies (GWAS) targeting antimicrobial resistance (AMR)."
      ]
    }
  ],

  education: [
    {
      degree: "PhD in Computational Systems Biology",
      status: "In Progress",
      institution: "University of Regina — Department of Biochemistry (Babu Lab)",
      location: "Regina, SK, Canada",
      details: ""
    },
    {
      degree: "MSc in Biochemistry",
      status: "",
      institution: "University of Regina — Department of Biochemistry",
      location: "Regina, SK, Canada",
      details: ""
    },
    {
      degree: "MSc in Computer Science and Engineering",
      status: "",
      institution: "",
      location: "",
      details: ""
    },
    {
      degree: "BSc in Biomedical Engineering",
      status: "",
      institution: "",
      location: "",
      details: ""
    }
  ]
};
