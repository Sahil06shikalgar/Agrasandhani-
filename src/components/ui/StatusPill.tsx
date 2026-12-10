import type { Status } from "@/lib/site";

const map: Record<Status, string> = {
  Available: "status-pill status-available",
  Beta: "status-pill status-beta",
  "Coming Soon": "status-pill status-soon",
  Planned: "status-pill status-planned",
  Placeholder: "status-pill",
};

export function StatusPill({ status }: { status: Status }) {
  return <span className={map[status]}>{status}</span>;
}
