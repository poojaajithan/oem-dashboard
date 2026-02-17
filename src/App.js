import './App.css';
import StatCard from './StatCard';
import { useState } from 'react';

const targets = [
  { id: 1, name: "exadb-prod-01", type: "Exadata", cloud: "OCI", status: "UP" },
  { id: 2, name: "exadb-prod-02", type: "Exadata", cloud: "OCI", status: "WARNING" },
  { id: 3, name: "aws-rds-analytics", type: "Database", cloud: "Multi-Cloud@AWS", status: "UP" },
  { id: 4, name: "azure-db-staging", type: "Database", cloud: "Multi-Cloud@Azure", status: "DOWN" },
];

const cloudOptions = [
  { label: "ALL", value: "ALL" },
  { label: "Multi-Cloud@AWS", value: "Multi-Cloud@AWS" },
  { label: "Multi-Cloud@Azure", value: "Multi-Cloud@Azure" },
  { label: "Multi-Cloud@GCP", value: "Multi-Cloud@GCP" },
];

function App() {
  const filterDivStyle = { display: "flex", gap: 8, marginBottom: 24 };

  const [cloudFilter, setCloudFilter] = useState("ALL");
  const filtered = targets.filter(
    (t) => cloudFilter === "ALL" || cloudFilter === t.cloud
  );

  return (
    <div style={{ padding: 32, background: "#f8fafc", minHeight: "100vh" }}>
      {/* Filter buttons */}
      <div style={filterDivStyle}>
        {cloudOptions.map((cloud) => (
          <button
            key={cloud.value}
            onClick={() => setCloudFilter(cloud.value)}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "1px solid #e2e8f0",
              background: cloudFilter === cloud.value ? "#0f172a" : "#fff",
              color: cloudFilter === cloud.value ? "#fff" : "#475569",
              cursor: "pointer",
            }}
          >
            {cloud.label}
          </button>
        ))}
      </div>

      {/* Render each target */}
      {filtered.map((target) => (
        <div
          key={target.id}
          style={{
            background: "#fff",
            padding: 16,
            marginBottom: 8,
            borderRadius: 8,
            border: "1px solid #e2e8f0",
            display: "flex",
            gap: 16,
          }}
        >
          <strong>{target.name}</strong>
          <span>{target.cloud === "OCI" ? "Oracle Cloud Infrastructure" : target.cloud}</span>
          <span
            style={{
              color:
                target.status === "UP"
                  ? "green"
                  : target.status === "DOWN"
                  ? "red"
                  : "orange",
            }}
          >
            {target.status}
          </span>
        </div>
      ))}


      {/* Show what is selected */}
      <p>Currently filtering: {cloudFilter}</p>
      <StatCard label="Total Targets" value="8" />
    </div>
  );
}

export default App;
