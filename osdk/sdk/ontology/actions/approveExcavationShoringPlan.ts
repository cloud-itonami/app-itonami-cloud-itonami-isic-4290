import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveExcavationShoringPlan {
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
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    planApproved: {
      displayName: 'PlanApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shoringMethod: {
      displayName: 'ShoringMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trenchDepth: {
      displayName: 'TrenchDepth';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    trenchLength: {
      displayName: 'TrenchLength';
      multiplicity: false;
      nullable: false;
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
   * Approve an excavation shoring plan after site supervisor review, enabling excavation work to proceed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly planApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shoringMethod: ActionParam.PrimitiveType<'string'>;

    readonly trenchDepth: ActionParam.PrimitiveType<'double'>;

    readonly trenchLength: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve an excavation shoring plan after site supervisor review, enabling excavation work to proceed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveExcavationShoringPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveExcavationShoringPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve an excavation shoring plan after site supervisor review, enabling excavation work to proceed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [planApproved]
 * @param {ActionParam.PrimitiveType<"string">} shoringMethod
 * @param {ActionParam.PrimitiveType<"double">} trenchDepth
 * @param {ActionParam.PrimitiveType<"double">} trenchLength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveExcavationShoringPlan extends ActionDefinition<approveExcavationShoringPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveExcavationShoringPlan';
    description: 'Approve an excavation shoring plan after site supervisor review, enabling excavation work to proceed.';
    displayName: 'Approve Excavation Shoring Plan';
    modifiedEntities: {
      ExcavationShoringPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveExcavationShoringPlan.ParamsDefinition;
    rid: 'ri.action.approve-excavation-shoring-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-excavation-shoring-plan';

    signatures: approveExcavationShoringPlan.Signatures;
  };
  apiName: 'approveExcavationShoringPlan';
  type: 'action';
  unsanitizedApiName: 'approve-excavation-shoring-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveExcavationShoringPlan: approveExcavationShoringPlan = {
  apiName: 'approveExcavationShoringPlan',
  type: 'action',
  unsanitizedApiName: 'approve-excavation-shoring-plan',
  osdkMetadata: $osdkMetadata,
};
