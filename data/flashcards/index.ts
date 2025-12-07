export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

export interface ModuleFlashcards {
  moduleId: string;
  title: string;
  cards: Flashcard[];
}

export const flashcards: Record<string, ModuleFlashcards> = {
  introduction: {
    moduleId: "introduction",
    title: "Introduction Flashcards",
    cards: [
      {
        id: "intro-fc-1",
        front: "What is the throughput capacity of Studio 7 Flex?",
        back: "96 samples per run in a standard 96-well plate format",
        category: "specifications"
      },
      {
        id: "intro-fc-2",
        front: "What is the typical run time for Studio 7 Flex assays?",
        back: "60-90 minutes from sample to result",
        category: "specifications"
      },
      {
        id: "intro-fc-3",
        front: "How many fluorescence detection channels does the system have?",
        back: "5 channels: FAM, HEX/VIC, ROX, Cy5, and Cy5.5",
        category: "specifications"
      },
      {
        id: "intro-fc-4",
        front: "What temperature accuracy does Studio 7 Flex maintain?",
        back: "±0.5°C across its operating range",
        category: "specifications"
      },
      {
        id: "intro-fc-5",
        front: "What biosafety level is required for patient specimens?",
        back: "BSL-2 practices - all specimens considered potentially infectious",
        category: "safety"
      },
      {
        id: "intro-fc-6",
        front: "What PPE is required when handling patient specimens?",
        back: "Gloves, lab coat, and eye protection (safety glasses or face shield)",
        category: "safety"
      },
      {
        id: "intro-fc-7",
        front: "What type of CLIA certificate is required for Studio 7 Flex testing?",
        back: "High-complexity testing certificate",
        category: "regulatory"
      },
      {
        id: "intro-fc-8",
        front: "What is the purpose of internal controls in PCR assays?",
        back: "Monitor sample adequacy, extraction efficiency, and detect PCR inhibition",
        category: "quality-control"
      },
      {
        id: "intro-fc-9",
        front: "What is the CLIA minimum retention period for test results?",
        back: "2 years",
        category: "regulatory"
      },
      {
        id: "intro-fc-10",
        front: "Can you modify an FDA-cleared assay protocol?",
        back: "No - must follow package insert exactly. Modifications require complete revalidation",
        category: "regulatory"
      }
    ]
  },
  setup: {
    moduleId: "setup",
    title: "Setup & Configuration Flashcards",
    cards: [
      {
        id: "setup-fc-1",
        front: "What clearance is required around the instrument for ventilation?",
        back: "Minimum 6 inches on all sides",
        category: "installation"
      },
      {
        id: "setup-fc-2",
        front: "What is the operating temperature range for Studio 7 Flex?",
        back: "15-30°C ambient temperature, 20-80% humidity non-condensing",
        category: "installation"
      },
      {
        id: "setup-fc-3",
        front: "How often should optical calibration be performed?",
        back: "Every 6 months or 500 runs, whichever comes first",
        category: "calibration"
      },
      {
        id: "setup-fc-4",
        front: "When must temperature verification be performed?",
        back: "Quarterly or after any instrument movement",
        category: "calibration"
      },
      {
        id: "setup-fc-5",
        front: "What is the recommended minimum password length?",
        back: "8 characters minimum, 12+ recommended with mixed case, numbers, and special characters",
        category: "software"
      },
      {
        id: "setup-fc-6",
        front: "How often should passwords be changed?",
        back: "Every 90 days for regulatory compliance",
        category: "software"
      },
      {
        id: "setup-fc-7",
        front: "Can laboratory staff open the instrument housing for cleaning?",
        back: "No - no user-serviceable parts inside. Contact ThermoFisher service only",
        category: "maintenance"
      },
      {
        id: "setup-fc-8",
        front: "What plate types are compatible with Studio 7 Flex?",
        back: "Standard 96-well semi-skirted or fully-skirted PCR plates with optical-grade seals",
        category: "consumables"
      },
      {
        id: "setup-fc-9",
        front: "How do you clean the optical window in the sample drawer?",
        back: "Use optical-grade lens paper with 70% ethanol, wipe in circular motion from center outward",
        category: "maintenance"
      },
      {
        id: "setup-fc-10",
        front: "What should you do after moving the instrument to a new location?",
        back: "Perform temperature verification to ensure accuracy after any movement",
        category: "calibration"
      }
    ]
  },
  respiratory: {
    moduleId: "respiratory",
    title: "Respiratory Panel Flashcards",
    cards: [
      {
        id: "resp-fc-1",
        front: "What is the preferred respiratory specimen type?",
        back: "Nasopharyngeal swab collected with proper technique",
        category: "specimen"
      },
      {
        id: "resp-fc-2",
        front: "What does a Ct value <30 indicate?",
        back: "Strong positive result with high viral load",
        category: "interpretation"
      },
      {
        id: "resp-fc-3",
        front: "What does internal control failure mean?",
        back: "Insufficient sample, extraction failure, or PCR inhibition present",
        category: "quality-control"
      },
      {
        id: "resp-fc-4",
        front: "When should you add the internal control to samples?",
        back: "Before extraction - to monitor the entire process from extraction through PCR",
        category: "procedure"
      },
      {
        id: "resp-fc-5",
        front: "How should swabs be stored if not tested immediately?",
        back: "Refrigerate at 2-8°C (stable 48 hours) or freeze at -20°C (stable 1 month)",
        category: "specimen"
      },
      {
        id: "resp-fc-6",
        front: "What action should you take if the negative control is positive?",
        back: "Do not report any results - indicates contamination. Decontaminate and rerun entire batch",
        category: "troubleshooting"
      },
      {
        id: "resp-fc-7",
        front: "Are respiratory pathogen co-infections common?",
        back: "Yes - report all detected pathogens. Common combinations include RSV + Rhinovirus",
        category: "interpretation"
      },
      {
        id: "resp-fc-8",
        front: "What is the proper NP swab insertion depth in adults?",
        back: "5-7 cm until resistance is met at the nasopharynx",
        category: "specimen"
      },
      {
        id: "resp-fc-9",
        front: "How long is the typical respiratory panel run time?",
        back: "Approximately 90 minutes including RT and PCR cycling",
        category: "procedure"
      },
      {
        id: "resp-fc-10",
        front: "Does a negative PCR result rule out respiratory infection?",
        back: "No - pathogen may be below detection limit or not included in panel",
        category: "interpretation"
      }
    ]
  },
  uti: {
    moduleId: "uti",
    title: "UTI Panel Flashcards",
    cards: [
      {
        id: "uti-fc-1",
        front: "What is the most common cause of UTIs?",
        back: "Escherichia coli (70-85% of UTIs)",
        category: "pathogens"
      },
      {
        id: "uti-fc-2",
        front: "How long can urine be stored at room temperature?",
        back: "Maximum 2 hours at room temperature, then must be refrigerated",
        category: "specimen"
      },
      {
        id: "uti-fc-3",
        front: "What does a Ct <25 indicate for uropathogens?",
        back: "Very high bacterial load (>10^6 CFU/mL)",
        category: "interpretation"
      },
      {
        id: "uti-fc-4",
        front: "When is reflex culture most important?",
        back: "For resistant organism history, Pseudomonas detection, or complicated UTI",
        category: "procedure"
      },
      {
        id: "uti-fc-5",
        front: "What is the purpose of the human DNA control?",
        back: "Verifies sample adequacy (sufficient cells collected) and detects PCR inhibition",
        category: "quality-control"
      },
      {
        id: "uti-fc-6",
        front: "Should you centrifuge urine before PCR testing?",
        back: "Yes - centrifuge and test the bacterial pellet, not the supernatant",
        category: "procedure"
      },
      {
        id: "uti-fc-7",
        front: "Can PCR detect bacteria in patients on antibiotics?",
        back: "Yes - PCR detects DNA regardless of bacterial viability",
        category: "interpretation"
      },
      {
        id: "uti-fc-8",
        front: "What is a polymicrobial UTI?",
        back: "Detection of multiple organisms (occurs in 10-15% of UTIs) - report all detected",
        category: "interpretation"
      },
      {
        id: "uti-fc-9",
        front: "Is first morning void required for PCR?",
        back: "No - while it has highest concentration, not required with sensitive PCR methods",
        category: "specimen"
      },
      {
        id: "uti-fc-10",
        front: "What is the limitation of PCR vs. culture for UTI?",
        back: "PCR doesn't provide antibiotic susceptibility data - may need reflex culture",
        category: "interpretation"
      }
    ]
  },
  sti: {
    moduleId: "sti",
    title: "STI Panel Flashcards",
    cards: [
      {
        id: "sti-fc-1",
        front: "What is the most common bacterial STI?",
        back: "Chlamydia trachomatis",
        category: "pathogens"
      },
      {
        id: "sti-fc-2",
        front: "What urine specimen is preferred for male STI testing?",
        back: "First-catch urine (first 10-30 mL) without cleansing",
        category: "specimen"
      },
      {
        id: "sti-fc-3",
        front: "How long should patients avoid urinating before STI urine collection?",
        back: "At least 1 hour, preferably 2 hours",
        category: "specimen"
      },
      {
        id: "sti-fc-4",
        front: "When should positive gonorrhea results be reflexed to culture?",
        back: "All positive NG results should reflex to culture for susceptibility testing",
        category: "procedure"
      },
      {
        id: "sti-fc-5",
        front: "Can minors consent for STI testing without parents?",
        back: "Yes - most states allow minor consent for STI testing without parental notification",
        category: "regulatory"
      },
      {
        id: "sti-fc-6",
        front: "Are vaginal swabs self-collected or clinician-collected better?",
        back: "Both have similar sensitivity - self-collected improves patient acceptance",
        category: "specimen"
      },
      {
        id: "sti-fc-7",
        front: "When should test of cure be performed after treatment?",
        back: "Wait 3-4 weeks after treatment to avoid false positives from dead organism DNA",
        category: "interpretation"
      },
      {
        id: "sti-fc-8",
        front: "Is test of cure routinely recommended for Chlamydia?",
        back: "No - but retest at 3 months to detect reinfection is recommended",
        category: "procedure"
      },
      {
        id: "sti-fc-9",
        front: "Which STIs are reportable to public health?",
        back: "Chlamydia and gonorrhea are reportable in most states",
        category: "regulatory"
      },
      {
        id: "sti-fc-10",
        front: "What is the treatment for CT/NG co-infection?",
        back: "Ceftriaxone 500mg IM for NG + Doxycycline or Azithromycin for CT",
        category: "clinical"
      }
    ]
  },
  maintenance: {
    moduleId: "maintenance",
    title: "Maintenance & Calibration Flashcards",
    cards: [
      {
        id: "maint-fc-1",
        front: "When should daily maintenance be performed?",
        back: "At the start of each workday or before running samples",
        category: "schedule"
      },
      {
        id: "maint-fc-2",
        front: "How do you clean optical surfaces?",
        back: "Use only optical-grade lens paper with 70% ethanol - never use regular paper towels",
        category: "procedure"
      },
      {
        id: "maint-fc-3",
        front: "How often is optical calibration required?",
        back: "Every 6 months or 500 runs, whichever comes first",
        category: "schedule"
      },
      {
        id: "maint-fc-4",
        front: "What is the acceptable temperature verification range?",
        back: "Within ±0.5°C of target at all test points",
        category: "calibration"
      },
      {
        id: "maint-fc-5",
        front: "Can you spray cleaners directly into the drawer?",
        back: "No - always apply to cloth first to prevent liquid intrusion",
        category: "procedure"
      },
      {
        id: "maint-fc-6",
        front: "What should you do if the system shows amber status?",
        back: "Do not run samples until the issue is investigated and resolved",
        category: "troubleshooting"
      },
      {
        id: "maint-fc-7",
        front: "How often should performance qualification be done?",
        back: "Annually or after any major service or repair",
        category: "schedule"
      },
      {
        id: "maint-fc-8",
        front: "What minimum free disk space should be maintained?",
        back: "At least 20% free disk space for proper operation",
        category: "software"
      },
      {
        id: "maint-fc-9",
        front: "Can expired reagents be used if stored properly?",
        back: "No - never use expired reagents as it impacts accuracy and invalidates results",
        category: "quality-control"
      },
      {
        id: "maint-fc-10",
        front: "What is the typical LED light source lifespan?",
        back: "Approximately 50,000 hours (5-7 years typical usage)",
        category: "specifications"
      }
    ]
  },
  troubleshooting: {
    moduleId: "troubleshooting",
    title: "Troubleshooting & QC Flashcards",
    cards: [
      {
        id: "ts-fc-1",
        front: "What is the #1 rule of contamination prevention?",
        back: "Never bring amplified products (post-PCR) back to pre-PCR areas",
        category: "contamination"
      },
      {
        id: "ts-fc-2",
        front: "What should you do if the negative control is positive?",
        back: "Do not report any results - indicates contamination. Investigate and decontaminate",
        category: "quality-control"
      },
      {
        id: "ts-fc-3",
        front: "What bleach concentration is used for decontamination?",
        back: "10% bleach solution with 10 minutes contact time",
        category: "contamination"
      },
      {
        id: "ts-fc-4",
        front: "How often should Levey-Jennings charts be reviewed?",
        back: "Weekly (minimum) to detect trends or shifts in QC performance",
        category: "quality-control"
      },
      {
        id: "ts-fc-5",
        front: "What does the Westgard 1-3s rule mean?",
        back: "One QC value exceeding 3 standard deviations from mean - rejection criterion",
        category: "quality-control"
      },
      {
        id: "ts-fc-6",
        front: "What is the CLIA minimum record retention period?",
        back: "2 years for test results, QC records, and most documentation",
        category: "regulatory"
      },
      {
        id: "ts-fc-7",
        front: "Is proficiency testing required for CLIA labs?",
        back: "Yes - minimum twice per year for each analyte tested",
        category: "regulatory"
      },
      {
        id: "ts-fc-8",
        front: "What does Error T-001 indicate?",
        back: "Temperature control failure - check ventilation, fans, and room temperature",
        category: "troubleshooting"
      },
      {
        id: "ts-fc-9",
        front: "What does Error O-002 indicate?",
        back: "Fluorescence signal out of range - clean optics or check plate/seal type",
        category: "troubleshooting"
      },
      {
        id: "ts-fc-10",
        front: "What indicates amplicon contamination?",
        back: "Negative controls positive, all samples positive, or erratic positive results",
        category: "contamination"
      }
    ]
  }
};

