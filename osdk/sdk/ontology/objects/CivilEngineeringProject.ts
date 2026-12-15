import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BuriedUtilitySurvey } from './BuriedUtilitySurvey.js';
import type { ExcavationShoringPlan } from './ExcavationShoringPlan.js';
import type { PermitRecord } from './PermitRecord.js';
import type { GovernorProposal } from './GovernorProposal.js';
import type { SafetyConcern } from './SafetyConcern.js';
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

export namespace CivilEngineeringProject {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'endDate'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'isicCode'
    | 'projectName'
    | 'siteLocation'
    | 'startDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly permits: PermitRecord.ObjectSet;
    readonly proposals: GovernorProposal.ObjectSet;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
    readonly shoringPlans: ExcavationShoringPlan.ObjectSet;
    readonly surveys: BuriedUtilitySurvey.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EndDate'
     */
    readonly endDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectName'
     */
    readonly projectName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteLocation'
     */
    readonly siteLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartDate'
     */
    readonly startDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CivilEngineeringProject, CivilEngineeringProject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CivilEngineeringProject.Props = keyof CivilEngineeringProject.Props,
  > = $Osdk.Instance<CivilEngineeringProject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CivilEngineeringProject.Props = keyof CivilEngineeringProject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CivilEngineeringProject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CivilEngineeringProject';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CivilEngineeringProject.ObjectSet;
    props: CivilEngineeringProject.Props;
    linksType: CivilEngineeringProject.Links;
    strictProps: CivilEngineeringProject.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CivilEngineeringProject';
    description: 'A coordination record for an ISIC Rev.5 4290 other-civil-engineering project (industrial-plant civil works, pipeline, power-line, or outdoor sports facility).';
    displayName: 'Civil Engineering Project';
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
      permits: $ObjectMetadata.Link<PermitRecord, true>;
      proposals: $ObjectMetadata.Link<GovernorProposal, true>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
      shoringPlans: $ObjectMetadata.Link<ExcavationShoringPlan, true>;
      surveys: $ObjectMetadata.Link<BuriedUtilitySurvey, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EndDate'
       */
      endDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectName'
       */
      projectName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteLocation'
       */
      siteLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartDate'
       */
      startDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CivilEngineeringProject';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CivilEngineeringProject = {
  type: 'object',
  apiName: 'CivilEngineeringProject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CivilEngineeringProject',
  },
} satisfies CivilEngineeringProject & { internalDoNotUseMetadata: { rid: string } } as CivilEngineeringProject;
