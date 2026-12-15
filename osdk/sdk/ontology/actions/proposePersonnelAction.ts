import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposePersonnelAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governorStatus: {
      displayName: 'GovernorStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proposedBy: {
      displayName: 'ProposedBy';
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
   * HR Advisor proposes a new personnel action for governor review.
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proposedBy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * HR Advisor proposes a new personnel action for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposePersonnelAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposePersonnelAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * HR Advisor proposes a new personnel action for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"string">} proposedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposePersonnelAction extends ActionDefinition<proposePersonnelAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposePersonnelAction';
    description: 'HR Advisor proposes a new personnel action for governor review.';
    displayName: 'Propose Personnel Action';
    modifiedEntities: {
      PersonnelAction: {
        created: true;
        modified: false;
      };
    };
    parameters: proposePersonnelAction.ParamsDefinition;
    rid: 'ri.action.propose-personnel-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-personnel-action';

    signatures: proposePersonnelAction.Signatures;
  };
  apiName: 'proposePersonnelAction';
  type: 'action';
  unsanitizedApiName: 'propose-personnel-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposePersonnelAction: proposePersonnelAction = {
  apiName: 'proposePersonnelAction',
  type: 'action',
  unsanitizedApiName: 'propose-personnel-action',
  osdkMetadata: $osdkMetadata,
};
