export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.belmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Belgium Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Belgium's public-sector market-entry and procurement compliance domain, covering statutory obligations, culture catalogs, market-entry phases, and the governing actor that enforces compli" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bel-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryObligation": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceRegistry": "entityId",
  "GovernanceActor": "entityId",
  "ProvenanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statutory-obligation": {
    "objectType": "StatutoryObligation",
    "primaryKey": "entityId"
  },
  "register-market-entry-actor": {
    "objectType": "ComplianceRegistry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "record-culture-provenance": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  },
  "activate-governance-actor": {
    "objectType": "GovernanceActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
