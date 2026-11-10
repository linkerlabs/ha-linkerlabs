export interface HomeAssistant {
  connection: {
    sendMessagePromise: <T = unknown>(message: Record<string, unknown>) => Promise<T>;
    subscribeMessage: <T = unknown>(
      callback: (data: T) => void,
      subscribeMessage: Record<string, unknown>
    ) => Promise<() => void>;
  };
  states: Record<string, HassEntity>;
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>
  ) => Promise<unknown>;
  themes?: {
    darkMode?: boolean;
    theme?: string;
  };
}

export interface HassEntity<TAttributes = Record<string, unknown>> {
  entity_id: string;
  state: string;
  attributes: TAttributes;
  last_changed: string;
  last_updated: string;
}

export interface OpenHVACAttributes {
  current_brand?: string;
  target_brand?: string;
  hw_revision?: string;
  active_partition?: string;
  in_progress?: boolean;
  update_percentage?: number;
  status_message?: string;
  available_brands?: string[];
  available_versions?: string[];
  installed_version?: string;
  latest_version?: string;
  release_url?: string;
  title?: string;
  serial_number?: string;
  mac_suffix?: string;
  mac_address?: string;
  ip_address?: string;
  device_name?: string;
  area?: string;
}

export interface DiagnosticEntry {
  entity_id: string;
  name: string;
  state: string;
  unit?: string;
  device_class?: string;
  domain: string;
  category?: string | null;
}

export interface FleetNode {
  entry_id: string;
  node_id: string;
  name: string;
  area: string | null;
  mac: string;
  clean_mac: string;
  mac_suffix: string;
  serial_number: string;
  host: string;
  ota_port: number;
  model: string;
  board_rev: string;
  brand: string;
  target_brand: string | null;
  installed_version: string;
  latest_version: string;
  active_slot: string;
  available_brands: string[];
  available_versions: string[];
  is_online?: boolean;
  last_seen?: string | null;
  ota_in_progress: boolean;
  ota_progress: number;
  status_message: string;
  diagnostics?: Record<string, DiagnosticEntry>;
}

export interface UnmanagedCandidate {
  entry_id: string;
  title: string;
  host: string;
  mac: string;
  brand: string;
  hw_rev?: string;
}

export interface FleetResponse {
  product: string;
  fleet_count: number;
  managed_nodes: FleetNode[];
  unmanaged_candidates: UnmanagedCandidate[];
}

export interface OpenHVACCardConfig {
  type: string;
  entity: string;
  title?: string;
}

export interface CustomCardEntry {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}

export interface FlashTargetParams {
  key: string;
  targetBrand: string;
  targetVersion: string;
  entityId?: string;
  entryId?: string;
}
