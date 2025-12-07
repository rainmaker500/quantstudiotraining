export interface QuizQuestion {
  id: string;
  type: "multiple-choice" | "true-false" | "scenario";
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface ModuleQuiz {
  moduleId: string;
  title: string;
  passingScore: number;
  questions: QuizQuestion[];
}

export const quizzes: Record<string, ModuleQuiz> = {
  introduction: {
    moduleId: "introduction",
    title: "Introduction to Studio 7 Flex Quiz",
    passingScore: 80,
    questions: [
      {
        id: "intro-1",
        type: "multiple-choice",
        question: "What is the maximum throughput capacity of the Studio 7 Flex system per run?",
        options: ["48 samples", "96 samples", "384 samples", "192 samples"],
        correctAnswer: 1,
        explanation: "The Studio 7 Flex can process up to 96 samples per run in a standard 96-well plate format.",
        difficulty: "easy"
      },
      {
        id: "intro-2",
        type: "multiple-choice",
        question: "What is the typical run time for a Studio 7 Flex PCR assay?",
        options: ["30-45 minutes", "60-90 minutes", "2-3 hours", "4-6 hours"],
        correctAnswer: 1,
        explanation: "Most Studio 7 Flex assays complete in 60-90 minutes from sample to result.",
        difficulty: "easy"
      },
      {
        id: "intro-3",
        type: "multiple-choice",
        question: "How many fluorescence detection channels does the Studio 7 Flex have?",
        options: ["3 channels", "4 channels", "5 channels", "6 channels"],
        correctAnswer: 2,
        explanation: "The Studio 7 Flex has 5 fluorescence detection channels: FAM, HEX/VIC, ROX, Cy5, and Cy5.5.",
        difficulty: "easy"
      },
      {
        id: "intro-4",
        type: "true-false",
        question: "The Studio 7 Flex system is FDA-cleared for in vitro diagnostic use.",
        correctAnswer: "true",
        explanation: "The Studio 7 Flex is FDA-cleared and CE-marked for clinical diagnostic use.",
        difficulty: "easy"
      },
      {
        id: "intro-5",
        type: "multiple-choice",
        question: "Which biosafety level practices are required when working with patient specimens on the Studio 7 Flex?",
        options: ["BSL-1", "BSL-2", "BSL-3", "BSL-4"],
        correctAnswer: 1,
        explanation: "BSL-2 practices are required as all patient specimens should be considered potentially infectious.",
        difficulty: "medium"
      },
      {
        id: "intro-6",
        type: "multiple-choice",
        question: "What PPE is mandatory when handling patient specimens for PCR testing?",
        options: ["Only gloves", "Gloves and lab coat only", "Gloves, lab coat, and eye protection", "Full face respirator"],
        correctAnswer: 2,
        explanation: "Gloves, lab coat, and eye protection are required PPE for handling potentially infectious materials.",
        difficulty: "easy"
      },
      {
        id: "intro-7",
        type: "true-false",
        question: "Laboratories using the Studio 7 Flex for patient testing must hold a CLIA certificate for high-complexity testing.",
        correctAnswer: "true",
        explanation: "PCR testing is classified as high-complexity under CLIA and requires appropriate certification.",
        difficulty: "easy"
      },
      {
        id: "intro-8",
        type: "multiple-choice",
        question: "What is the purpose of the internal control in Studio 7 Flex assays?",
        options: [
          "To calibrate the instrument",
          "To monitor sample adequacy and detect inhibition",
          "To identify the patient",
          "To measure reagent concentration"
        ],
        correctAnswer: 1,
        explanation: "Internal controls monitor the entire testing process and detect issues like insufficient sample or PCR inhibition.",
        difficulty: "medium"
      },
      {
        id: "intro-9",
        type: "scenario",
        question: "A quality control positive control fails to amplify in a run. All patient samples are negative. What action should you take?",
        options: [
          "Report all negative results since they agree with controls",
          "Do not report any results and investigate the reagents",
          "Report results with a disclaimer about the positive control",
          "Only report results for samples that were clearly negative"
        ],
        correctAnswer: 1,
        explanation: "When positive controls fail, no results can be reported until the issue is investigated and resolved. The run cannot be validated.",
        difficulty: "hard"
      },
      {
        id: "intro-10",
        type: "multiple-choice",
        question: "What is the minimum CLIA record retention period for test results?",
        options: ["6 months", "1 year", "2 years", "5 years"],
        correctAnswer: 2,
        explanation: "CLIA requires retention of test results for a minimum of 2 years.",
        difficulty: "medium"
      },
      {
        id: "intro-11",
        type: "true-false",
        question: "It is acceptable to modify an FDA-cleared assay protocol to improve performance without revalidation.",
        correctAnswer: "false",
        explanation: "FDA-cleared assays must be used exactly as specified in the package insert. Modifications require complete revalidation.",
        difficulty: "medium"
      },
      {
        id: "intro-12",
        type: "multiple-choice",
        question: "What temperature range accuracy does the Studio 7 Flex maintain?",
        options: ["±0.5°C", "±1.0°C", "±2.0°C", "±5.0°C"],
        correctAnswer: 0,
        explanation: "The Studio 7 Flex maintains temperature accuracy within ±0.5°C across its operating range.",
        difficulty: "medium"
      }
    ]
  },
  setup: {
    moduleId: "setup",
    title: "Machine Setup & Configuration Quiz",
    passingScore: 80,
    questions: [
      {
        id: "setup-1",
        type: "multiple-choice",
        question: "What is the minimum clearance required on all sides of the Studio 7 Flex for ventilation?",
        options: ["2 inches", "4 inches", "6 inches", "12 inches"],
        correctAnswer: 2,
        explanation: "A minimum of 6 inches clearance is required on all sides for proper ventilation and heat dissipation.",
        difficulty: "easy"
      },
      {
        id: "setup-2",
        type: "true-false",
        question: "The Studio 7 Flex should be placed in direct sunlight to maintain visibility of the screen.",
        correctAnswer: "false",
        explanation: "The instrument must NOT be placed in direct sunlight as temperature fluctuations can affect performance.",
        difficulty: "easy"
      },
      {
        id: "setup-3",
        type: "multiple-choice",
        question: "What type of electrical connection is required for the Studio 7 Flex?",
        options: [
          "Standard outlet with other equipment",
          "Dedicated grounded outlet, 110-240V AC",
          "Three-phase industrial power",
          "Battery backup system"
        ],
        correctAnswer: 1,
        explanation: "A dedicated grounded electrical outlet rated for 110-240V AC, 50/60 Hz is required.",
        difficulty: "medium"
      },
      {
        id: "setup-4",
        type: "multiple-choice",
        question: "When should optical calibration be performed?",
        options: [
          "Daily before testing",
          "Every 6 months or 500 runs",
          "Only when installing new software",
          "Every 24 months"
        ],
        correctAnswer: 1,
        explanation: "Optical calibration is required every 6 months or after 500 runs, whichever comes first.",
        difficulty: "medium"
      },
      {
        id: "setup-5",
        type: "scenario",
        question: "After moving the instrument to a new location, what calibration procedure must be performed?",
        options: [
          "No calibration needed",
          "Optical calibration only",
          "Temperature verification",
          "Both optical and temperature calibration"
        ],
        correctAnswer: 2,
        explanation: "Temperature verification must be performed after any instrument movement to ensure accuracy.",
        difficulty: "medium"
      },
      {
        id: "setup-6",
        type: "true-false",
        question: "User accounts can be shared among multiple operators to simplify workflow.",
        correctAnswer: "false",
        explanation: "Each operator must have individual credentials for proper audit trail and regulatory compliance.",
        difficulty: "easy"
      },
      {
        id: "setup-7",
        type: "multiple-choice",
        question: "What is the recommended minimum password length for user accounts?",
        options: ["4 characters", "6 characters", "8 characters", "16 characters"],
        correctAnswer: 2,
        explanation: "Minimum 8 characters is recommended for password security, with 12+ being ideal.",
        difficulty: "easy"
      },
      {
        id: "setup-8",
        type: "multiple-choice",
        question: "How often should passwords be changed per recommended policy?",
        options: ["Every 30 days", "Every 90 days", "Every 180 days", "Never, unless compromised"],
        correctAnswer: 1,
        explanation: "Passwords should be changed every 90 days for optimal security and regulatory compliance.",
        difficulty: "medium"
      },
      {
        id: "setup-9",
        type: "true-false",
        question: "The Studio 7 Flex instrument housing can be opened by laboratory staff for internal cleaning.",
        correctAnswer: "false",
        explanation: "Never open the instrument housing. There are no user-serviceable parts. Contact ThermoFisher service for internal issues.",
        difficulty: "easy"
      },
      {
        id: "setup-10",
        type: "multiple-choice",
        question: "What is the acceptable temperature range for operating the Studio 7 Flex?",
        options: ["0-10°C", "15-30°C", "20-40°C", "10-50°C"],
        correctAnswer: 1,
        explanation: "The operating environment should be maintained between 15-30°C for optimal performance.",
        difficulty: "medium"
      }
    ]
  },
  respiratory: {
    moduleId: "respiratory",
    title: "Respiratory Panel Testing Quiz",
    passingScore: 80,
    questions: [
      {
        id: "resp-1",
        type: "multiple-choice",
        question: "What is the preferred specimen type for respiratory pathogen testing in males?",
        options: ["Sputum", "Blood", "Nasopharyngeal swab", "Saliva"],
        correctAnswer: 2,
        explanation: "Nasopharyngeal swab is the preferred specimen type for respiratory pathogen detection.",
        difficulty: "easy"
      },
      {
        id: "resp-2",
        type: "true-false",
        question: "A Ct value of 38 is considered a strong positive result.",
        correctAnswer: "false",
        explanation: "A Ct value of 38 is a weak positive or borderline. Strong positives typically have Ct < 30.",
        difficulty: "medium"
      },
      {
        id: "resp-3",
        type: "scenario",
        question: "A sample shows no target amplification, but the internal control (RNase P) also fails to amplify. What is the most likely explanation?",
        options: [
          "The patient is truly negative",
          "Insufficient sample or PCR inhibition",
          "Contamination",
          "Instrument malfunction"
        ],
        correctAnswer: 1,
        explanation: "Internal control failure indicates insufficient sample collection, extraction failure, or PCR inhibition.",
        difficulty: "hard"
      },
      {
        id: "resp-4",
        type: "multiple-choice",
        question: "What action should be taken if the internal control fails but the target is positive?",
        options: [
          "Report as negative",
          "Likely valid positive - report with note about IC",
          "Request new specimen",
          "Do not report"
        ],
        correctAnswer: 1,
        explanation: "When target is positive with IC failure, it's likely a valid positive (organism DNA is abundant). Report with note about low cellular content.",
        difficulty: "hard"
      },
      {
        id: "resp-5",
        type: "multiple-choice",
        question: "How should a sample be transported if it cannot be tested within 4 hours?",
        options: [
          "Leave at room temperature",
          "Refrigerate at 2-8°C",
          "Freeze at -20°C immediately",
          "Discard and collect new sample"
        ],
        correctAnswer: 1,
        explanation: "Samples in VTM should be refrigerated at 2-8°C if not tested within 4 hours (stable for 48 hours refrigerated).",
        difficulty: "medium"
      },
      {
        id: "resp-6",
        type: "true-false",
        question: "The negative control showing amplification indicates high viral load in samples.",
        correctAnswer: "false",
        explanation: "Negative control amplification indicates contamination. No results should be reported.",
        difficulty: "easy"
      },
      {
        id: "resp-7",
        type: "scenario",
        question: "A respiratory panel detects both Influenza A and RSV in the same sample. What should you do?",
        options: [
          "Report only the pathogen with lower Ct value",
          "Report both pathogens - co-infections occur",
          "Repeat the test as this is likely error",
          "Report as invalid"
        ],
        correctAnswer: 1,
        explanation: "Co-infections are common with respiratory pathogens. Report all detected organisms.",
        difficulty: "medium"
      },
      {
        id: "resp-8",
        type: "multiple-choice",
        question: "What is the proper swab insertion depth for nasopharyngeal collection in adults?",
        options: ["1-2 cm", "3-4 cm", "5-7 cm", "10-12 cm"],
        correctAnswer: 2,
        explanation: "The swab should be inserted approximately 5-7 cm in adults until resistance is met at the nasopharynx.",
        difficulty: "medium"
      },
      {
        id: "resp-9",
        type: "multiple-choice",
        question: "When should the internal control be added to samples?",
        options: [
          "After PCR amplification",
          "Before extraction",
          "During plate setup",
          "After extraction"
        ],
        correctAnswer: 1,
        explanation: "Internal control should be added BEFORE extraction to monitor the entire process from extraction through PCR.",
        difficulty: "medium"
      },
      {
        id: "resp-10",
        type: "true-false",
        question: "A negative PCR result definitively rules out respiratory infection.",
        correctAnswer: "false",
        explanation: "A negative result doesn't rule out infection. The pathogen may be below detection limit or not included in the panel.",
        difficulty: "medium"
      }
    ]
  },
  uti: {
    moduleId: "uti",
    title: "UTI Panel Testing Quiz",
    passingScore: 80,
    questions: [
      {
        id: "uti-1",
        type: "multiple-choice",
        question: "What is the most common bacterial cause of UTIs?",
        options: ["Klebsiella pneumoniae", "Escherichia coli", "Enterococcus faecalis", "Pseudomonas aeruginosa"],
        correctAnswer: 1,
        explanation: "E. coli causes 70-85% of urinary tract infections.",
        difficulty: "easy"
      },
      {
        id: "uti-2",
        type: "true-false",
        question: "Urine samples should be centrifuged before PCR testing to concentrate bacteria.",
        correctAnswer: "false",
        explanation: "For UTI PCR panel, centrifuge the urine and test the pellet, not the supernatant. Don't centrifuge for direct testing methods.",
        difficulty: "medium"
      },
      {
        id: "uti-3",
        type: "multiple-choice",
        question: "What is the maximum time urine can be stored at room temperature before testing?",
        options: ["30 minutes", "2 hours", "8 hours", "24 hours"],
        correctAnswer: 1,
        explanation: "Urine should be tested within 2 hours at room temperature or refrigerated for longer storage.",
        difficulty: "medium"
      },
      {
        id: "uti-4",
        type: "scenario",
        question: "A UTI panel detects E. coli and Enterococcus faecalis. The patient is symptomatic. What should you report?",
        options: [
          "Report only E. coli as it's most common",
          "Report both organisms - polymicrobial UTI",
          "Report as contamination",
          "Request new specimen"
        ],
        correctAnswer: 1,
        explanation: "Polymicrobial infections occur in 10-15% of UTIs. Report both organisms in symptomatic patients.",
        difficulty: "medium"
      },
      {
        id: "uti-5",
        type: "multiple-choice",
        question: "What does a low Ct value (< 25) for a uropathogen typically indicate?",
        options: [
          "Contamination",
          "Low bacterial load",
          "Very high bacterial load (>10^6 CFU/mL)",
          "Invalid result"
        ],
        correctAnswer: 2,
        explanation: "Ct < 25 indicates very high bacterial load, typically greater than 10^6 CFU/mL.",
        difficulty: "medium"
      },
      {
        id: "uti-6",
        type: "true-false",
        question: "PCR can detect bacteria in patients currently on antibiotics, unlike culture.",
        correctAnswer: "true",
        explanation: "PCR detects bacterial DNA regardless of viability, so it works even if antibiotics have killed the bacteria.",
        difficulty: "easy"
      },
      {
        id: "uti-7",
        type: "multiple-choice",
        question: "When is reflex urine culture most important?",
        options: [
          "For all positive PCR results",
          "For patients with resistant organism history or Pseudomonas detection",
          "Only for negative PCR results",
          "Culture is never needed with PCR"
        ],
        correctAnswer: 1,
        explanation: "Reflex culture is important for antibiotic susceptibility testing, especially with resistant organisms or Pseudomonas.",
        difficulty: "hard"
      },
      {
        id: "uti-8",
        type: "scenario",
        question: "An asymptomatic pregnant patient has E. coli detected by PCR. What should be done?",
        options: [
          "No treatment needed - asymptomatic",
          "Treat - asymptomatic bacteriuria in pregnancy requires treatment",
          "Repeat test",
          "Wait for symptoms to develop"
        ],
        correctAnswer: 1,
        explanation: "Asymptomatic bacteriuria in pregnancy must be treated to prevent complications like pyelonephritis and preterm delivery.",
        difficulty: "hard"
      },
      {
        id: "uti-9",
        type: "multiple-choice",
        question: "What is the purpose of the human DNA control in the UTI panel?",
        options: [
          "To identify the patient",
          "To verify sample adequacy and detect inhibition",
          "To measure urine concentration",
          "To detect contamination"
        ],
        correctAnswer: 1,
        explanation: "Human DNA control verifies that adequate cellular material was collected and detects PCR inhibition.",
        difficulty: "medium"
      },
      {
        id: "uti-10",
        type: "true-false",
        question: "First morning void is required for accurate PCR testing.",
        correctAnswer: "false",
        explanation: "While first morning void has highest bacterial concentration, it's not required with sensitive PCR methods.",
        difficulty: "easy"
      }
    ]
  },
  sti: {
    moduleId: "sti",
    title: "STI Panel Testing Quiz",
    passingScore: 80,
    questions: [
      {
        id: "sti-1",
        type: "multiple-choice",
        question: "What is the most common bacterial sexually transmitted infection?",
        options: [
          "Neisseria gonorrhoeae",
          "Chlamydia trachomatis",
          "Trichomonas vaginalis",
          "Mycoplasma genitalium"
        ],
        correctAnswer: 1,
        explanation: "Chlamydia trachomatis is the most common bacterial STI.",
        difficulty: "easy"
      },
      {
        id: "sti-2",
        type: "true-false",
        question: "Vaginal swabs can be self-collected by patients.",
        correctAnswer: "true",
        explanation: "Self-collected vaginal swabs have similar sensitivity to clinician-collected samples and improve patient acceptance.",
        difficulty: "easy"
      },
      {
        id: "sti-3",
        type: "multiple-choice",
        question: "What type of urine specimen is preferred for STI testing in males?",
        options: [
          "Midstream clean-catch",
          "First-catch (first 10-30 mL)",
          "24-hour collection",
          "Catheterized specimen"
        ],
        correctAnswer: 1,
        explanation: "First-catch urine without cleansing is preferred as it contains urethral organisms washed out by initial void.",
        difficulty: "medium"
      },
      {
        id: "sti-4",
        type: "scenario",
        question: "A positive N. gonorrhoeae result is obtained. What additional testing should be considered?",
        options: [
          "No additional testing needed",
          "Reflex to culture for susceptibility testing",
          "Repeat PCR only",
          "HIV testing only"
        ],
        correctAnswer: 1,
        explanation: "All positive NG results should reflex to culture for antimicrobial susceptibility due to rising antibiotic resistance.",
        difficulty: "hard"
      },
      {
        id: "sti-5",
        type: "true-false",
        question: "Most states require parental consent for STI testing in minors.",
        correctAnswer: "false",
        explanation: "Most states allow minors to consent for STI testing without parental notification to encourage testing and treatment.",
        difficulty: "medium"
      },
      {
        id: "sti-6",
        type: "multiple-choice",
        question: "How long should patients avoid urination before collecting first-catch urine for STI testing?",
        options: ["No restriction", "At least 30 minutes", "At least 1 hour (2 hours preferred)", "At least 8 hours"],
        correctAnswer: 2,
        explanation: "Patients should not void for at least 1 hour, preferably 2 hours, to allow organisms to accumulate in the urethra.",
        difficulty: "medium"
      },
      {
        id: "sti-7",
        type: "scenario",
        question: "Both CT and NG are detected in a patient. What treatment approach is recommended?",
        options: [
          "Treat only the CT",
          "Treat only the NG",
          "Treat both infections",
          "Wait for culture results"
        ],
        correctAnswer: 2,
        explanation: "Treat both infections as co-infection is common. Standard treatment includes Ceftriaxone for NG and Doxycycline or Azithromycin for CT.",
        difficulty: "medium"
      },
      {
        id: "sti-8",
        type: "true-false",
        question: "Test of cure is routinely recommended for Chlamydia infection.",
        correctAnswer: "false",
        explanation: "Test of cure is NOT routinely recommended for CT due to high cure rates. However, retest at 3 months for reinfection is recommended.",
        difficulty: "medium"
      },
      {
        id: "sti-9",
        type: "multiple-choice",
        question: "When should test of cure be performed if PCR is used?",
        options: [
          "Immediately after treatment",
          "3-4 weeks after treatment",
          "6 months after treatment",
          "Test of cure not needed with PCR"
        ],
        correctAnswer: 1,
        explanation: "Wait 3-4 weeks after treatment to avoid false positives from dead organism DNA still present.",
        difficulty: "hard"
      },
      {
        id: "sti-10",
        type: "multiple-choice",
        question: "Which STI organisms are reportable to public health in most states?",
        options: [
          "Only HIV",
          "CT and NG",
          "All STIs",
          "None are reportable"
        ],
        correctAnswer: 1,
        explanation: "Chlamydia and gonorrhea are reportable to health departments in most states for disease surveillance and partner notification.",
        difficulty: "medium"
      }
    ]
  },
  maintenance: {
    moduleId: "maintenance",
    title: "Maintenance & Calibration Quiz",
    passingScore: 80,
    questions: [
      {
        id: "maint-1",
        type: "multiple-choice",
        question: "How often should daily maintenance procedures be performed?",
        options: [
          "Only when problems occur",
          "At the start of each workday",
          "Once per week",
          "Monthly"
        ],
        correctAnswer: 1,
        explanation: "Daily maintenance should be performed at the start of each workday or before running samples.",
        difficulty: "easy"
      },
      {
        id: "maint-2",
        type: "true-false",
        question: "The optical window in the sample drawer can be cleaned with paper towels.",
        correctAnswer: "false",
        explanation: "Only optical-grade lens paper should be used on optical surfaces to avoid scratches or damage.",
        difficulty: "easy"
      },
      {
        id: "maint-3",
        type: "multiple-choice",
        question: "How often should optical calibration be performed?",
        options: [
          "Daily",
          "Weekly",
          "Monthly",
          "Every 6 months or 500 runs"
        ],
        correctAnswer: 3,
        explanation: "Optical calibration is required every 6 months or after 500 runs, whichever comes first.",
        difficulty: "medium"
      },
      {
        id: "maint-4",
        type: "multiple-choice",
        question: "What should you do if the temperature verification fails (>±0.5°C from target)?",
        options: [
          "Continue testing and monitor",
          "Adjust the temperature settings yourself",
          "Contact ThermoFisher service for calibration",
          "Run another verification immediately"
        ],
        correctAnswer: 2,
        explanation: "Temperature verification failures require service calibration. Do not attempt to adjust yourself or run patient samples.",
        difficulty: "medium"
      },
      {
        id: "maint-5",
        type: "true-false",
        question: "It is safe to spray cleaning solutions directly into the sample drawer.",
        correctAnswer: "false",
        explanation: "Never spray liquids directly onto or into the instrument. Always apply to cloth first to prevent liquid intrusion.",
        difficulty: "easy"
      },
      {
        id: "maint-6",
        type: "scenario",
        question: "The system displays an amber status light. What should you do?",
        options: [
          "Ignore it and continue testing",
          "Power cycle the instrument",
          "Do not run samples until issue is investigated",
          "Only affects calibration, can continue"
        ],
        correctAnswer: 2,
        explanation: "Amber or red status indicators mean the system should not be used until the issue is investigated and resolved.",
        difficulty: "medium"
      },
      {
        id: "maint-7",
        type: "multiple-choice",
        question: "How often should performance qualification (PQ) be performed?",
        options: [
          "Monthly",
          "Quarterly",
          "Annually or after major service",
          "Every 5 years"
        ],
        correctAnswer: 2,
        explanation: "Performance qualification should be performed annually or after any major service or repair.",
        difficulty: "medium"
      },
      {
        id: "maint-8",
        type: "multiple-choice",
        question: "What is the recommended free disk space to maintain on the system?",
        options: [
          "At least 5%",
          "At least 10%",
          "At least 20%",
          "At least 50%"
        ],
        correctAnswer: 2,
        explanation: "Maintain at least 20% free disk space to ensure proper system operation and data storage.",
        difficulty: "medium"
      },
      {
        id: "maint-9",
        type: "true-false",
        question: "Expired reagents can be used if they appear normal and are stored properly.",
        correctAnswer: "false",
        explanation: "Never use expired reagents. This impacts accuracy and invalidates results.",
        difficulty: "easy"
      },
      {
        id: "maint-10",
        type: "multiple-choice",
        question: "When should temperature verification be performed?",
        options: [
          "Daily",
          "Weekly",
          "Quarterly or after instrument movement",
          "Only when problems occur"
        ],
        correctAnswer: 2,
        explanation: "Temperature verification should be performed quarterly or after any instrument movement to ensure accuracy.",
        difficulty: "medium"
      }
    ]
  },
  troubleshooting: {
    moduleId: "troubleshooting",
    title: "Troubleshooting & QC Quiz",
    passingScore: 80,
    questions: [
      {
        id: "ts-1",
        type: "scenario",
        question: "Error code T-001 appears (Temperature Control Failure). What is the first action to take?",
        options: [
          "Continue testing",
          "Check ventilation clearance and fan operation",
          "Replace the Peltier module",
          "Update software"
        ],
        correctAnswer: 1,
        explanation: "First check ventilation clearance (6\" required) and verify cooling fans are running. Also check room temperature.",
        difficulty: "medium"
      },
      {
        id: "ts-2",
        type: "multiple-choice",
        question: "What is the #1 rule of contamination prevention in molecular testing?",
        options: [
          "Always wear gloves",
          "Never bring amplified products back to pre-PCR areas",
          "Clean daily with bleach",
          "Use filter tips"
        ],
        correctAnswer: 1,
        explanation: "The #1 rule is never bring amplified products (post-PCR) back to pre-PCR areas. This prevents amplicon contamination.",
        difficulty: "easy"
      },
      {
        id: "ts-3",
        type: "scenario",
        question: "The negative control shows amplification. What must you do?",
        options: [
          "Report results anyway since samples look valid",
          "Do not report any results - investigate contamination",
          "Only report negative results",
          "Rerun the negative control only"
        ],
        correctAnswer: 1,
        explanation: "Negative control contamination invalidates the entire run. Do not report any results and thoroughly investigate contamination.",
        difficulty: "easy"
      },
      {
        id: "ts-4",
        type: "multiple-choice",
        question: "What concentration of bleach is recommended for decontaminating work surfaces?",
        options: ["1%", "5%", "10%", "50%"],
        correctAnswer: 2,
        explanation: "10% bleach solution is recommended for decontaminating molecular laboratory work surfaces.",
        difficulty: "medium"
      },
      {
        id: "ts-5",
        type: "true-false",
        question: "Levey-Jennings charts should be reviewed monthly.",
        correctAnswer: "false",
        explanation: "Levey-Jennings charts should be reviewed weekly (at minimum) to detect trends or shifts in QC performance.",
        difficulty: "medium"
      },
      {
        id: "ts-6",
        type: "multiple-choice",
        question: "According to Westgard rules, what does the 1-3s rule mean?",
        options: [
          "One value greater than 3 standard deviations from mean",
          "One value greater than 1 standard deviation",
          "Three values greater than 1 standard deviation",
          "One value less than 3 standard deviations"
        ],
        correctAnswer: 0,
        explanation: "The 1-3s rule means one QC value exceeding 3 standard deviations from the mean - this is a rejection criterion.",
        difficulty: "hard"
      },
      {
        id: "ts-7",
        type: "scenario",
        question: "All samples in a run are positive, including the negative control. What is the most likely cause?",
        options: [
          "Outbreak of infection",
          "Contamination event",
          "Instrument malfunction",
          "Reagent degradation"
        ],
        correctAnswer: 1,
        explanation: "All samples positive plus negative control positive indicates contamination. Do not report any results.",
        difficulty: "medium"
      },
      {
        id: "ts-8",
        type: "multiple-choice",
        question: "What is the minimum CLIA record retention period?",
        options: ["6 months", "1 year", "2 years", "5 years"],
        correctAnswer: 2,
        explanation: "CLIA requires minimum 2-year retention for test results, QC records, and most other documentation.",
        difficulty: "medium"
      },
      {
        id: "ts-9",
        type: "true-false",
        question: "Proficiency testing is optional for CLIA-certified laboratories.",
        correctAnswer: "false",
        explanation: "Proficiency testing is required for CLIA certification, minimum twice per year for each analyte.",
        difficulty: "easy"
      },
      {
        id: "ts-10",
        type: "scenario",
        question: "Positive control Ct values have been trending upward over the past week. What should you do?",
        options: [
          "Ignore - still within range",
          "Investigate immediately for reagent or instrument issues",
          "Wait until out of range",
          "Only document the trend"
        ],
        correctAnswer: 1,
        explanation: "Trends should be investigated immediately before going out of control. May indicate reagent degradation or instrument drift.",
        difficulty: "hard"
      }
    ]
  }
};

