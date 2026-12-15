export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8550" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-855-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.educationalsupportactivities" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8550" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 8550 Educational Support Services Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for educational-support-services actors covering student intake, regulatory assessment, integrity screening, background checks, and placement finalization across jurisdictions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/educational-support-activities-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudentIntakeRecord": "entityId",
  "RegulatoryAssessment": "entityId",
  "IntegrityScreening": "entityId",
  "BackgroundCheckRecord": "entityId",
  "PlacementReferral": "entityId",
  "GovernanceLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-student-intake": {
    "objectType": "StudentIntakeRecord",
    "primaryKey": "entityId"
  },
  "perform-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "conduct-integrity-screening": {
    "objectType": "IntegrityScreening",
    "primaryKey": "entityId"
  },
  "execute-background-check": {
    "objectType": "BackgroundCheckRecord",
    "primaryKey": "entityId"
  },
  "finalize-placement-referral": {
    "objectType": "PlacementReferral",
    "primaryKey": "entityId"
  },
  "append-governance-ledger-entry": {
    "objectType": "GovernanceLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
