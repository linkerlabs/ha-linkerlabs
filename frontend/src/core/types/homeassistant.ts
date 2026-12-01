export interface FrontendLocaleData {
  language?: string;
  time_format?: "12" | "24" | "language" | "system" | string;
  date_format?: string;
  time_zone?: string;
}

/** The session object of the websocket library (`hass.auth`). Its tokens last 30 minutes; it refreshes them on request. */
export interface HomeAssistantAuth {
  data?: {
    access_token?: string;
    /** Epoch milliseconds the access token stops working. */
    expires?: number;
  };
  accessToken?: string;
  expired?: boolean;
  refreshAccessToken?: () => Promise<void>;
}

export interface HomeAssistant {
  auth?: HomeAssistantAuth;
  fetchWithAuth?: (path: string, init?: RequestInit) => Promise<Response>;
  connection: {
    sendMessagePromise: <T = unknown>(message: Record<string, unknown>) => Promise<T>;
    subscribeMessage: <T = unknown>(
      callback: (data: T) => void,
      subscribeMessage: Record<string, unknown>,
      options?: { resubscribe?: boolean }
    ) => Promise<() => void>;
    /** Connection events; `ready` fires again after every reconnect. Absent in the dev testbed. */
    addEventListener?: (event: "ready" | "disconnected", callback: () => void) => void;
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
  /** Home Assistant's area registry as the frontend holds it. */
  areas?: Record<string, { area_id: string; name: string }>;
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

