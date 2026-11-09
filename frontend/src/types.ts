export interface HomeAssistant {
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

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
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
