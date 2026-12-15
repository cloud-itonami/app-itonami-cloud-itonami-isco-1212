import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateOnboardingSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    badgeIssued: {
      displayName: 'BadgeIssued';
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
    kioskId: {
      displayName: 'KioskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionEnd: {
      displayName: 'SessionEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionStart: {
      displayName: 'SessionStart';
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
    welcomeKitDelivered: {
      displayName: 'WelcomeKitDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Starts a robotics kiosk onboarding session for a new hire.
   */
  export interface Params {
    readonly badgeIssued?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kioskId: ActionParam.PrimitiveType<'string'>;

    readonly sessionEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly welcomeKitDelivered?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Starts a robotics kiosk onboarding session for a new hire.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateOnboardingSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateOnboardingSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Starts a robotics kiosk onboarding session for a new hire.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [badgeIssued]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} kioskId
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [welcomeKitDelivered]
 */
export interface initiateOnboardingSession extends ActionDefinition<initiateOnboardingSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateOnboardingSession';
    description: 'Starts a robotics kiosk onboarding session for a new hire.';
    displayName: 'Initiate Onboarding Session';
    modifiedEntities: {
      OnboardingKioskSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateOnboardingSession.ParamsDefinition;
    rid: 'ri.action.initiate-onboarding-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-onboarding-session';

    signatures: initiateOnboardingSession.Signatures;
  };
  apiName: 'initiateOnboardingSession';
  type: 'action';
  unsanitizedApiName: 'initiate-onboarding-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateOnboardingSession: initiateOnboardingSession = {
  apiName: 'initiateOnboardingSession',
  type: 'action',
  unsanitizedApiName: 'initiate-onboarding-session',
  osdkMetadata: $osdkMetadata,
};
