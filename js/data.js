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
    tagline:
      "Bridging computational systems biology, large-scale proteomics, and artificial intelligence to uncover the molecular architecture of human diseases and accelerate therapeutic discovery."
  },

  links: [
    {
      label: "Google Scholar",
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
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
      title: "Agentic AI & Lab-in-the-Loop Discovery",
      description:
        "Building autonomous agentic AI frameworks and lab-in-the-loop workflows for genomics and proteomics—tightly coupling computational prediction with experimental feedback alongside biomedical imaging, metabolomics, and biosignal models.",
      tags: ["Agentic AI", "Lab-in-the-Loop", "Genomics & Proteomics"]
    }
  ],

  aiSystems: {
    pipeline: [
      { step: "01", label: "Multi-Omics & Literature", sub: "Proteomics · scRNA-seq · Spatial · Genomics" },
      { step: "02", label: "Knowledge Graphs & Structure", sub: "PPI Complexes · 3D Modeling · Pathways" },
      { step: "03", label: "Agentic AI & Deep Learning", sub: "Autonomous Workflows · Target Scoring" },
      { step: "04", label: "Lab-in-the-Loop Validation", sub: "Experimental Feedback · Iterative Refinement" }
    ],
    pillars: [
      {
        badge: "Agentic Workflows",
        title: "Agentic AI for Genomics & Proteomics",
        description:
          "Developing autonomous multi-agent AI frameworks that orchestrate bioinformatics tools, integrate proteomics and genomics datasets, perform grounded literature synthesis, and accelerate end-to-end systems biology analysis.",
        tags: ["Multi-Agent Systems", "Tool-Use LLMs", "Genomics & Proteomics"]
      },
      {
        badge: "Graph Intelligence",
        title: "Knowledge Graph–Guided Therapeutic Discovery",
        description:
          "Constructing heterogeneous biomedical knowledge graphs linking proteins, macromolecular complexes, disease phenotypes, and small molecules to uncover mechanistic targets and drug repurposing candidates.",
        tags: ["Knowledge Graphs", "Graph ML", "Drug Repurposing"]
      },
      {
        badge: "Closed-Loop AI",
        title: "Lab-in-the-Loop & Molecular Modeling",
        description:
          "Combining structural bioinformatics, protein interaction modeling, and active-learning prioritization in iterative lab-in-the-loop cycles—turning computational predictions into testable experimental hypotheses.",
        tags: ["Lab-in-the-Loop", "Molecular Modeling", "Structural AI"]
      },
      {
        badge: "Multimodal ML",
        title: "Explainable & Multimodal Biomedical AI",
        description:
          "Applying transformers, deep representation learning, and interpretable AI (SHAP) across high-dimensional single-cell/spatial omics, small-molecule metabolomics, medical imaging, and physiological signals.",
        tags: ["Explainable AI", "Single-Cell ML", "Multimodal Models"]
      }
    ]
  },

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
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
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
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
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
        "Contributed to comparative bacterial genomics and genome-wide association studies (GWAS) targeting antimicrobial resistance (AMR)."
      ]
    }
  ],

  education: [
    {
      degree: "Ph.D. in Computational Systems Biology",
      status: "In Progress",
      institution: "University of Regina — Department of Biochemistry (Babu Lab)",
      location: "Regina, SK, Canada",
      details:
        "Research in large-scale proteomics, protein–protein interaction networks, structural bioinformatics, single-cell/spatial omics, AI-driven drug discovery, and agentic AI for genomics and proteomics."
    },
    {
      degree: "M.S. in Biochemistry",
      status: "",
      institution: "University of Regina — Department of Biochemistry",
      location: "Regina, SK, Canada",
      details:
        "Graduate research in computational systems biology, proteomics network analysis, and disease mechanisms at the Babu Lab."
    },
    {
      degree: "M.S. in Computer Science and Engineering",
      status: "",
      institution: "", // Optional: add university name & graduation year
      location: "",
      details:
        "Graduate training in machine learning, deep learning, biomedical computer vision, and physiological signal processing."
    },
    {
      degree: "B.S. in Biomedical Engineering",
      status: "",
      institution: "", // Optional: add university name & graduation year
      location: "",
      details:
        "Undergraduate foundation in biomedical instrumentation, biosignal analysis, medical imaging, and quantitative biology."
    }
  ]
};
