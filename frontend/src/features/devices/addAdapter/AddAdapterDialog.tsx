import * as React from "react";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Check, Loader2, Plus } from "@/components/ui/icons";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { UnmanagedCandidate } from "@/features/fleet";
import { ADOPT_ACTION, CANDIDATE_HINT, CANDIDATE_TITLE, HA_INTEGRATIONS_PATH, type AdoptNote } from "../adoption";
import { useAdopt } from "../hooks/useAdopt";
import {
  HELP_ITEMS,
  STEPS,
  findAdded,
  phaseFor,
  showHelp,
  stepIndex,
  type Phase,
} from "./walkthrough";

const NOTE_TONE: Record<AdoptNote["tone"], string> = { info: "text-info", warn: "text-warn", fault: "text-fault" };
const MAX_NAME_LEN = 64;

const Stepper: React.FC<{ phase: Phase }> = ({ phase }) => {
  const current = stepIndex(phase);
  return (
    <ol className="flex items-center gap-2 text-xs" aria-label="Steps">
      {STEPS.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s.phase} className="flex items-center gap-2 min-w-0" aria-current={active ? "step" : undefined}>
            <span
              className={`h-5 w-5 shrink-0 rounded-full border flex items-center justify-center text-xs ${
                done
                  ? "bg-ok/15 border-ok/40 text-ok"
                  : active
                    ? "bg-ha-primary/15 border-ha-primary text-ha-primary"
                    : "border-ha-border text-ha-muted"
              }`}
            >
              {done ? <Check className="h-3 w-3" /> : i + 1}
            </span>
            <span className={`truncate ${active ? "text-ha-text font-medium" : "text-ha-muted"}`}>{s.label}</span>
            {i < STEPS.length - 1 && <span className="h-px w-3 bg-ha-border shrink-0" />}
          </li>
        );
      })}
    </ol>
  );
};

/** Step 1: plug in, join its Wi-Fi, wait. After a while: what to check. */
const FindStep: React.FC<{ elapsedMs: number }> = ({ elapsedMs }) => (
  <div className="space-y-4">
    <ol className="list-decimal pl-5 space-y-1.5 text-sm text-ha-muted">
      <li>Plug the adapter into your indoor unit.</li>
      <li>
        On your phone, connect to its Wi-Fi network <span className="text-ha-text font-medium">OpenHVAC … Setup</span> and
        choose your home Wi-Fi.
      </li>
      <li>Within a minute it appears here.</li>
    </ol>
    <p className="flex items-center gap-2 text-sm text-ha-muted" role="status">
      <Loader2 className="h-4 w-4 animate-spin" />
      Looking for adapters on your network…
    </p>
    {showHelp(elapsedMs) && (
      <section className="rounded-lg border border-warn/30 bg-warn/5 p-3 space-y-2" aria-label="Nothing found yet">
        <p className="flex items-center gap-2 text-sm font-medium text-ha-text">
          <AlertTriangle className="h-4 w-4 text-warn" />
          Nothing yet. Check these:
        </p>
        <ul className="space-y-2">
          {HELP_ITEMS.map((item) => (
            <li key={item.title} className="text-sm">
              <span className="font-medium text-ha-text">{item.title}.</span>{" "}
              <span className="text-ha-muted">{item.text}</span>
              {item.link && (
                <>
                  {" "}
                  <a className="underline text-ha-primary" href={item.link.href} target="_top">
                    {item.link.label}
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    )}
  </div>
);

/** Step 2: one found adapter, with the area and the Add button. */
const AddRow: React.FC<{ candidate: UnmanagedCandidate; onAdded: (c: UnmanagedCandidate) => void }> = ({
  candidate,
  onAdded,
}) => {
  const { areas, areaId, setAreaId, adding, note, add } = useAdopt(candidate, onAdded);
  return (
    <li className="rounded-lg border border-ha-border bg-ha-card p-3 space-y-2">
      <div className="min-w-0">
        <p className="text-sm font-medium truncate">{CANDIDATE_TITLE[candidate.stage]}</p>
        <p className="text-xs text-ha-muted truncate">
          {candidate.title}
          {candidate.host ? ` · ${candidate.host}` : ""}
        </p>
        <p className="text-xs text-ha-muted">{CANDIDATE_HINT[candidate.stage]}</p>
      </div>
      <div className="flex items-end gap-2">
        {areas.length > 0 && (
          <label className="flex-1 text-xs text-ha-muted">
            Area
            <select
              value={areaId}
              disabled={adding}
              onChange={(e) => setAreaId((e.target as HTMLSelectElement).value)}
              className="mt-1 block w-full h-9 rounded-lg border border-ha-border bg-ha-card px-3 text-sm text-ha-text focus:outline-none focus:border-ha-primary disabled:opacity-60"
            >
              <option value="">No area</option>
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <Button isLoading={adding} loadingText="Adding…" onClick={() => void add()}>
          {ADOPT_ACTION[candidate.stage]}
        </Button>
      </div>
      {note && (
        <p className={`text-xs ${NOTE_TONE[note.tone]}`}>
          {note.text}
          {note.openHomeAssistant && (
            <>
              {" "}
              <a className="underline" href={HA_INTEGRATIONS_PATH} target="_top">
                Open Home Assistant
              </a>
            </>
          )}
        </p>
      )}
    </li>
  );
};

/** Step 3: the name the thermostat card will carry. Optional. */
const NameStep: React.FC<{ nodeName: string; onDone: () => void; onRename: (name: string) => Promise<string | null> }> = ({
  nodeName,
  onDone,
  onRename,
}) => {
  const [value, setValue] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const save = async () => {
    setBusy(true);
    setError(null);
    const failure = await onRename(value.trim());
    setBusy(false);
    if (failure) setError(failure);
    else onDone();
  };
  return (
    <div className="space-y-2">
      <p className="text-sm text-ha-muted">
        Added. Give it a name you will recognise; Home Assistant's thermostat card uses it too.
      </p>
      <label htmlFor="add-adapter-name" className="text-xs font-medium text-ha-muted block">
        Name
      </label>
      <input
        id="add-adapter-name"
        type="text"
        value={value}
        maxLength={MAX_NAME_LEN}
        autoFocus
        placeholder={nodeName}
        onChange={(e) => setValue((e.target as HTMLInputElement).value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && value.trim() && !busy) void save();
        }}
        className="w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-sm focus:outline-none focus:border-ha-primary transition-colors"
      />
      <p className="text-xs text-ha-muted">For example "Living room AC". You can change it later from the card's menu.</p>
      {error && <p className="text-xs text-fault">{error}</p>}
      <div className="flex justify-end gap-2 pt-1">
        <Button variant="outline" size="sm" disabled={busy} onClick={onDone}>
          Skip
        </Button>
        <Button size="sm" isLoading={busy} loadingText="Saving…" disabled={!value.trim()} onClick={() => void save()}>
          Save name
        </Button>
      </div>
    </div>
  );
};

/**
 * "Add an adapter": plug in, find it, add it, name it, choose the AC brand. The step shown is worked out from facts
 * (`phaseFor`), so it is right even if the adapter is added from another tab meanwhile.
 */
export const AddAdapterDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const candidates = useOpenHVACStore((s) => s.unmanagedCandidates);
  const nodes = useOpenHVACStore((s) => s.fleetNodes);
  const renameNode = useOpenHVACStore((s) => s.renameNode);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);

  const [addedMac, setAddedMac] = React.useState<string | null>(null);
  const [named, setNamed] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(0);

  const phase = phaseFor({ candidates, nodes, addedMac, named });
  const added = findAdded(nodes, addedMac);

  React.useEffect(() => {
    if (phase !== "find") return;
    const started = Date.now() - elapsed;
    const timer = window.setInterval(() => setElapsed(Date.now() - started), 1000);
    return () => window.clearInterval(timer);
    // `elapsed` is read once to carry the wait across a re-render; the timer owns it afterwards
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const openSetup = () => {
    if (!added) return;
    setActiveModal(added.setup?.needs_onboarding ? "setup" : "change_ac", added);
  };

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<Plus className="h-5 w-5" />}
      iconClassName="bg-ha-primary/10 text-ha-primary border border-ha-primary/20"
      title="Add an adapter"
      subtitle={<Stepper phase={phase} />}
      footer={
        <div className="flex items-center justify-end gap-2 w-full">
          {phase === "setup" && (
            <Button size="sm" onClick={openSetup}>
              Choose the AC brand
            </Button>
          )}
          <Button variant={phase === "done" ? "default" : "outline"} size="sm" onClick={onClose}>
            {phase === "done" ? "Done" : "Close"}
          </Button>
        </div>
      }
    >
      <div className="py-2">
        {phase === "find" && <FindStep elapsedMs={elapsed} />}

        {phase === "add" && (
          <ul className="space-y-3">
            {candidates.map((c) => (
              <AddRow key={c.entry_id} candidate={c} onAdded={(done) => setAddedMac(done.mac)} />
            ))}
            {addedMac && candidates.length === 0 && (
              <li className="flex items-center gap-2 text-sm text-ha-muted" role="status">
                <Loader2 className="h-4 w-4 animate-spin" />
                Finishing…
              </li>
            )}
          </ul>
        )}

        {phase === "name" && added && (
          <NameStep nodeName={added.name} onDone={() => setNamed(true)} onRename={(name) => renameNode(added, name)} />
        )}

        {phase === "setup" && (
          <p className="text-sm text-ha-muted">
            One thing left: tell the adapter which air conditioner it is plugged into. It installs the matching firmware.
          </p>
        )}

        {phase === "done" && added && (
          <p className="flex items-center gap-2 text-sm text-ha-text">
            <Check className="h-4 w-4 text-ok" />
            {added.name} is ready.
          </p>
        )}
      </div>
    </OpenModal>
  );
};
