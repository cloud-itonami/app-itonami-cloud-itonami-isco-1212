import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1212 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEmployeeRecord = defineObject({
  apiName: "EmployeeRecord",
  displayName: "Employee Record",
  pluralDisplayName: "Employee Records",
  description: "A personnel file for an employee of a small or mid-size employer served by the HR practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shainMei: str(),
    employershaId: str(),
    nyushaBi: ts(),
    salaryBand: str(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPersonnelAction = defineObject({
  apiName: "PersonnelAction",
  displayName: "Personnel Action",
  pluralDisplayName: "Personnel Actions",
  description: "A proposed HR action such as a transfer, compensation change, or review note, pending governor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    proposedBy: str(),
    governorStatus: str(),
    proposedAt: ts(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmployerOrganization = defineObject({
  apiName: "EmployerOrganization",
  displayName: "Employer Organization",
  pluralDisplayName: "Employer Organizations",
  description: "A small or mid-size employer that outsources HR management to the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kigyoMei: str(),
    headcount: int(),
    serviceTier: str(),
    contractStart: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An independent governance decision gating a personnel action before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    escalationLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOnboardingKioskSession = defineObject({
  apiName: "OnboardingKioskSession",
  displayName: "Onboarding Kiosk Session",
  pluralDisplayName: "Onboarding Kiosk Sessions",
  description: "A robotics kiosk session for new-hire onboarding including badge issuance and orientation guidance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kioskId: str(),
    sessionStart: ts(),
    sessionEnd: ts(),
    badgeIssued: bool(),
    welcomeKitDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record of a personnel action lifecycle event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorId: str(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEmployeeOfEmployer = defineLink({
  apiName: "employeeOfEmployer",
  one: {
    object: objEmployeeRecord,
    metadata: {
      apiName: "employees",
      displayName: "employees",
      pluralDisplayName: "employees",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmployerOrganization,
    metadata: {
      apiName: "employer",
      displayName: "employer",
      pluralDisplayName: "employer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionForEmployee = defineLink({
  apiName: "actionForEmployee",
  one: {
    object: objPersonnelAction,
    metadata: {
      apiName: "actions",
      displayName: "actions",
      pluralDisplayName: "actions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmployeeRecord,
    metadata: {
      apiName: "employee",
      displayName: "employee",
      pluralDisplayName: "employee",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGatesAction = defineLink({
  apiName: "governorGatesAction",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedActions",
      displayName: "governedActions",
      pluralDisplayName: "governedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonnelAction,
    metadata: {
      apiName: "governedAction",
      displayName: "governedAction",
      pluralDisplayName: "governedAction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKioskSessionForEmployee = defineLink({
  apiName: "kioskSessionForEmployee",
  one: {
    object: objOnboardingKioskSession,
    metadata: {
      apiName: "kioskSessions",
      displayName: "kioskSessions",
      pluralDisplayName: "kioskSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmployeeRecord,
    metadata: {
      apiName: "employeeRef4",
      displayName: "employeeRef4",
      pluralDisplayName: "employeeRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryForAction = defineLink({
  apiName: "ledgerEntryForAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonnelAction,
    metadata: {
      apiName: "action",
      displayName: "action",
      pluralDisplayName: "action",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposePersonnelAction = defineCreateObjectAction({
  objectType: objPersonnelAction,
  apiName: "propose-personnel-action",
  displayName: "Propose Personnel Action",
  description: "HR Advisor proposes a new personnel action for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    proposedBy: reqStr(),
    governorStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorReviewAction = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "governor-review-action",
  displayName: "Governor Review Action",
  description: "Independent governor reviews and gates a proposed personnel action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteApprovedAction = defineCreateObjectAction({
  objectType: objPersonnelAction,
  apiName: "execute-approved-action",
  displayName: "Execute Approved Action",
  description: "Executes a personnel action that has been approved by the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    proposedBy: reqStr(),
    governorStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateOnboardingSession = defineCreateObjectAction({
  objectType: objOnboardingKioskSession,
  apiName: "initiate-onboarding-session",
  displayName: "Initiate Onboarding Session",
  description: "Starts a robotics kiosk onboarding session for a new hire.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kioskId: reqStr(),
    sessionStart: reqTs(),
    sessionEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry for a personnel action lifecycle event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
