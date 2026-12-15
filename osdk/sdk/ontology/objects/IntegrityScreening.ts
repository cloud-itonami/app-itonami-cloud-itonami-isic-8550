import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAssessment } from './RegulatoryAssessment.js';
import type { PlacementReferral } from './PlacementReferral.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IntegrityScreening {
  export type PropertyKeys =
    | 'anomalyCount'
    | 'assessmentRef'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'integrityVerdict'
    | 'reviewerId'
    | 'screeningDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly placementReferrals: PlacementReferral.ObjectSet;
    readonly regulatoryAssessment: $SingleLinkAccessor<RegulatoryAssessment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnomalyCount'
     */
    readonly anomalyCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessmentRef'
     */
    readonly assessmentRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntegrityVerdict'
     */
    readonly integrityVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerId'
     */
    readonly reviewerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningDate'
     */
    readonly screeningDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IntegrityScreening, IntegrityScreening.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntegrityScreening.Props = keyof IntegrityScreening.Props,
  > = $Osdk.Instance<IntegrityScreening, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntegrityScreening.Props = keyof IntegrityScreening.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IntegrityScreening extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IntegrityScreening';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IntegrityScreening.ObjectSet;
    props: IntegrityScreening.Props;
    linksType: IntegrityScreening.Links;
    strictProps: IntegrityScreening.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IntegrityScreening';
    description: 'Screening record to detect anomalies, bias, or integrity concerns in educational assessments.';
    displayName: 'Assessment Integrity Screening';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      placementReferrals: $ObjectMetadata.Link<PlacementReferral, true>;
      regulatoryAssessment: $ObjectMetadata.Link<RegulatoryAssessment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnomalyCount'
       */
      anomalyCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentRef'
       */
      assessmentRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntegrityVerdict'
       */
      integrityVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerId'
       */
      reviewerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningDate'
       */
      screeningDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IntegrityScreening';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IntegrityScreening = {
  type: 'object',
  apiName: 'IntegrityScreening',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IntegrityScreening',
  },
} satisfies IntegrityScreening & { internalDoNotUseMetadata: { rid: string } } as IntegrityScreening;
