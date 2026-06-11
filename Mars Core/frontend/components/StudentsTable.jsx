import axios from "axios";
import { useState } from "react";
import { List } from "lucide-react";

export default function StudentTable({ students, groupId, setStudents }) {
  const [coinValues, setCoinValues] = useState({});
  const [hoveredCell, setHoveredCell] = useState(null);

  const handleCoinChange = (id, value) => {
    setCoinValues((prev) => ({ ...prev, [id]: Number(value) }));
  };

  const updateCoin = async (id, amount) => {
    if (!amount || amount <= 0) return;

    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
            ...s,
            coin: amount,       
            totalCoin: (s.totalCoin || 0) + amount,
          }
          : s
      )
    );

    const res = await axios.get(`http://localhost:8000/students/${groupId}`);
    setStudents(res.data);
    setCoinValues((prev) => ({ ...prev, [id]: 0 }));
  };

  const markAttendance = async (studentId, status) => {
    await axios.post("http://localhost:8000/attendance", {
      studentId,
      date: new Date().toISOString(),
      status,
    });
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, status } : s))
    );
  };

  return (
      <div style={{ overflowX: "auto" }}>
        <table className="w-full"
          style={{ borderCollapse: "collapse", fontSize: 14, }}>
          <thead>
            <tr style={{ background: "#003a57" }}>
              {["#", "Student", "Davomat", "💰 Jami", "💰 Bugungi Coin", "Coin qo'shish"].map(
                (h, i) => (
                  <th key={i}
                    style={{
                      color: "#7ecfff",
                      fontWeight: 500,
                      padding: "14px 15px",
                      textAlign: i <= 1 ? "left" : "center",
                      fontSize: 14,
                      borderRight: "0.5px solid rgba(255,255,255,0.07)",
                      whiteSpace: "nowrap",
                    }}>
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((s, index) => {
                const isHovered = hoveredCell === s.id;
                const isPresent = s.status === "present";
                const isAbsent = s.status === "absent";
                const hasStatus = isPresent || isAbsent;

                return (
                  <tr
                    key={s.id}
                    style={{
                      borderBottom: "0.5px solid #e2e8f0",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#f8fafc")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }>
                    {/* Index */}
                    <td
                      style={{
                        padding: "9px 12px",
                        color: "#94a3b8",
                        fontSize: 12,
                        textAlign: "left",
                        width: 32,
                      }}>
                      {index + 1}
                    </td>

                    {/* Name */}
                    <td style={{ padding: "9px 12px", textAlign: "left", minWidth: 170 }}>
                      <span
                        style={{
                          fontWeight: 500,
                          fontSize: 13,
                          color: "#0f172a",
                        }}>
                        {s.fullname}
                      </span>
                      <span
                        style={{
                          marginLeft: 10,
                          background: "#e6f7ee",
                          color: "#15803d",
                          fontSize: 10,
                          padding: "3px 8px",
                          borderRadius: 10,
                          border: "0.5px solid #a3ddb9",
                        }}>
                        Aktiv
                      </span>
                    </td>

                    {/* Attendance cell */}
                    <td style={{ padding: "9px 12px", textAlign: "center" }}>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          width: 70,
                          height: 34,
                          borderRadius: 8,
                          border: "0.5px solid #cbd5e1",
                          cursor: "pointer",
                          position: "relative",
                          background: isPresent
                            ? "#16a34a"
                            : isAbsent
                              ? "#dc2626"
                              : "#f8fafc",
                          transition: "all 0.15s",
                        }}
                        onMouseEnter={() => setHoveredCell(s.id)}
                        onMouseLeave={() => setHoveredCell(null)} >

                        {isHovered || !hasStatus ? (
                          <>
                            {/* Check button */}
                            <button
                              onClick={() => markAttendance(s.id, "present")}
                              title="Keldi"
                              style={{
                                width: 28,
                                height: 26,
                                borderRadius: 6,
                                border: "none",
                                cursor: "pointer",
                                background: isPresent ? "#15803d" : "#dcfce7",
                                color: isPresent ? "#fff" : "#16a34a",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 14,
                                fontWeight: 700,
                                transition: "all 0.12s",
                                flexShrink: 0,
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = "#16a34a";
                                e.currentTarget.style.color = "#fff";
                                e.currentTarget.style.transform = "scale(1.1)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = isPresent
                                  ? "#15803d"
                                  : "#dcfce7";
                                e.currentTarget.style.color = isPresent
                                  ? "#fff"
                                  : "#16a34a";
                                e.currentTarget.style.transform = "scale(1)";
                              }}
                            >
                              ✓
                            </button>

                            {/* X button */}
                            <button
                              onClick={() => markAttendance(s.id, "absent")}
                              title="Kelmadi"
                              style={{
                                width: 28,
                                height: 26,
                                borderRadius: 6,
                                border: "none",
                                cursor: "pointer",
                                background: isAbsent ? "#b91c1c" : "#fee2e2",
                                color: isAbsent ? "#fff" : "#dc2626",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 14,
                                fontWeight: 700,
                                transition: "all 0.12s",
                                flexShrink: 0,
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = "#dc2626";
                                e.currentTarget.style.color = "#fff";
                                e.currentTarget.style.transform = "scale(1.1)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = isAbsent
                                  ? "#b91c1c"
                                  : "#fee2e2";
                                e.currentTarget.style.color = isAbsent
                                  ? "#fff"
                                  : "#dc2626";
                                e.currentTarget.style.transform = "scale(1)";
                              }}
                            >
                              ✗
                            </button>
                          </>
                        ) : (
                          <span
                            style={{
                              color: "#fff",
                              fontSize: 16,
                              fontWeight: 700,
                            }}
                          >
                            {isPresent ? "✓" : "✗"}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Coin */}
                    <td
                      style={{
                        padding: "9px 12px",
                        textAlign: "center",
                        fontWeight: 500,
                        color: "#0f172a",
                      }}>
                      🪙 {s.coin}
                    </td>

                    {/* Total coin */}
                    <td
                      style={{
                        padding: "9px 12px",
                        textAlign: "center",
                        fontWeight: 500,
                        color: "#b45309",
                      }}>
                      🪙 {s.totalCoin ?? 0}
                    </td>

                    {/* Coin add */}
                    <td style={{ padding: "9px 12px", textAlign: "center" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                        }}>
                        <input
                          type="number"
                          value={coinValues[s.id] ?? ""}
                          onChange={(e) => handleCoinChange(s.id, e.target.value)}
                          placeholder="0"
                          style={{
                            width: 52,
                            border: "0.5px solid #cbd5e1",
                            borderRadius: 6,
                            padding: "5px 7px",
                            fontSize: 12,
                            textAlign: "center",
                            color: "#0077b6",
                            fontWeight: 600,
                            outline: "none",
                          }} />

                        <button
                          onClick={() => {
                            const amount = coinValues[s.id];
                            if (!amount || amount <= 0) return;
                            updateCoin(s.id, amount);
                          }}

                          style={{
                            background: "#0077b6",
                            color: "#fff",
                            border: "none",
                            borderRadius: 6,
                            padding: "5px 12px",
                            fontSize: 12,
                            cursor: "pointer",
                            fontWeight: 500,
                            whiteSpace: "nowrap",
                            transition: "background 0.15s",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#005f8e")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "#0077b6")
                          }>
                          Qo'shish
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    textAlign: "center",
                    padding: 32,
                    color: "#94a3b8",
                    fontSize: 14,
                  }}>
                  Student yo'q 😢
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
  );
}