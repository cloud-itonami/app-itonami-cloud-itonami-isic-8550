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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8550 under ADR-2608130100 and ADR-0093.",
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

export const objStudentIntakeRecord = defineObject({
  apiName: "StudentIntakeRecord",
  displayName: "Student Intake Record",
  pluralDisplayName: "Student Intake Records",
  description: "A record capturing the initial enrollment and needs-assessment data for a student entering the educational-support pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    studentRef: str(),
    intakeDate: ts(),
    jurisdictionCode: str(),
    needsAssessmentScore: dbl(),
    consentObtained: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction educational-testing and counseling regulatory compliance evaluation for a support activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    complianceStatus: str(),
    assessmentDate: ts(),
    riskScore: dbl(),
    requiresRemediation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityScreening = defineObject({
  apiName: "IntegrityScreening",
  displayName: "Assessment Integrity Screening",
  pluralDisplayName: "Assessment Integrity Screenings",
  description: "Screening record to detect anomalies, bias, or integrity concerns in educational assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentRef: str(),
    screeningDate: ts(),
    anomalyCount: int(),
    integrityVerdict: str(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBackgroundCheckRecord = defineObject({
  apiName: "BackgroundCheckRecord",
  displayName: "Background Check Record",
  pluralDisplayName: "Background Check Records",
  description: "Record of background-check screening performed on operators or personnel involved in educational support delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectRef: str(),
    checkDate: ts(),
    clearanceStatus: str(),
    disqualifyingFindings: int(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlacementReferral = defineObject({
  apiName: "PlacementReferral",
  displayName: "Placement Referral",
  pluralDisplayName: "Placement Referrals",
  description: "Finalized placement or referral record linking a student to an educational support service or program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    studentRef: str(),
    placementDate: ts(),
    programCode: str(),
    referralOutcome: str(),
    followUpRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedgerEntry = defineObject({
  apiName: "GovernanceLedgerEntry",
  displayName: "Governance Ledger Entry",
  pluralDisplayName: "Governance Ledger Entrys",
  description: "Immutable audit-ledger entry recording a governance decision or state transition within the support-services pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionRef: str(),
    timestamp: ts(),
    actorId: str(),
    decisionOutcome: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudentIntakeToRegulatoryAssessment = defineLink({
  apiName: "studentIntakeToRegulatoryAssessment",
  one: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryAssessmentToIntegrityScreening = defineLink({
  apiName: "regulatoryAssessmentToIntegrityScreening",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "integrityScreenings",
      displayName: "integrityScreenings",
      pluralDisplayName: "integrityScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityScreening,
    metadata: {
      apiName: "regulatoryAssessment",
      displayName: "regulatoryAssessment",
      pluralDisplayName: "regulatoryAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntegrityScreeningToPlacementReferral = defineLink({
  apiName: "integrityScreeningToPlacementReferral",
  one: {
    object: objIntegrityScreening,
    metadata: {
      apiName: "placementReferrals",
      displayName: "placementReferrals",
      pluralDisplayName: "placementReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlacementReferral,
    metadata: {
      apiName: "integrityScreening",
      displayName: "integrityScreening",
      pluralDisplayName: "integrityScreening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBackgroundCheckToPlacementReferral = defineLink({
  apiName: "backgroundCheckToPlacementReferral",
  one: {
    object: objBackgroundCheckRecord,
    metadata: {
      apiName: "placementReferrals",
      displayName: "placementReferrals",
      pluralDisplayName: "placementReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlacementReferral,
    metadata: {
      apiName: "backgroundCheck",
      displayName: "backgroundCheck",
      pluralDisplayName: "backgroundCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceLedgerEntryToStudentIntakeRecord = defineLink({
  apiName: "governanceLedgerEntryToStudentIntakeRecord",
  one: {
    object: objGovernanceLedgerEntry,
    metadata: {
      apiName: "governanceEntries",
      displayName: "governanceEntries",
      pluralDisplayName: "governanceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateStudentIntake = defineCreateObjectAction({
  objectType: objStudentIntakeRecord,
  apiName: "initiate-student-intake",
  displayName: "Initiate Student Intake",
  description: "Creates a new student intake record, validates consent, and triggers the regulatory assessment workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    studentRef: reqStr(),
    intakeDate: reqTs(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "perform-regulatory-assessment",
  displayName: "Perform Regulatory Assessment",
  description: "Executes a jurisdiction-specific regulatory compliance evaluation and records the compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    complianceStatus: reqStr(),
    assessmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductIntegrityScreening = defineCreateObjectAction({
  objectType: objIntegrityScreening,
  apiName: "conduct-integrity-screening",
  displayName: "Conduct Integrity Screening",
  description: "Runs automated anomaly detection and bias screening on a regulatory assessment result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentRef: reqStr(),
    screeningDate: reqTs(),
    anomalyCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteBackgroundCheck = defineCreateObjectAction({
  objectType: objBackgroundCheckRecord,
  apiName: "execute-background-check",
  displayName: "Execute Background Check",
  description: "Initiates a background-check screening for an operator or personnel subject and records clearance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectRef: reqStr(),
    checkDate: reqTs(),
    clearanceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizePlacementReferral = defineCreateObjectAction({
  objectType: objPlacementReferral,
  apiName: "finalize-placement-referral",
  displayName: "Finalize Placement Referral",
  description: "Completes the placement or referral process, linking a student to an approved educational program.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    studentRef: reqStr(),
    placementDate: reqTs(),
    programCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernanceLedgerEntry = defineCreateObjectAction({
  objectType: objGovernanceLedgerEntry,
  apiName: "append-governance-ledger-entry",
  displayName: "Append Governance Ledger Entry",
  description: "Records an immutable audit entry for a governance decision or state transition in the pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionRef: reqStr(),
    timestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
