// A slide uses a local asset (or a stack of assets) or the card's existing canvas.
// "focus" is a viewing rectangle within a complete, unmodified publication figure.
const by = ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"];
const nd = ["CC BY-NC-ND 4.0", "https://creativecommons.org/licenses/by-nc-nd/4.0/"];
const lab = "© 2026 Babu Lab, University of Regina";
const sources = {
  ess: { name: "Essentialome portal", url: "https://babulab-uofr.shinyapps.io/ecoliessportal/", credit: lab },
  yeast: { name: "Yeast connectivity portal", url: "https://babulab-uofr.shinyapps.io/yeastportaldb/", credit: lab },
  paper: { name: "Nature Communications", url: "https://doi.org/10.1038/s41467-026-72525-2",
    credit: "Jessulat et al. (2026)", licence: nd },
  bg: { name: "BG-AGT preprint", url: "https://arxiv.org/abs/2612.38052",
    credit: "Audri, Hossain et al. (2026)" },
  histology: { name: "Int. J. Comput. Intell. Syst.", url: "https://doi.org/10.1007/s44196-026-01273-4",
    credit: "Shahriar et al. (2026)", licence: nd },
  mri: { name: "Sensors", url: "https://doi.org/10.3390/s23218890",
    credit: "Hossain et al. (2023)", licence: by },
  ct: { name: "Diagnostics", url: "https://doi.org/10.3390/diagnostics13152537",
    credit: "Khan et al. (2023)", licence: by },
  eeg: { name: "Bioengineering", url: "https://doi.org/10.3390/bioengineering10010099",
    credit: "Hossain et al. (2023)", licence: by },
  concept: { name: "Conceptual animation", credit: "Sakib Abrar Hossain" }
};

// Use smaller local copies on the cards. Small portal panels stay at native resolution.
export const sizes = {
  proteomics: [570, 1380], "protein-profiles": [760, 1833], compartments: [760, 2000],
  contacts: [760, 2000], localization: [1800, 3437], complexes: [1850, 3437],
  histopathology: [784, 1499], "liver-mri": [760, 2373], "brain-ct": [760, 2462],
  "eeg-music": [760, 1321], architecture: [810, 2517], request: [810, 1504],
  execution: [810, 1820], "data-flow": [810, 2526], benchmark: [810, 2526]
};

function figure(file, source, panel, title, description, options = {}) {
  return { file, source: sources[source], panel, title, description, ...options };
}

const comp = "computational-biology/";
const mito = "mitochondrial-biology/";
const model = "structural-bioinformatics/";
const drug = "drug-discovery/";
const med = "medical-imaging/";
const bg = "agentic-ai/";
const localization = mito + "localization";
const concept = (title, description) => figure(null, "concept", "", title, description);

export const galleries = {
  systems: [
    figure(comp + "chromosome.svg", "ess", "", "Essential genes by biological process",
      "Each tick marks an essential gene along the E. coli K-12 chromosome. Colour identifies the biological process."),
    figure(comp + "correlations", "ess", "", "Genetic interaction profiles",
      "Red and blue edges show positive and negative correlations between genetic interaction profiles."),
    figure(comp + "proteomics", "yeast", "", "From mass spectra to a network",
      "The yeast study used affinity purification and mass spectrometry to identify interacting proteins and score the connections between them."),
    figure(comp + "protein-profiles", "yeast", "", "Clusters of interacting proteins",
      "Four heatmaps compare protein interaction profiles across the outer membrane, intermembrane space, matrix and inner membrane."),
    concept("Molecular networks and cell states",
      "An illustration of how researchers represent interactions, molecular communities and single-cell expression patterns.")
  ],
  mito: [
    figure(mito + "contacts", "yeast", "", "Mitochondrial contact sites",
      "The yeast cell diagram locates contacts with the vacuole, peroxisome and endoplasmic reticulum. The insets show proteins at each contact."),
    concept("Mitochondria in an axon",
      "A conceptual view of mitochondrial transport along a neuron and the folds of the inner mitochondrial membrane."),
    figure(localization, "paper", "5d", "Mitochondrial localization",
      "Confocal images compare the mitochondrial stain with tagged Rcf3 in yeast. The bottom row overlays the two channels. Scale bar, 5 μm.",
      { focus: [777, 943, 500, 694] }),
    figure(mito + "compartments", "yeast", "", "Interactions across compartments",
      "Ribbons connect proteins in the same or different mitochondrial compartments. Non-mitochondrial proteins and those with unknown locations appear at right."),
    figure(localization, "paper", "5a", "Respiratory protein assemblies",
      "The network places Rcf3 among respiratory chain complexes and the mitochondrial contact site and cristae organizing system (MICOS).",
      { focus: [106, 13, 964, 655] })
  ],
  structure: [
    figure(model + "assemblies", "ess", "", "Multiprotein assemblies",
      "Two views of bacterial cell division machinery from the Essentialome project. The colour keys identify individual protein subunits.", { inspect: true }),
    figure([model + "ftsz", model + "ftsk"], "ess", "", "Interacting subunits and interfaces",
      "Surface models show YihA alongside FtsZ and FtsK. The enlarged ribbon views locate individual residues at each interface."),
    figure(model + "ftsi", "ess", "", "The YihA–FtsI interface",
      "The surface model and ribbon detail show the position of residue G153 at the predicted protein interface."),
    figure(localization, "paper", "5g", "Residue-level molecular contacts",
      "The AlphaFold-Multimer model shows Rcf3 with MICOS subunits. The insets mark contacts with Mic60 and Mic27.",
      { focus: [1131, 19, 1040, 723] }),
    figure(model + "complexes", "paper", "4c–e", "Yeast protein complex architecture",
      "Interaction maps appear alongside AlphaFold-Multimer models of yeast complexes 555 and 345. The blots show the corresponding interaction experiments.",
      // The clip leaves out a label from the neighbouring panel f. Full figure shows it.
      { focus: [1497, 14, 1910, 918], clip: "polygon(0 0, 100% 0, 100% 100%, 8% 100%, 8% 94%, 0 94%)" })
  ],
  drug: [
    figure(drug + "binding-site", "ess", "", "Molecular recognition at a GTP site",
      "The Essentialome overview maps the GTP-binding site on YihA. The coloured segments locate regions around the site.", { inspect: true }),
    figure(drug + "binding-pocket", "ess", "", "Inside the GTP-binding pocket",
      "A close-up from the Essentialome study places labelled amino acids around the binding pocket.", { inspect: true }),
    figure(drug + "predicted-pose", "ess", "", "A predicted binding pose",
      "The portal illustrates a proposed protein–ligand configuration. The pose is a structural prediction.", { inspect: true }),
    concept("Screening and analogue discovery",
      "A screening plate, molecular graph and related structures illustrate a design cycle using familiar salicylates.")
  ],
  medical: [
    figure(med + "histopathology", "histology", "9", "Explaining tissue classification",
      "Original histopathology patches appear above their corresponding Grad-CAM maps. Warmer colours indicate higher activation."),
    figure(med + "liver-mri", "mri", "10", "Liver segmentation on MRI",
      "The yellow contours compare reference liver masks with predictions from generalized and specialized networks on T1-weighted MRI."),
    figure(med + "brain-ct", "ct", "10", "3D reconstruction from brain CT",
      "The red overlays compare reference and predicted intracranial haemorrhage masks on reconstructed brain volumes."),
    figure(med + "eeg-music", "eeg", "8c", "Spectral analysis of EEG signals",
      "This MUSIC spectrum shows frequency across EEG channels after corrupted channels were excluded before channel reduction.")
  ],
  agents: [
    figure(bg + "architecture", "bg", "1", "Multi-agent system architecture",
      "BG-AGT connects a conversational interface to a main agent, specialized agents and a separate tool execution engine."),
    figure(bg + "request", "bg", "2a", "How agents handle a request",
      "The main agent can answer, look up information or delegate a request. A specialist can reuse an existing result or request another run."),
    figure(bg + "execution", "bg", "2b", "The tool execution cycle",
      "The run manager checks inputs, prepares a workspace, invokes the tool in a container and returns its outputs."),
    figure(bg + "data-flow", "bg", "2c", "Data flow between analysis tools",
      "Coloured paths track file formats through the integrated scientific workflows."),
    figure(bg + "benchmark", "bg", "3b", "Benchmarking 15 language models",
      "Each row represents a language model. The coloured markers distinguish correct actions, deviations, incorrect actions and incorrect answers.")
  ]
};
