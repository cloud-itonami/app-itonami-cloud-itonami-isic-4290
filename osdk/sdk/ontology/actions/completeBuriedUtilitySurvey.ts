import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeBuriedUtilitySurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depthOfExcavation: {
      displayName: 'DepthOfExcavation';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    surveyComplete: {
      displayName: 'SurveyComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surveyDate: {
      displayName: 'SurveyDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    surveyorName: {
      displayName: 'SurveyorName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    utilityTypesDetected: {
      displayName: 'UtilityTypesDetected';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a buried utility survey as complete and verified, clearing the pre-work survey hard-gate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depthOfExcavation: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly surveyComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surveyDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly surveyorName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly utilityTypesDetected: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a buried utility survey as complete and verified, clearing the pre-work survey hard-gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeBuriedUtilitySurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeBuriedUtilitySurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a buried utility survey as complete and verified, clearing the pre-work survey hard-gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} depthOfExcavation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [surveyComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} surveyDate
 * @param {ActionParam.PrimitiveType<"string">} [surveyorName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} utilityTypesDetected
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeBuriedUtilitySurvey extends ActionDefinition<completeBuriedUtilitySurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeBuriedUtilitySurvey';
    description: 'Mark a buried utility survey as complete and verified, clearing the pre-work survey hard-gate.';
    displayName: 'Complete Buried Utility Survey';
    modifiedEntities: {
      BuriedUtilitySurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: completeBuriedUtilitySurvey.ParamsDefinition;
    rid: 'ri.action.complete-buried-utility-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-buried-utility-survey';

    signatures: completeBuriedUtilitySurvey.Signatures;
  };
  apiName: 'completeBuriedUtilitySurvey';
  type: 'action';
  unsanitizedApiName: 'complete-buried-utility-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeBuriedUtilitySurvey: completeBuriedUtilitySurvey = {
  apiName: 'completeBuriedUtilitySurvey',
  type: 'action',
  unsanitizedApiName: 'complete-buried-utility-survey',
  osdkMetadata: $osdkMetadata,
};
