export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4290" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-429-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.othercivilengineeringops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4290" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Civil Engineering Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordination-only operations of ISIC Rev.5 4290 other-civil-engineering projects (industrial-plant civil works, pipeline construction, power-line/transmission-line construction, outdoor s" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-civil-engineering-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CivilEngineeringProject": "entityId",
  "BuriedUtilitySurvey": "entityId",
  "ExcavationShoringPlan": "entityId",
  "PermitRecord": "entityId",
  "GovernorProposal": "entityId",
  "SafetyConcern": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-civil-engineering-project": {
    "objectType": "CivilEngineeringProject",
    "primaryKey": "entityId"
  },
  "complete-buried-utility-survey": {
    "objectType": "BuriedUtilitySurvey",
    "primaryKey": "entityId"
  },
  "approve-excavation-shoring-plan": {
    "objectType": "ExcavationShoringPlan",
    "primaryKey": "entityId"
  },
  "verify-permit-record": {
    "objectType": "PermitRecord",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "submit-governor-proposal": {
    "objectType": "GovernorProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
