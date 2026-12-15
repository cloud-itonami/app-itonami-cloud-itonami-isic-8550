import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeBackgroundCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkDate: {
      displayName: 'CheckDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    clearanceStatus: {
      displayName: 'ClearanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disqualifyingFindings: {
      displayName: 'DisqualifyingFindings';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subjectRef: {
      displayName: 'SubjectRef';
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
   * Initiates a background-check screening for an operator or personnel subject and records clearance status.
   */
  export interface Params {
    readonly checkDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly clearanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disqualifyingFindings?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly subjectRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a background-check screening for an operator or personnel subject and records clearance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeBackgroundCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeBackgroundCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a background-check screening for an operator or personnel subject and records clearance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkDate
 * @param {ActionParam.PrimitiveType<"string">} clearanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [disqualifyingFindings]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} subjectRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeBackgroundCheck extends ActionDefinition<executeBackgroundCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeBackgroundCheck';
    description: 'Initiates a background-check screening for an operator or personnel subject and records clearance status.';
    displayName: 'Execute Background Check';
    modifiedEntities: {
      BackgroundCheckRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeBackgroundCheck.ParamsDefinition;
    rid: 'ri.action.execute-background-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-background-check';

    signatures: executeBackgroundCheck.Signatures;
  };
  apiName: 'executeBackgroundCheck';
  type: 'action';
  unsanitizedApiName: 'execute-background-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeBackgroundCheck: executeBackgroundCheck = {
  apiName: 'executeBackgroundCheck',
  type: 'action',
  unsanitizedApiName: 'execute-background-check',
  osdkMetadata: $osdkMetadata,
};
