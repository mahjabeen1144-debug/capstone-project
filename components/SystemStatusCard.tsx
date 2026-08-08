export interface SystemStatusResult {
  service: string;
  status: string;
  uptime?: string;
  timestamp?: string;
}

export interface SystemStatusCardProps {
  result: SystemStatusResult;
}

export function SystemStatusCard({ result }: SystemStatusCardProps) {
  return (
    <div
      aria-label={`System status for ${result.service}`}
      className="rounded border border-emerald-500 bg-emerald-950 p-3 text-sm"
    >
      <h4 className="mb-1 font-bold text-emerald-400">System Status Card</h4>
      <p>
        Service: <span>{result.service}</span>
      </p>
      <p>
        Status: <span className="text-green-300">{result.status}</span>
      </p>
    </div>
  );
}
