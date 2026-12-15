export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1212" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-121-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hrmanagementisco1212" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1212" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent HR Management Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an outsourced HR-as-a-service practice where an HR Advisor proposes personnel actions and an independent governor gates them before execution." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hr-management-isco-1212-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EmployeeRecord": "entityId",
  "PersonnelAction": "entityId",
  "EmployerOrganization": "entityId",
  "GovernorDecision": "entityId",
  "OnboardingKioskSession": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-personnel-action": {
    "objectType": "PersonnelAction",
    "primaryKey": "entityId"
  },
  "governor-review-action": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "execute-approved-action": {
    "objectType": "PersonnelAction",
    "primaryKey": "entityId"
  },
  "initiate-onboarding-session": {
    "objectType": "OnboardingKioskSession",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
