import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductIntegrityScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyCount: {
      displayName: 'AnomalyCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    assessmentRef: {
      displayName: 'AssessmentRef';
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
    integrityVerdict: {
      displayName: 'IntegrityVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewerId: {
      displayName: 'ReviewerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Runs automated anomaly detection and bias screening on a regulatory assessment result.
   */
  export interface Params {
    readonly anomalyCount: ActionParam.PrimitiveType<'integer'>;

    readonly assessmentRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs automated anomaly detection and bias screening on a regulatory assessment result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductIntegrityScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductIntegrityScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs automated anomaly detection and bias screening on a regulatory assessment result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} anomalyCount
 * @param {ActionParam.PrimitiveType<"string">} assessmentRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [integrityVerdict]
 * @param {ActionParam.PrimitiveType<"string">} [reviewerId]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductIntegrityScreening extends ActionDefinition<conductIntegrityScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductIntegrityScreening';
    description: 'Runs automated anomaly detection and bias screening on a regulatory assessment result.';
    displayName: 'Conduct Integrity Screening';
    modifiedEntities: {
      IntegrityScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductIntegrityScreening.ParamsDefinition;
    rid: 'ri.action.conduct-integrity-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-integrity-screening';

    signatures: conductIntegrityScreening.Signatures;
  };
  apiName: 'conductIntegrityScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-integrity-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductIntegrityScreening: conductIntegrityScreening = {
  apiName: 'conductIntegrityScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-integrity-screening',
  osdkMetadata: $osdkMetadata,
};
