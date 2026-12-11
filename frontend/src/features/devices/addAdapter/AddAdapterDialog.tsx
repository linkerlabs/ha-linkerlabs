import * as React from "react";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle2, Loader2, Plus } from "@/components/ui/icons";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode, UnmanagedCandidate } from "@/features/fleet";
import { useSetupFlow } from "@/features/setup";
import { brandLine } from "../copy";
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

/** Four bars and "Step 2 of 4: Add": the same on a phone and on a desktop, nothing to truncate. */
const Stepper: React.FC<{ phase: Phase }> = ({ phase }) => {
  const current = stepIndex(phase);
  const shown = Math.min(current, STEPS.length - 1);
  return (
    <div className="space-y-1.5 pt-0.5" role="group" aria-label="Progress">
      <ol className="flex gap-1.5">
        {STEPS.map((s, i) => (
          <li
            key={s.phase}
            aria-current={i === current ? "step" : undefined}
            aria-label={`${s.label}${i < current ? ", done" : ""}`}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < current ? "bg-ok" : i === current ? "bg-ha-primary" : "bg-ha-border"
            }`}
          />
        ))}
      </ol>
      <p className="text-xs text-ha-muted">
        {current >= STEPS.length ? (
          "All done"
        ) : (
          <>
            Step {shown + 1} of {STEPS.length}: <span className="text-ha-text font-medium">{STEPS[shown].label}</span>
          </>
        )}
      </p>
    </div>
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

/** The last steps: the same brand choice and install as a card's "Set up", inside the walkthrough. */
const SetupPhase: React.FC<{ nodeId: string; phase: Phase; onClose: () => void }> = ({ nodeId, phase, onClose }) => {
  const flow = useSetupFlow(nodeId, onClose);
  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<Plus className="h-5 w-5" />}
      iconClassName="bg-ha-primary/10 text-ha-primary border border-ha-primary/20"
      title="Add an adapter"
      subtitle={<Stepper phase={phase} />}
      footer={flow?.footer}
    >
      {flow?.body}
    </OpenModal>
  );
};

/**
 * A board that was set up before (re-added after "Remove from LinkerLabs", or configured at the factory) has nothing to
 * install, so the walkthrough would silently skip the brand. Say so and let the user keep it or change it.
 */
const AlreadySetUp: React.FC<{ node: FleetNode; onClose: () => void }> = ({ node, onClose }) => {
  const catalog = useOpenHVACStore((s) => s.catalog);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const brand = brandLine(catalog?.brands.find((b) => b.key === node.brand), node.brand);
  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<Plus className="h-5 w-5" />}
      iconClassName="bg-ha-primary/10 text-ha-primary border border-ha-primary/20"
      title="Add an adapter"
      subtitle={<Stepper phase="done" />}
      footer={
        <div className="flex flex-wrap justify-end gap-2 w-full">
          <Button variant="outline" onClick={() => setActiveModal("change_ac", node)}>
            Change AC brand
          </Button>
          <Button onClick={onClose}>Keep it</Button>
        </div>
      }
    >
      <div className="py-2 flex gap-3">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-ok" />
        <div className="space-y-1">
          <p className="text-sm font-medium">{node.name} was already set up</p>
          <p className="text-sm text-ha-muted">
            {brand ? `It is set for ${brand}. ` : ""}Keep that if it matches your air conditioner, or change the brand.
          </p>
        </div>
      </div>
    </OpenModal>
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

  const [addedMac, setAddedMac] = React.useState<string | null>(null);
  const [named, setNamed] = React.useState(false);
  const [sawSetup, setSawSetup] = React.useState(false);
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

  React.useEffect(() => {
    if (phase === "setup") setSawSetup(true);
  }, [phase]);

  if (added && phase === "done" && !sawSetup) return <AlreadySetUp node={added} onClose={onClose} />;
  if (added && (phase === "setup" || phase === "done")) {
    return <SetupPhase nodeId={added.node_id} phase={phase} onClose={onClose} />;
  }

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
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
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

      </div>
    </OpenModal>
  );
};
