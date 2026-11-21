export interface FrontendLocaleData {
  language?: string;
  time_format?: "12" | "24" | "language" | "system" | string;
  date_format?: string;
  time_zone?: string;
}

export interface HomeAssistant {
  auth?: {
    data?: {
      access_token?: string;
    };
    accessToken?: string;
  };
  fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response>;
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
  locale?: FrontendLocaleData;
  config?: {
    time_zone?: string;
    version?: string;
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
  available_brand_descriptors?: { key: string; label: string; port?: string }[];
  available_versions?: string[];
  brand_available_versions?: Record<string, string[]>;
  installed_version?: string;
  latest_version?: string;
  release_scope?: string;
  is_prerelease?: boolean;
  latest_release_info?: Record<string, any>;
  release_url?: string;
  title?: string;
  serial_number?: string;
  mac_suffix?: string;
  mac_address?: string;
  ip_address?: string;
  device_name?: string;
  area?: string;
  entry_id?: string;
  node_id?: string;
  mac?: string;
  clean_mac?: string;
  model?: string;
  is_verbose_debug?: boolean;
  telemetry_state?: string;
  presence_state?: string;
  last_seen?: string | null;
  advanced_telemetry?: Record<string, any>;
  rollback_alert?: Record<string, any>;
  has_rollback_alert?: boolean;
}

export interface OpenHVACCardConfig {
  type: string;
  entity?: string;
  mac?: string;
  title?: string;
}

export interface CustomCardEntry {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}
