export interface ScenarioStep {
  id: string;
  description: string;
  options: string[];
  correctOption: number;
  feedback: {
    correct: string;
    incorrect: string;
  };
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  steps: ScenarioStep[];
  learningObjectives: string[];
}

export const scenarios: Scenario[] = [
  {
    id: "scenario-1",
    title: "Emergency Department Rush",
    description: "It's flu season and the emergency department has called with 5 STAT respiratory panel requests. You need to process these samples quickly while maintaining quality standards.",
    difficulty: "intermediate",
    category: "respiratory",
    learningObjectives: [
      "Prioritize STAT samples appropriately",
      "Maintain quality control under time pressure",
      "Proper sample handling for rapid turnaround"
    ],
    steps: [
      {
        id: "step-1",
        description: "Five STAT samples arrive. What is your first action?",
        options: [
          "Immediately start extraction without checking anything",
          "Verify sample labeling, check for leaks, and assess specimen adequacy",
          "Call the ED for more information",
          "Wait until regular batch to process together"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Even with STAT samples, you must verify proper labeling and specimen quality. A few minutes of pre-analytical assessment prevents delays from processing inadequate samples.",
          incorrect: "Pre-analytical assessment is crucial. Taking a few minutes to verify samples prevents processing inadequate specimens that would delay results even further."
        }
      },
      {
        id: "step-2",
        description: "All samples look adequate. How should you set up the run?",
        options: [
          "Run samples only - skip controls to save time",
          "Include positive and negative controls in the run",
          "Use yesterday's controls - they were valid",
          "Run controls separately later"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Quality controls must be run with every batch, even STAT samples. Results cannot be reported without valid QC.",
          incorrect: "Never skip quality controls. STAT status doesn't override quality requirements - QC must be run with every batch."
        }
      },
      {
        id: "step-3",
        description: "During the run, the ED calls asking when results will be ready. What do you tell them?",
        options: [
          "Results in 30 minutes",
          "Results in 60-90 minutes after run completes and is reviewed",
          "Promise results in 15 minutes to satisfy them",
          "Tell them to call back later"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Set realistic expectations. The run takes 90 minutes plus time for review and result entry. Under-promising and over-delivering is better than the reverse.",
          incorrect: "Be realistic about turnaround time. The instrument run alone takes 90 minutes, plus review time. Setting false expectations creates more problems."
        }
      },
      {
        id: "step-4",
        description: "The run completes. What is your next step?",
        options: [
          "Immediately call results to ED",
          "Review QC results first, then review patient results",
          "Have someone else review while you call results",
          "Print results and send to ED"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Always review QC first. If QC fails, patient results cannot be reported regardless of how urgent they are.",
          incorrect: "Quality control must be reviewed FIRST. If QC fails, no patient results can be reported, even STAT samples."
        }
      }
    ]
  },
  {
    id: "scenario-2",
    title: "Failed QC Investigation",
    description: "You arrive Monday morning to find that Friday afternoon's respiratory panel run has a failed positive control. The samples have already been resulted and reported. What do you do?",
    difficulty: "advanced",
    category: "troubleshooting",
    learningObjectives: [
      "Understand the severity of QC failures",
      "Proper corrective action procedures",
      "Communication with clinical staff about QC issues"
    ],
    steps: [
      {
        id: "step-1",
        description: "What is your immediate action upon discovering the failed positive control?",
        options: [
          "Nothing - results already reported",
          "Document the failure and move on",
          "Immediately notify supervisor and laboratory director",
          "Rerun the positive control only"
        ],
        correctOption: 2,
        feedback: {
          correct: "Correct! This is a critical quality failure. Supervisor and director must be notified immediately as reported results may be invalid.",
          incorrect: "This is a critical error requiring immediate escalation. All reported results from this run are potentially invalid."
        }
      },
      {
        id: "step-2",
        description: "Your supervisor asks what should be done about the reported results. What do you recommend?",
        options: [
          "Leave them - probably still correct",
          "Issue corrected reports retracting all results from that run",
          "Only retract positive results",
          "Ignore negative results, only address positives"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! All results from a run with failed QC must be retracted, regardless of whether they were positive or negative. The run cannot be validated.",
          incorrect: "When QC fails, the entire run is invalidated. ALL results must be retracted and samples retested, not just select results."
        }
      },
      {
        id: "step-3",
        description: "What is the next step in the investigation?",
        options: [
          "Immediately rerun with new controls",
          "Investigate the root cause: check positive control expiration, storage, lot number",
          "Assume operator error and retrain staff",
          "Contact ThermoFisher service"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Root cause analysis is essential. Check control expiration, storage conditions, lot numbers, and reagent integrity before rerunning.",
          incorrect: "Always investigate root cause before rerunning. If the same issue exists, the rerun will also fail."
        }
      },
      {
        id: "step-4",
        description: "You discover the positive control was expired. What corrective actions should be documented?",
        options: [
          "Just use new control going forward",
          "Document: root cause, impact assessment, corrective action (new control), preventive action (inventory checks)",
          "File an incident report only",
          "No documentation needed"
        ],
        correctAnswer: 1,
        feedback: {
          correct: "Correct! Comprehensive documentation including root cause, affected samples, corrective actions, and preventive measures to avoid recurrence is required.",
          incorrect: "Comprehensive documentation is required for regulatory compliance and quality improvement. This includes root cause, corrective action, and prevention."
        }
      }
    ]
  },
  {
    id: "scenario-3",
    title: "New Technician Training",
    description: "You are training a new technician on their first independent respiratory panel run. They need guidance on proper technique and quality practices.",
    difficulty: "beginner",
    category: "respiratory",
    learningObjectives: [
      "Proper sample handling technique",
      "Importance of contamination prevention",
      "Quality control fundamentals"
    ],
    steps: [
      {
        id: "step-1",
        description: "The trainee asks if they can set up the PCR plate at the same bench where they did extraction. What do you say?",
        options: [
          "Yes, it's more efficient",
          "No - use separate areas for extraction and PCR setup to prevent contamination",
          "Only if the bench is clean",
          "It doesn't matter"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Extraction and PCR setup should be in separate areas to prevent contamination. Unidirectional workflow is critical.",
          incorrect: "Separate work areas are essential. Extraction and PCR setup must be done in different locations to prevent cross-contamination."
        }
      },
      {
        id: "step-2",
        description: "While pipetting master mix, the trainee notices they might have created a bubble in one well. What should they do?",
        options: [
          "Ignore it - will be fine",
          "Use a pipette tip to pop the bubble before sealing",
          "Note it and continue",
          "Discard the entire plate"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Bubbles interfere with PCR and fluorescence detection. Remove them carefully with a clean pipette tip before sealing the plate.",
          incorrect: "Bubbles must be removed as they interfere with PCR amplification and fluorescence detection. Don't ignore them."
        }
      },
      {
        id: "step-3",
        description: "The trainee forgets to include a negative control. The run hasn't started yet. What should they do?",
        options: [
          "Start the run anyway - one control missing is okay",
          "Stop, add the negative control before starting",
          "Run without it and document",
          "Add it to a different run later"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! The negative control is essential for detecting contamination. Stop and add it before starting the run.",
          incorrect: "Negative control is mandatory for every run to detect contamination. Never run without it."
        }
      },
      {
        id: "step-4",
        description: "The run completes successfully. The trainee wants to celebrate by showing their amplification curves on social media. Is this okay?",
        options: [
          "Yes, it's good to share success",
          "Only if patient identifiers are removed",
          "No - this violates HIPAA and patient confidentiality",
          "Only on private accounts"
        ],
        correctOption: 2,
        feedback: {
          correct: "Correct! Never share any patient data, results, or information that could identify patients. This is a HIPAA violation.",
          incorrect: "Sharing any patient information, even de-identified results, on social media is inappropriate and may violate HIPAA."
        }
      }
    ]
  },
  {
    id: "scenario-4",
    title: "Contamination Crisis",
    description: "Multiple runs over the past week have shown sporadic positive results in negative controls. The laboratory director wants answers.",
    difficulty: "advanced",
    category: "troubleshooting",
    learningObjectives: [
      "Systematic contamination investigation",
      "Environmental monitoring",
      "Implementing contamination controls"
    ],
    steps: [
      {
        id: "step-1",
        description: "What is the most likely source of sporadic negative control positives?",
        options: [
          "Instrument malfunction",
          "Amplicon contamination in the laboratory environment",
          "Reagent manufacturer problem",
          "Operator technique issues"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Sporadic negative control positives typically indicate amplicon contamination in the work environment from previous positive samples.",
          incorrect: "Sporadic negative control positives are classic signs of amplicon contamination in the lab environment."
        }
      },
      {
        id: "step-2",
        description: "What is your first corrective action?",
        options: [
          "Continue testing and monitor",
          "Immediately halt all PCR testing and thoroughly decontaminate all work areas",
          "Just clean the instrument",
          "Blame the reagent manufacturer"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Stop all testing immediately. Thorough decontamination of all areas with 10% bleach is required before resuming testing.",
          incorrect: "Testing must stop immediately when contamination is identified. Continuing to test will only spread contamination further."
        }
      },
      {
        id: "step-3",
        description: "After decontamination, what should you do before resuming patient testing?",
        options: [
          "Resume immediately",
          "Run negative controls only to verify decontamination success",
          "Wait 24 hours",
          "Run positive controls"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Run a panel of negative controls to verify successful decontamination before resuming patient testing.",
          incorrect: "Verify decontamination success by running multiple negative controls before resuming patient testing."
        }
      },
      {
        id: "step-4",
        description: "What preventive measure should be implemented to avoid recurrence?",
        options: [
          "Nothing - it was a one-time event",
          "Implement strict unidirectional workflow, separate pre- and post-PCR areas, daily bleach cleaning",
          "Just clean more often",
          "Buy new equipment"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Comprehensive contamination prevention including workflow design, area separation, and rigorous cleaning protocols is essential.",
          incorrect: "Multiple preventive measures are needed: workflow design, area separation, cleaning protocols, and staff training."
        }
      }
    ]
  },
  {
    id: "scenario-5",
    title: "Result Discrepancy",
    description: "A patient's respiratory PCR is positive for Influenza A, but the rapid antigen test performed in the clinic was negative. The physician is questioning your result.",
    difficulty: "intermediate",
    category: "respiratory",
    learningObjectives: [
      "Understanding test sensitivity differences",
      "Communicating with clinicians about test performance",
      "Result verification procedures"
    ],
    steps: [
      {
        id: "step-1",
        description: "What is the most likely explanation for the discrepancy?",
        options: [
          "PCR is wrong",
          "Rapid antigen test is wrong",
          "PCR is more sensitive than rapid antigen and detected low viral load",
          "Sample mix-up"
        ],
        correctOption: 2,
        feedback: {
          correct: "Correct! PCR is significantly more sensitive than rapid antigen tests and can detect infections that rapid tests miss, especially early in illness or with low viral loads.",
          incorrect: "PCR is much more sensitive than rapid antigen tests. PCR can detect Influenza when rapid tests are negative, especially with low viral loads."
        }
      },
      {
        id: "step-2",
        description: "How should you respond to the physician?",
        options: [
          "Defend your result and dismiss their concern",
          "Immediately rerun the sample",
          "Explain PCR sensitivity advantages, offer to rerun if they want confirmation",
          "Change the result to match the rapid test"
        ],
        correctOption: 2,
        feedback: {
          correct: "Correct! Educate about test differences while being collaborative. Offer to rerun for confirmation if needed.",
          incorrect: "Be collaborative and educational. Explain test performance differences and offer to rerun if needed for clinical confidence."
        }
      },
      {
        id: "step-3",
        description: "The physician wants to know if you verified your result. What can you tell them?",
        options: [
          "We don't verify positive results",
          "Yes - internal control amplified appropriately, positive control valid, Ct value 28 (strong positive)",
          "Just tell them it's definitely correct",
          "Say you'll check and call back"
        ],
        correctOption: 1,
        feedback: {
          correct: "Correct! Provide specific quality indicators: valid internal control, appropriate positive control, and Ct value indicating confident positive result.",
          incorrect: "Provide specific quality metrics that validate your result: IC, positive control performance, and Ct value."
        }
      },
      {
        id: "step-4",
        description: "The physician asks if they should treat based on your PCR result. How do you respond?",
        options: [
          "Tell them exactly what to prescribe",
          "Say that's their decision, not yours",
          "Refer to laboratory director or pathologist for clinical consultation",
          "Tell them to ignore the PCR"
        ],
        correctOption: 2,
        feedback: {
          correct: "Correct! Technical staff should not provide treatment recommendations. Refer to laboratory director or pathologist for clinical consultation if needed.",
          incorrect: "Don't provide treatment advice as technical staff. Refer clinical questions to laboratory director or pathologist."
        }
      }
    ]
  }
];

