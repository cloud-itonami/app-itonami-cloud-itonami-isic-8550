import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performRegulatoryAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresRemediation: {
      displayName: 'RequiresRemediation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Executes a jurisdiction-specific regulatory compliance evaluation and records the compliance status.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly requiresRemediation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a jurisdiction-specific regulatory compliance evaluation and records the compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performRegulatoryAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performRegulatoryAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a jurisdiction-specific regulatory compliance evaluation and records the compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresRemediation]
 * @param {ActionParam.PrimitiveType<"double">} [riskScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performRegulatoryAssessment extends ActionDefinition<performRegulatoryAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performRegulatoryAssessment';
    description: 'Executes a jurisdiction-specific regulatory compliance evaluation and records the compliance status.';
    displayName: 'Perform Regulatory Assessment';
    modifiedEntities: {
      RegulatoryAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: performRegulatoryAssessment.ParamsDefinition;
    rid: 'ri.action.perform-regulatory-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-regulatory-assessment';

    signatures: performRegulatoryAssessment.Signatures;
  };
  apiName: 'performRegulatoryAssessment';
  type: 'action';
  unsanitizedApiName: 'perform-regulatory-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const performRegulatoryAssessment: performRegulatoryAssessment = {
  apiName: 'performRegulatoryAssessment',
  type: 'action',
  unsanitizedApiName: 'perform-regulatory-assessment',
  osdkMetadata: $osdkMetadata,
};
