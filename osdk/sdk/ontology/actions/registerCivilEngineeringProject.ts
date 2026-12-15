import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCivilEngineeringProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectName: {
      displayName: 'ProjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteLocation: {
      displayName: 'SiteLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: true;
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
   * Create a new ISIC Rev.5 4290 other-civil-engineering project coordination record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly siteLocation: ActionParam.PrimitiveType<'string'>;

    readonly startDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new ISIC Rev.5 4290 other-civil-engineering project coordination record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCivilEngineeringProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCivilEngineeringProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new ISIC Rev.5 4290 other-civil-engineering project coordination record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endDate]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"string">} siteLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [startDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCivilEngineeringProject extends ActionDefinition<registerCivilEngineeringProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCivilEngineeringProject';
    description: 'Create a new ISIC Rev.5 4290 other-civil-engineering project coordination record.';
    displayName: 'Register Civil Engineering Project';
    modifiedEntities: {
      CivilEngineeringProject: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCivilEngineeringProject.ParamsDefinition;
    rid: 'ri.action.register-civil-engineering-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-civil-engineering-project';

    signatures: registerCivilEngineeringProject.Signatures;
  };
  apiName: 'registerCivilEngineeringProject';
  type: 'action';
  unsanitizedApiName: 'register-civil-engineering-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCivilEngineeringProject: registerCivilEngineeringProject = {
  apiName: 'registerCivilEngineeringProject',
  type: 'action',
  unsanitizedApiName: 'register-civil-engineering-project',
  osdkMetadata: $osdkMetadata,
};
