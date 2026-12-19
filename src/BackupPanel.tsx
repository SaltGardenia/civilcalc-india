import { useState, useRef } from "react";
import { Download, FolderOpen } from "lucide-react";
import { backup, parseBackup, maxBytes, type Project } from "./backup";
import { costSummary } from "./engine.ts";
export function BackupPanel({
  current,
  restore,
}: {
  current: Project;
  restore: (p: Project) => void;
}) {
  const [preview, show] = useState<Project>();
  const [error, fail] = useState("");
  const [status, notify] = useState("");
  const [busy, wait] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  function save() {
    fail("");
    notify("");
    try {
      const url = URL.createObjectURL(
        new Blob([backup(current)], { type: "application/json" }),
      );
      const a = document.createElement("a");
      a.href = url;
      a.download =
        "CivilCalc-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch (e) {
      fail((e as Error).message);
    }
  }
  async function inspect(file: File) {
    show(undefined);
    fail("");
    notify("");
    wait(true);
    try {
      if (file.size > maxBytes) throw Error("Backup exceeds 4 MB.");
      show(parseBackup(await file.text()));
    } catch (e) {
      fail((e as Error).message);
    } finally {
      wait(false);
    }
  }
  return (
    <div className="noPrint mt-4">
      <div className="flex flex-wrap gap-3">
        <button className="outline" onClick={save}>
          <Download />
          Back up JSON
        </button>
        <button
          className="outline"
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          <FolderOpen />
          Restore backup
        </button>
        <input
          hidden
          ref={input}
          type="file"
          accept=".json,application/json"
          aria-label="Choose backup"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void inspect(file);
          }}
        />
      </div>
      {error && (
        <p role="alert" className="mt-3">
          {error}
        </p>
      )}
      {status && (
        <p role="status" className="mt-3">
          {status}
        </p>
      )}
      {preview && (
        <section
          className="rounded-xl p-4 mt-3 wrap-anywhere"
          style={{ background: "var(--light)" }}
        >
          <h2>Restore preview</h2>
          <strong>
            {preview.project || "Untitled"} · {preview.entries.length} items
          </strong>
          {costSummary(preview.entries).rows.map((row) => (
            <p key={row.label}>
              {row.label} · ₹
              {row.amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </p>
          ))}
          <p className="my-2">
            This replaces the current BOQ, saved rates and unsaved inputs on
            this device. Back up your existing work first. Only restore files
            you trust.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              className="primary"
              onClick={() => {
                try {
                  restore(preview);
                  show(undefined);
                  fail("");
                  notify("Project restored on this device.");
                } catch {
                  fail(
                    "Storage unavailable. Your existing project is unchanged.",
                  );
                }
              }}
            >
              Replace current project
            </button>
            <button className="outline" onClick={() => show(undefined)}>
              Cancel
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
