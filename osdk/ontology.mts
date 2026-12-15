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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4290 under ADR-2608130100 and ADR-0093.",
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

export const objCivilEngineeringProject = defineObject({
  apiName: "CivilEngineeringProject",
  displayName: "Civil Engineering Project",
  pluralDisplayName: "Civil Engineering Projects",
  description: "A coordination record for an ISIC Rev.5 4290 other-civil-engineering project (industrial-plant civil works, pipeline, power-line, or outdoor sports facility).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    isicCode: str(),
    siteLocation: str(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuriedUtilitySurvey = defineObject({
  apiName: "BuriedUtilitySurvey",
  displayName: "Buried Utility Survey",
  pluralDisplayName: "Buried Utility Surveys",
  description: "Pre-excavation survey record documenting located buried utilities (gas, water, electrical, telecom conduit) to prevent strike hazards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyDate: ts(),
    utilityTypesDetected: str(),
    depthOfExcavation: dbl(),
    surveyComplete: bool(),
    surveyorName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExcavationShoringPlan = defineObject({
  apiName: "ExcavationShoringPlan",
  displayName: "Excavation Shoring Plan",
  pluralDisplayName: "Excavation Shoring Plans",
  description: "Shoring and trenching safety plan for excavation-collapse hazard mitigation during pipeline, foundation, or tower excavation work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trenchLength: dbl(),
    trenchDepth: dbl(),
    shoringMethod: str(),
    planApproved: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPermitRecord = defineObject({
  apiName: "PermitRecord",
  displayName: "Permit Record",
  pluralDisplayName: "Permit Records",
  description: "Site and permit verification record for civil engineering work authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitNumber: str(),
    issuingAuthority: str(),
    issueDate: ts(),
    expiryDate: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorProposal = defineObject({
  apiName: "GovernorProposal",
  displayName: "Governor Proposal",
  pluralDisplayName: "Governor Proposals",
  description: "A proposal-only coordination action generated by the Civil Works Advisor, subject to governor closed-op-allowlist and hard-gate review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    proposalContent: str(),
    submittedAt: ts(),
    governorDecision: str(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "An unresolved safety concern (buried-utility-strike hazard, excavation-collapse risk, or other hazard) that acts as a hard-gate blocking further work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: int(),
    reportedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasSurvey = defineLink({
  apiName: "projectHasSurvey",
  one: {
    object: objCivilEngineeringProject,
    metadata: {
      apiName: "surveys",
      displayName: "surveys",
      pluralDisplayName: "surveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuriedUtilitySurvey,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasShoringPlan = defineLink({
  apiName: "projectHasShoringPlan",
  one: {
    object: objCivilEngineeringProject,
    metadata: {
      apiName: "shoringPlans",
      displayName: "shoringPlans",
      pluralDisplayName: "shoringPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExcavationShoringPlan,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasPermit = defineLink({
  apiName: "projectHasPermit",
  one: {
    object: objCivilEngineeringProject,
    metadata: {
      apiName: "permits",
      displayName: "permits",
      pluralDisplayName: "permits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitRecord,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasProposal = defineLink({
  apiName: "projectHasProposal",
  one: {
    object: objCivilEngineeringProject,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorProposal,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasSafetyConcern = defineLink({
  apiName: "projectHasSafetyConcern",
  one: {
    object: objCivilEngineeringProject,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCivilEngineeringProject = defineCreateObjectAction({
  objectType: objCivilEngineeringProject,
  apiName: "register-civil-engineering-project",
  displayName: "Register Civil Engineering Project",
  description: "Create a new ISIC Rev.5 4290 other-civil-engineering project coordination record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    isicCode: reqStr(),
    siteLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteBuriedUtilitySurvey = defineCreateObjectAction({
  objectType: objBuriedUtilitySurvey,
  apiName: "complete-buried-utility-survey",
  displayName: "Complete Buried Utility Survey",
  description: "Mark a buried utility survey as complete and verified, clearing the pre-work survey hard-gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyDate: reqTs(),
    utilityTypesDetected: reqStr(),
    depthOfExcavation: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveExcavationShoringPlan = defineCreateObjectAction({
  objectType: objExcavationShoringPlan,
  apiName: "approve-excavation-shoring-plan",
  displayName: "Approve Excavation Shoring Plan",
  description: "Approve an excavation shoring plan after site supervisor review, enabling excavation work to proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trenchLength: reqDbl(),
    trenchDepth: reqDbl(),
    shoringMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPermitRecord = defineCreateObjectAction({
  objectType: objPermitRecord,
  apiName: "verify-permit-record",
  displayName: "Verify Permit Record",
  description: "Verify a site permit against the issuing authority records, satisfying the permit-verification hard-gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitNumber: reqStr(),
    issuingAuthority: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark an unresolved safety concern as resolved, removing the hard-gate that blocks further coordination actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorProposal = defineCreateObjectAction({
  objectType: objGovernorProposal,
  apiName: "submit-governor-proposal",
  displayName: "Submit Governor Proposal",
  description: "Submit a proposal-only coordination action from the Civil Works Advisor for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    proposalContent: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
