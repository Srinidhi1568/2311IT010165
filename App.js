import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [topN, setTopN] = useState(3);

  useEffect(() => {
    const sampleData = [
      {
        ID: "d146095a-0d86-4334-9269-3900314576bc",
        Type: "Result",
        Message: "mid-sem",
        Timestamp: "2026-04-22 17:51:30",
      },
      {
        ID: "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",
        Type: "Placement",
        Message: "CSX Corporation hiring",
        Timestamp: "2026-04-22 17:51:18",
      },
      {
        ID: "81589ada-0ad3-4f77-9554-f52fb558e09d",
        Type: "Event",
        Message: "farewell",
        Timestamp: "2026-04-22 17:51:06",
      },
      {
        ID: "00055132-142b-4bbc-8678-eefec65e1ede",
        Type: "Result",
        Message: "mid-sem",
        Timestamp: "2026-04-22 17:50:54",
      },
      {
        ID: "003cb427-8fc6-47f7-bb00-be228f6b0d2c",
        Type: "Result",
        Message: "external",
        Timestamp: "2026-04-22 17:50:30",
      },
      {
        ID: "e5c4ff20-31bf-4d40-8f02-72fda59e8918",
        Type: "Result",
        Message: "project-review",
        Timestamp: "2026-04-22 17:50:18",
      },
      {
        ID: "1cfce5ee-ad37-4894-8946-d707627176a5",
        Type: "Event",
        Message: "tech-fest",
        Timestamp: "2026-04-22 17:50:06",
      },
      {
        ID: "cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8",
        Type: "Result",
        Message: "project-review",
        Timestamp: "2026-04-22 17:49:54",
      },
      {
        ID: "8a7412bd-6065-4d09-8501-a37f11cc848b",
        Type: "Placement",
        Message: "Advanced Micro Devices Inc. hiring",
        Timestamp: "2026-04-22 17:49:42",
      },
      {
        ID: "10",
        Type: "Placement",
        Message: "Google Hiring",
        Timestamp: "2026-04-22 18:05:30",
      },
      {
        ID: "11",
        Type: "Placement",
        Message: "Amazon Hiring",
        Timestamp: "2026-04-22 18:03:10",
      },
    ];

    setNotifications(sampleData);
  }, []);

  const getWeight = (type) => {
    switch (type) {
      case "Placement":
        return 3;
      case "Result":
        return 2;
      case "Event":
        return 1;
      default:
        return 0;
    }
  };

  const priorityNotifications = [...notifications]
    .sort((a, b) => {
      const weightDiff = getWeight(b.Type) - getWeight(a.Type);

      if (weightDiff !== 0) {
        return weightDiff;
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, topN);

  return (
    <div className="container">
      <h1>📩 Priority Inbox</h1>

      <label>
        <b>Select Top Notifications :</b>
      </label>

      <select
        value={topN}
        onChange={(e) => setTopN(Number(e.target.value))}
      >
        <option value={3}>Top 3</option>
        <option value={5}>Top 5</option>
        <option value={10}>Top 10</option>
      </select>

      <hr />

      {priorityNotifications.map((item) => (
        <div className="card" key={item.ID}>
          <h3>{item.Type}</h3>

          <p>
            <b>Message:</b> {item.Message}
          </p>

          <p>
            <b>Time:</b> {item.Timestamp}
          </p>

          <p>
            <b>Priority:</b> {getWeight(item.Type)}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;