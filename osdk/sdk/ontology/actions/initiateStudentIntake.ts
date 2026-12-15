import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateStudentIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeDate: {
      displayName: 'IntakeDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    needsAssessmentScore: {
      displayName: 'NeedsAssessmentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    studentRef: {
      displayName: 'StudentRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new student intake record, validates consent, and triggers the regulatory assessment workflow.
   */
  export interface Params {
    readonly consentObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly needsAssessmentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly studentRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new student intake record, validates consent, and triggers the regulatory assessment workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateStudentIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateStudentIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new student intake record, validates consent, and triggers the regulatory assessment workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [consentObtained]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeDate
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"double">} [needsAssessmentScore]
 * @param {ActionParam.PrimitiveType<"string">} studentRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateStudentIntake extends ActionDefinition<initiateStudentIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateStudentIntake';
    description: 'Creates a new student intake record, validates consent, and triggers the regulatory assessment workflow.';
    displayName: 'Initiate Student Intake';
    modifiedEntities: {
      StudentIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateStudentIntake.ParamsDefinition;
    rid: 'ri.action.initiate-student-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-student-intake';

    signatures: initiateStudentIntake.Signatures;
  };
  apiName: 'initiateStudentIntake';
  type: 'action';
  unsanitizedApiName: 'initiate-student-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateStudentIntake: initiateStudentIntake = {
  apiName: 'initiateStudentIntake',
  type: 'action',
  unsanitizedApiName: 'initiate-student-intake',
  osdkMetadata: $osdkMetadata,
};
