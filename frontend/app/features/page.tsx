import Link from "next/link";

export const metadata = {
  title: "Features Reference | Hybrid NIDS Console",
  description: "Detailed reference documentation for all 78 flow features and 1500 packet payload bytes used by the Hybrid NIDS detection models.",
};

// ──────────────────────────────────────────────
// Flow feature definitions (78 features, CICIDS2017)
// ──────────────────────────────────────────────
const FLOW_FEATURES: { name: string; description: string; category: string }[] = [
  // ── Basic Flow Metrics ──
  { name: "Destination Port", description: "TCP/UDP destination port number of the connection.", category: "Basic" },
  { name: "Flow Duration", description: "Total duration of the flow in microseconds.", category: "Basic" },
  { name: "Total Fwd Packets", description: "Total packets transmitted in the forward direction (client → server).", category: "Basic" },
  { name: "Total Backward Packets", description: "Total packets transmitted in the backward direction (server → client).", category: "Basic" },
  { name: "Total Length of Fwd Packets", description: "Total cumulative size (bytes) of forward packets.", category: "Basic" },
  { name: "Total Length of Bwd Packets", description: "Total cumulative size (bytes) of backward packets.", category: "Basic" },
  // ── Forward Packet Length ──
  { name: "Fwd Packet Length Max", description: "Maximum packet length in the forward direction.", category: "Packet Length" },
  { name: "Fwd Packet Length Min", description: "Minimum packet length in the forward direction.", category: "Packet Length" },
  { name: "Fwd Packet Length Mean", description: "Mean (average) packet length in the forward direction.", category: "Packet Length" },
  { name: "Fwd Packet Length Std", description: "Standard deviation of forward packet lengths.", category: "Packet Length" },
  // ── Backward Packet Length ──
  { name: "Bwd Packet Length Max", description: "Maximum packet length in the backward direction.", category: "Packet Length" },
  { name: "Bwd Packet Length Min", description: "Minimum packet length in the backward direction.", category: "Packet Length" },
  { name: "Bwd Packet Length Mean", description: "Mean (average) packet length in the backward direction.", category: "Packet Length" },
  { name: "Bwd Packet Length Std", description: "Standard deviation of backward packet lengths.", category: "Packet Length" },
  // ── Flow Rate ──
  { name: "Flow Bytes/s", description: "Number of bytes transferred per second during the flow.", category: "Flow Rate" },
  { name: "Flow Packets/s", description: "Number of packets transferred per second during the flow.", category: "Flow Rate" },
  // ── Flow IAT (Inter-Arrival Time) ──
  { name: "Flow IAT Mean", description: "Mean inter-arrival time between flow packets.", category: "Timing" },
  { name: "Flow IAT Std", description: "Standard deviation of inter-arrival times.", category: "Timing" },
  { name: "Flow IAT Max", description: "Maximum inter-arrival time between flow packets.", category: "Timing" },
  { name: "Flow IAT Min", description: "Minimum inter-arrival time between flow packets.", category: "Timing" },
  // ── Forward IAT ──
  { name: "Fwd IAT Total", description: "Total inter-arrival time in the forward direction.", category: "Timing" },
  { name: "Fwd IAT Mean", description: "Mean inter-arrival time for forward packets.", category: "Timing" },
  { name: "Fwd IAT Std", description: "Standard deviation of forward inter-arrival times.", category: "Timing" },
  { name: "Fwd IAT Max", description: "Maximum forward inter-arrival time.", category: "Timing" },
  { name: "Fwd IAT Min", description: "Minimum forward inter-arrival time.", category: "Timing" },
  // ── Backward IAT ──
  { name: "Bwd IAT Total", description: "Total inter-arrival time in the backward direction.", category: "Timing" },
  { name: "Bwd IAT Mean", description: "Mean inter-arrival time for backward packets.", category: "Timing" },
  { name: "Bwd IAT Std", description: "Standard deviation of backward inter-arrival times.", category: "Timing" },
  { name: "Bwd IAT Max", description: "Maximum backward inter-arrival time.", category: "Timing" },
  { name: "Bwd IAT Min", description: "Minimum backward inter-arrival time.", category: "Timing" },
  // ── Flags ──
  { name: "Fwd PSH Flags", description: "Number of times the PSH flag was set in forward packets.", category: "Flags" },
  { name: "Bwd PSH Flags", description: "Number of times the PSH flag was set in backward packets.", category: "Flags" },
  { name: "Fwd URG Flags", description: "Number of times the URG flag was set in forward packets.", category: "Flags" },
  { name: "Bwd URG Flags", description: "Number of times the URG flag was set in backward packets.", category: "Flags" },
  // ── Header ──
  { name: "Fwd Header Length", description: "Total bytes of forward packet headers.", category: "Header" },
  { name: "Bwd Header Length", description: "Total bytes of backward packet headers.", category: "Header" },
  // ── Packet Rate ──
  { name: "Fwd Packets/s", description: "Number of forward packets per second.", category: "Flow Rate" },
  { name: "Bwd Packets/s", description: "Number of backward packets per second.", category: "Flow Rate" },
  // ── Aggregate Packet Stats ──
  { name: "Min Packet Length", description: "Minimum length of a packet in the flow.", category: "Packet Length" },
  { name: "Max Packet Length", description: "Maximum length of a packet in the flow.", category: "Packet Length" },
  { name: "Packet Length Mean", description: "Mean length of a packet in the flow.", category: "Packet Length" },
  { name: "Packet Length Std", description: "Standard deviation of packet lengths in the flow.", category: "Packet Length" },
  { name: "Packet Length Variance", description: "Variance of packet lengths in the flow.", category: "Packet Length" },
  // ── TCP Flags ──
  { name: "FIN Flag Count", description: "Number of packets with the FIN flag set.", category: "Flags" },
  { name: "SYN Flag Count", description: "Number of packets with the SYN flag set.", category: "Flags" },
  { name: "RST Flag Count", description: "Number of packets with the RST flag set.", category: "Flags" },
  { name: "PSH Flag Count", description: "Number of packets with the PSH flag set.", category: "Flags" },
  { name: "ACK Flag Count", description: "Number of packets with the ACK flag set.", category: "Flags" },
  { name: "URG Flag Count", description: "Number of packets with the URG flag set.", category: "Flags" },
  { name: "CWE Flag Count", description: "Number of packets with the CWE (Congestion Window) flag set.", category: "Flags" },
  { name: "ECE Flag Count", description: "Number of packets with the ECE (ECN-Echo) flag set.", category: "Flags" },
  // ── Ratio & Averages ──
  { name: "Down/Up Ratio", description: "Ratio of download to upload data volume.", category: "Ratio" },
  { name: "Average Packet Size", description: "Average size of packets in the flow.", category: "Ratio" },
  { name: "Avg Fwd Segment Size", description: "Average segment size observed in forward direction.", category: "Ratio" },
  { name: "Avg Bwd Segment Size", description: "Average segment size observed in backward direction.", category: "Ratio" },
  // ── Bulk Rate ──
  { name: "Fwd Avg Bytes/Bulk", description: "Average number of bytes in bulk transfers (forward).", category: "Bulk" },
  { name: "Fwd Avg Packets/Bulk", description: "Average number of packets in bulk transfers (forward).", category: "Bulk" },
  { name: "Fwd Avg Bulk Rate", description: "Average bulk transfer rate in the forward direction.", category: "Bulk" },
  { name: "Bwd Avg Bytes/Bulk", description: "Average number of bytes in bulk transfers (backward).", category: "Bulk" },
  { name: "Bwd Avg Packets/Bulk", description: "Average number of packets in bulk transfers (backward).", category: "Bulk" },
  { name: "Bwd Avg Bulk Rate", description: "Average bulk transfer rate in the backward direction.", category: "Bulk" },
  // ── Subflow ──
  { name: "Subflow Fwd Packets", description: "Average number of packets in a sub-flow (forward).", category: "Subflow" },
  { name: "Subflow Fwd Bytes", description: "Average number of bytes in a sub-flow (forward).", category: "Subflow" },
  { name: "Subflow Bwd Packets", description: "Average number of packets in a sub-flow (backward).", category: "Subflow" },
  { name: "Subflow Bwd Bytes", description: "Average number of bytes in a sub-flow (backward).", category: "Subflow" },
  // ── Window ──
  { name: "Init_Win_bytes_forward", description: "Initial TCP window size in the forward direction.", category: "Window" },
  { name: "Init_Win_bytes_backward", description: "Initial TCP window size in the backward direction.", category: "Window" },
  // ── Activity ──
  { name: "act_data_pkt_fwd", description: "Count of packets with at least 1 byte of TCP data payload (forward).", category: "Activity" },
  { name: "min_seg_size_forward", description: "Minimum segment size observed in the forward direction.", category: "Activity" },
  // ── Active/Idle ──
  { name: "Active Mean", description: "Mean time a flow was active before going idle.", category: "Active/Idle" },
  { name: "Active Std", description: "Standard deviation of active times.", category: "Active/Idle" },
  { name: "Active Max", description: "Maximum time the flow was active.", category: "Active/Idle" },
  { name: "Active Min", description: "Minimum time the flow was active.", category: "Active/Idle" },
  { name: "Idle Mean", description: "Mean time a flow was idle before becoming active.", category: "Active/Idle" },
  { name: "Idle Std", description: "Standard deviation of idle times.", category: "Active/Idle" },
  { name: "Idle Max", description: "Maximum time the flow was idle.", category: "Active/Idle" },
  { name: "Idle Min", description: "Minimum time the flow was idle.", category: "Active/Idle" },
];

// Unique categories for tab filtering
const CATEGORIES = Array.from(new Set(FLOW_FEATURES.map((f) => f.category)));

// ──────────────────────────────────────────────
// Category color mapping
// ──────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, string> = {
  Basic: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Packet Length": "bg-violet-500/20 text-violet-400 border-violet-500/30",
  "Flow Rate": "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  Timing: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Flags: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  Header: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  Ratio: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  Bulk: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Subflow: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Window: "bg-sky-500/20 text-sky-400 border-sky-500/30",
  Activity: "bg-lime-500/20 text-lime-400 border-lime-500/30",
  "Active/Idle": "bg-pink-500/20 text-pink-400 border-pink-500/30",
};

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900 px-6 py-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-zinc-800 border border-zinc-700 p-2 rounded-lg">
              <svg
                className="w-5 h-5 text-blue-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-zinc-100 tracking-tight">
                Hybrid NIDS Console
              </h1>
              <p className="text-xs text-zinc-400 font-mono">Multi-Class Threat Classification</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <nav className="flex items-center gap-1">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-md text-xs font-medium text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
              >
                Detection
              </Link>
              <Link
                href="/features"
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-zinc-800 text-zinc-100 border border-zinc-700"
              >
                Features Reference
              </Link>
            </nav>
            <div className="h-4 w-px bg-zinc-700" />
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-mono text-zinc-400">Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <section className="flex-1 max-w-7xl w-full mx-auto p-6 flex flex-col gap-8">
        
        {/* Page Title */}
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Features Reference</h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-3xl">
            This page documents all input features used by the Hybrid NIDS model ensemble. The system requires two types of inputs: <strong className="text-zinc-200">78 flow-level features</strong> derived from network traffic metadata and <strong className="text-zinc-200">1500 packet-level bytes</strong> from raw payload inspection.
          </p>
        </div>

        {/* ─── Flow Features Section ─── */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">Flow Features</h3>
              <p className="text-xs text-zinc-400 mt-1">
                78 statistical features extracted per network flow (based on CICIDS2017 dataset specification).
              </p>
            </div>
            <span className="bg-zinc-800 border border-zinc-700 px-3 py-1 rounded-md text-[11px] font-mono text-zinc-300">
              {FLOW_FEATURES.length} features
            </span>
          </div>

          {/* Category Legend */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <span
                key={cat}
                className={`text-[10px] px-2.5 py-1 rounded-md border font-mono ${CATEGORY_COLORS[cat] || "bg-zinc-800 text-zinc-400 border-zinc-700"}`}
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Feature Table */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-900">
                  <th className="text-left px-4 py-3 text-zinc-400 font-semibold font-mono w-10">#</th>
                  <th className="text-left px-4 py-3 text-zinc-400 font-semibold">Feature Name</th>
                  <th className="text-left px-4 py-3 text-zinc-400 font-semibold hidden md:table-cell">Category</th>
                  <th className="text-left px-4 py-3 text-zinc-400 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                {FLOW_FEATURES.map((feature, index) => (
                  <tr
                    key={index}
                    className="border-b border-zinc-800/60 hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="px-4 py-2.5 text-zinc-500 font-mono">{index + 1}</td>
                    <td className="px-4 py-2.5 text-zinc-200 font-medium font-mono text-[11px]">
                      {feature.name}
                    </td>
                    <td className="px-4 py-2.5 hidden md:table-cell">
                      <span className={`text-[9px] px-2 py-0.5 rounded border font-mono ${CATEGORY_COLORS[feature.category] || "bg-zinc-800 text-zinc-400 border-zinc-700"}`}>
                        {feature.category}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-zinc-400">{feature.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ─── Packet Features Section ─── */}
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-lg font-semibold text-zinc-100">Packet Payload Features</h3>
            <p className="text-xs text-zinc-400 mt-1">
              1500 raw byte values extracted from the packet payload, fed into a 1D Convolutional Neural Network (CNN).
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 flex flex-col gap-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Input Shape</div>
                <div className="text-lg font-bold text-zinc-100 font-mono">(1, 1500, 1)</div>
                <p className="text-[10px] text-zinc-500">1 sample × 1500 features × 1 channel</p>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 flex flex-col gap-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Value Range</div>
                <div className="text-lg font-bold text-zinc-100 font-mono">0 – 255</div>
                <p className="text-[10px] text-zinc-500">Each byte value represents a single octet from the raw network packet payload</p>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 flex flex-col gap-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Model</div>
                <div className="text-lg font-bold text-zinc-100 font-mono">1D CNN</div>
                <p className="text-[10px] text-zinc-500">TensorFlow Keras convolutional neural network for deep packet inspection</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold text-zinc-300">Byte Position Layout</h4>
              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-zinc-800">
                      <th className="text-left pb-2 text-zinc-400 font-semibold font-mono">Byte Range</th>
                      <th className="text-left pb-2 text-zinc-400 font-semibold">Typical Content</th>
                      <th className="text-left pb-2 text-zinc-400 font-semibold">Significance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-zinc-800/60">
                      <td className="py-2.5 text-blue-400 font-mono">Bytes 0 – 19</td>
                      <td className="py-2.5 text-zinc-300">IP Header</td>
                      <td className="py-2.5 text-zinc-400">Source/destination IP, TTL, protocol, header checksum</td>
                    </tr>
                    <tr className="border-b border-zinc-800/60">
                      <td className="py-2.5 text-blue-400 font-mono">Bytes 20 – 39</td>
                      <td className="py-2.5 text-zinc-300">TCP/UDP Header</td>
                      <td className="py-2.5 text-zinc-400">Port numbers, sequence numbers, flags, window size</td>
                    </tr>
                    <tr className="border-b border-zinc-800/60">
                      <td className="py-2.5 text-blue-400 font-mono">Bytes 40 – 99</td>
                      <td className="py-2.5 text-zinc-300">Application Header</td>
                      <td className="py-2.5 text-zinc-400">HTTP headers, TLS handshake, DNS query fields, SSH version</td>
                    </tr>
                    <tr className="border-b border-zinc-800/60">
                      <td className="py-2.5 text-blue-400 font-mono">Bytes 100 – 499</td>
                      <td className="py-2.5 text-zinc-300">Primary Payload</td>
                      <td className="py-2.5 text-zinc-400">Core application data; attack signatures are commonly found here</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-blue-400 font-mono">Bytes 500 – 1499</td>
                      <td className="py-2.5 text-zinc-300">Extended Payload</td>
                      <td className="py-2.5 text-zinc-400">Remaining data or zero-padded if the packet is shorter than 1500 bytes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Model Architecture Section ─── */}
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-lg font-semibold text-zinc-100">Model Ensemble Architecture</h3>
            <p className="text-xs text-zinc-400 mt-1">
              The hybrid system combines flow-based and packet-based models using weighted probability fusion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-200">LightGBM</span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-blue-500/15 text-blue-400 rounded border border-blue-500/20">Flow</span>
              </div>
              <p className="text-[11px] text-zinc-400">Gradient boosting classifier trained on 78 flow-level features. Captures non-linear relationships in traffic statistics.</p>
              <div className="mt-auto pt-2 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 font-mono">Fusion Weight</span>
                <span className="text-xs text-zinc-200 font-mono font-bold">40%</span>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-200">Random Forest</span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-blue-500/15 text-blue-400 rounded border border-blue-500/20">Flow</span>
              </div>
              <p className="text-[11px] text-zinc-400">Ensemble of decision trees providing robust classification on flow-level statistics with low variance.</p>
              <div className="mt-auto pt-2 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 font-mono">Fusion Weight</span>
                <span className="text-xs text-zinc-200 font-mono font-bold">60%</span>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-200">1D CNN</span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-violet-500/15 text-violet-400 rounded border border-violet-500/20">Packet</span>
              </div>
              <p className="text-[11px] text-zinc-400">Deep convolutional network that processes raw packet payloads (1500 bytes) to detect byte-level attack patterns.</p>
              <div className="mt-auto pt-2 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 font-mono">Packet Weight</span>
                <span className="text-xs text-zinc-200 font-mono font-bold">32%</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h4 className="text-xs font-semibold text-zinc-300 mb-3">Hybrid Fusion Formula</h4>
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-sm text-center text-zinc-200">
              <span className="text-blue-400">P<sub>hybrid</sub></span> = 0.68 × <span className="text-blue-400">P<sub>flow</sub></span> + 0.32 × <span className="text-violet-400">P<sub>packet</sub></span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-3 text-center">
              Where <span className="text-blue-400 font-mono">P<sub>flow</sub></span> = 0.4 × LightGBM + 0.6 × Random Forest. Final probabilities are L1-normalized.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-900 px-6 py-4 text-center">
        <p className="text-[10px] text-zinc-500 font-mono">
          Console version 1.0.0. Powered by LightGBM, Random Forest, and TensorFlow CNN ensemble.
        </p>
      </footer>
    </main>
  );
}
