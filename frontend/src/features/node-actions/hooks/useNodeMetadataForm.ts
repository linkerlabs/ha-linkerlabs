import { useState, useEffect, useCallback } from "react";
import { getErrorMessage } from "@/core/utils";
import type { FleetNode } from "@/features/fleet";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";

export function useNodeMetadataForm(node: FleetNode | null) {
  const saveNodeMetadata = useOpenHVACStore((s) => s.saveNodeMetadata);

  const [indoorModel, setIndoorModel] = useState<string>("");
  const [outdoorModel, setOutdoorModel] = useState<string>("");
  const [locationTag, setLocationTag] = useState<string>("");
  const [customNotes, setCustomNotes] = useState<string>("");
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (node) {
      setIndoorModel(node.indoor_model || "");
      setOutdoorModel(node.outdoor_model || "");
      setLocationTag(node.location_tag || "");
      setCustomNotes(node.custom_notes || "");
      setSaveSuccess(false);
      setErrorMessage(null);
    }
  }, [node]);

  const saveMetadata = useCallback(async (): Promise<boolean> => {
    if (!node) return false;
    setIsSaving(true);
    setSaveSuccess(false);
    setErrorMessage(null);

    try {
      const ok = await saveNodeMetadata(node.entry_id, {
        indoor_model: indoorModel.trim(),
        outdoor_model: outdoorModel.trim(),
        location_tag: locationTag.trim(),
        custom_notes: customNotes.trim(),
      });
      if (ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2500);
      }
      return ok;
    } catch (err) {
      setErrorMessage(getErrorMessage(err, "Failed to save field notes."));
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [node, indoorModel, outdoorModel, locationTag, customNotes, saveNodeMetadata]);

  return {
    indoorModel,
    setIndoorModel,
    outdoorModel,
    setOutdoorModel,
    locationTag,
    setLocationTag,
    customNotes,
    setCustomNotes,
    isSaving,
    saveSuccess,
    errorMessage,
    saveMetadata,
  };
}
