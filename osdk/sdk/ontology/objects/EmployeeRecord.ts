import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmployerOrganization } from './EmployerOrganization.js';
import type { PersonnelAction } from './PersonnelAction.js';
import type { OnboardingKioskSession } from './OnboardingKioskSession.js';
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

export namespace EmployeeRecord {
  export type PropertyKeys =
    | 'activeFlag'
    | 'createdAt'
    | 'egressPermitted'
    | 'employershaId'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'nyushaBi'
    | 'salaryBand'
    | 'shainMei'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly employee: $SingleLinkAccessor<PersonnelAction>;
    readonly employeeRef4: $SingleLinkAccessor<OnboardingKioskSession>;
    readonly employees: EmployerOrganization.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveFlag'
     */
    readonly activeFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'EmployershaId'
     */
    readonly employershaId: $PropType['string'] | undefined;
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
     *   display name: 'NyushaBi'
     */
    readonly nyushaBi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SalaryBand'
     */
    readonly salaryBand: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShainMei'
     */
    readonly shainMei: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmployeeRecord, EmployeeRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmployeeRecord.Props = keyof EmployeeRecord.Props,
  > = $Osdk.Instance<EmployeeRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmployeeRecord.Props = keyof EmployeeRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmployeeRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmployeeRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmployeeRecord.ObjectSet;
    props: EmployeeRecord.Props;
    linksType: EmployeeRecord.Links;
    strictProps: EmployeeRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EmployeeRecord';
    description: 'A personnel file for an employee of a small or mid-size employer served by the HR practice.';
    displayName: 'Employee Record';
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
      employee: $ObjectMetadata.Link<PersonnelAction, false>;
      employeeRef4: $ObjectMetadata.Link<OnboardingKioskSession, false>;
      employees: $ObjectMetadata.Link<EmployerOrganization, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveFlag'
       */
      activeFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EmployershaId'
       */
      employershaId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'NyushaBi'
       */
      nyushaBi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SalaryBand'
       */
      salaryBand: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShainMei'
       */
      shainMei: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EmployeeRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmployeeRecord = {
  type: 'object',
  apiName: 'EmployeeRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmployeeRecord',
  },
} satisfies EmployeeRecord & { internalDoNotUseMetadata: { rid: string } } as EmployeeRecord;
