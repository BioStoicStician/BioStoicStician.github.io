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
    // Add your preferred email and optional headshot / CV file paths here:
    email: "", // e.g., "sakib.hossain@uregina.ca"
    photo: "", // e.g., "assets/profile.jpg"
    cvUrl: "", // e.g., "assets/Sakib_Abrar_Hossain_CV.pdf"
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
    "My overarching goal is to bridge computational innovation and experimental biology, translating complex biological data into mechanistic insights and actionable therapeutic opportunities."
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
    "Neurodegenerative Diseases",
    "AI-Driven Drug Discovery",
    "Molecular Modeling",
    "Knowledge Graph Therapeutics",
    "Agentic AI for Genomics & Proteomics",
    "Medical Computer Vision",
    "Biosignal Processing"
  ],

  researchPillars: [
    {
      number: "01",
      title: "Proteomics & Interactome Networks",
      description:
        "Mapping macromolecular assemblies and protein–protein interaction networks from large-scale mass spectrometry proteomics to decode conserved functional communities in mitochondrial and neurodegenerative disorders.",
      tags: ["Proteomics", "PPI Networks", "Mitochondrial Biology"]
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
      title: "Agentic AI & Translational Biomedical ML",
      description:
        "Building autonomous agentic AI frameworks for genomics and proteomics analysis alongside deep learning methods for medical imaging, clinical metabolomics, and physiological biosignals.",
      tags: ["Agentic AI", "Genomics & Proteomics", "Biomedical AI"]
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
    },
    {
      title:
        "A Comprehensive Machine Learning Approach for COVID-19 Target Discovery in the Small-Molecule Metabolome",
      authors:
        "M. S. I. Sumon, M. S. A. Hossain, H. Al-Sulaiti, H. M. Yassine, M. E. H. Chowdhury, et al.",
      venue: "Metabolites",
      year: 2025,
      category: "systems-biology",
      categoryLabel: "Systems Biology & Omics",
      featured: true,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Metabolomics", "Target Discovery", "Explainable AI"]
    },
    {
      title:
        "CardioTabNet: A novel hybrid transformer model for heart disease prediction using tabular medical data",
      authors:
        "M. S. I. Sumon, M. S. B. Islam, M. S. Rahman, M. S. A. Hossain, et al.",
      venue: "Health Information Science and Systems",
      year: 2025,
      category: "clinical-ml",
      categoryLabel: "Biosignals & Clinical ML",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Transformers", "Clinical Informatics", "Cardiology"]
    },
    {
      title:
        "Classification of glioma grade and Ki-67 level prediction in MRI data: A SHAP-driven interpretation",
      authors: "E. H. Bhuiyan, M. M. Khan, S. A. Hossain, et al.",
      venue: "Computerized Medical Imaging and Graphics",
      year: 2025,
      category: "medical-ai",
      categoryLabel: "Medical AI & Imaging",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Neuro-Oncology", "MRI", "Explainable AI"]
    },
    {
      title:
        "Enhancing Influenza Detection through Integrative Machine Learning and Nasopharyngeal Metabolomic Profiling",
      authors: "S. A. Hossain, et al.",
      venue: "Diagnostics",
      year: 2024,
      category: "systems-biology",
      categoryLabel: "Systems Biology & Omics",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Metabolomics", "Biomarker Discovery", "Machine Learning"]
    },
    {
      title:
        "TB-CXRNet: Tuberculosis and Drug-Resistant Tuberculosis Detection Technique Using Chest X-ray Images",
      authors: "S. A. Hossain, M. E. H. Chowdhury, et al.",
      venue: "Cognitive Computation",
      year: 2024,
      category: "medical-ai",
      categoryLabel: "Medical AI & Imaging",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Medical Imaging", "Deep Learning", "Drug Resistance"]
    },
    {
      title:
        "Deep Learning Framework for Liver Segmentation from T1-Weighted MRI Images",
      authors: "M. S. A. Hossain, et al.",
      venue: "Sensors",
      year: 2023,
      category: "medical-ai",
      categoryLabel: "Medical AI & Imaging",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["MRI Segmentation", "Computer Vision"]
    },
    {
      title:
        "A Deep Learning-Based Automatic Segmentation and 3D Visualization Technique for Intracranial Hemorrhage Detection Using Computed Tomography Images",
      authors: "M. S. A. Hossain, et al.",
      venue: "Diagnostics",
      year: 2023,
      category: "medical-ai",
      categoryLabel: "Medical AI & Imaging",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Neuroimaging", "CT Segmentation", "3D Visualization"]
    },
    {
      title:
        "BIO-CXRNET: A robust multimodal stacking machine learning technique for mortality risk prediction of COVID-19 patients using chest X-ray images and clinical data",
      authors: "T. Rahman, M. S. A. Hossain, M. E. H. Chowdhury, et al.",
      venue: "Multimodal Clinical AI Study",
      year: 2023,
      category: "clinical-ml",
      categoryLabel: "Biosignals & Clinical ML",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Multimodal AI", "Clinical Risk Prediction"]
    },
    {
      title:
        "Emotional State Classification from MUSIC-Based Features of Multichannel EEG Signals",
      authors: "M. S. A. Hossain, et al.",
      venue: "Bioengineering",
      year: 2023,
      category: "clinical-ml",
      categoryLabel: "Biosignals & Clinical ML",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["EEG", "Biosignal Processing", "Neural Engineering"]
    },
    {
      title:
        "QUCoughScope: An Intelligent Application to Detect COVID-19 Patients Using Cough and Breath Sounds",
      authors: "M. S. A. Hossain, M. E. H. Chowdhury, et al.",
      venue: "Diagnostics",
      year: 2022,
      category: "clinical-ml",
      categoryLabel: "Biosignals & Clinical ML",
      featured: false,
      url: "https://scholar.google.com/citations?user=KjJ28s4AAAAJ",
      tags: ["Acoustic Biomarkers", "Digital Health", "Deep Learning"]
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
    },
    {
      role: "Bioinformatics & Biomedical AI Research Collaborator",
      organization: "Academic & Genomic Research Collaborations (NGRI / Clinical Partners)",
      organizationUrl: "",
      location: "Dhaka, Bangladesh · International",
      period: "Prior & Ongoing Collaborations",
      highlights: [
        "Collaborated on bacterial genome characterization, clinical informatics, and multimodal predictive modeling for respiratory, cardiovascular, and neurological conditions.",
        "Authored peer-reviewed studies spanning biomedical engineering, EEG signal processing, and translational healthcare AI."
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
      status: "Completed",
      institution: "University of Regina — Department of Biochemistry",
      location: "Regina, SK, Canada",
      details:
        "Graduate research in computational systems biology, proteomics network analysis, and disease mechanisms at the Babu Lab."
    },
    {
      degree: "M.S. in Computer Science and Engineering",
      status: "Completed",
      institution: "", // Optional: add university name & graduation year
      location: "",
      details:
        "Graduate training in machine learning, deep learning, biomedical computer vision, and physiological signal processing."
    },
    {
      degree: "B.S. in Biomedical Engineering",
      status: "Completed",
      institution: "", // Optional: add university name & graduation year
      location: "",
      details:
        "Undergraduate foundation in biomedical instrumentation, biosignal analysis, medical imaging, and quantitative biology."
    }
  ]
};
