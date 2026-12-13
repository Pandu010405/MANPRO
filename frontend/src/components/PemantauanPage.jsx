import { useState } from "react";

const formatShortDate = (isoDate) => {
  if (!isoDate) return "";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const day = parseInt(parts[2], 10);
  const monthIdx = parseInt(parts[1], 10) - 1;
  return `${day} ${months[monthIdx] || parts[1]} ${parts[0]}`;
};

export default function PemantauanPage({
  measurements,
  onAddMeasurement,
  onDeleteMeasurement,
}) {
  const [chartFilter, setChartFilter] = useState("Sebelum Olahraga");
  const [searchQuery, setSearchQuery] = useState("");
  const [newDate, setNewDate] = useState("2025-02-10");
  const [newWeight, setNewWeight] = useState("68.5");
  const [newHeight, setNewHeight] = useState("175");
  const [sessionTime, setSessionTime] = useState("Sebelum");
  const [notes, setNotes] = useState("Latihan Upper Body intensitas sedang");

  // Sort chronologically for KPIs and chart
  const chronological = [...measurements].sort((a, b) =>
    a.date.localeCompare(b.date)
  );
  const initialEntry = chronological[0];
  const latestEntry = chronological[chronological.length - 1];

  const initialWeight = initialEntry ? Number(initialEntry.weight) : 72.0;
  const latestWeight = latestEntry ? Number(latestEntry.weight) : 68.5;
  const weightDiff = Number((latestWeight - initialWeight).toFixed(1));
  const diffPercent =
    initialWeight > 0
      ? ((weightDiff / initialWeight) * 100).toFixed(1).replace(".", ",")
      : "0,0";

  // Chart data (up to 5 recent entries matching filter or all)
  const filteredForChart = chronological.filter((m) =>
    chartFilter === "Sebelum Olahraga"
      ? !m.session || m.session.includes("Sebelum") || m.session.includes("Pertama")
      : m.session && m.session.includes("Sesudah")
  );
  const chartPoints =
    filteredForChart.length >= 2
      ? filteredForChart.slice(-5)
      : chronological.slice(-5);

  const idealTarget = 67.0;
  const targetDiff = Number((idealTarget - latestWeight).toFixed(1));

  // SVG Chart geometry
  const svgW = 540;
  const svgH = 190;
  const padL = 44;
  const padR = 28;
  const padT = 26;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const weights = chartPoints.map((p) => Number(p.weight));
  const minVal = Math.min(idealTarget - 0.5, ...weights) - 0.5;
  const maxVal = Math.max(...weights) + 1.0;
  const valRange = Math.max(1, maxVal - minVal);

  const getX = (idx) => {
    if (chartPoints.length <= 1) return padL + plotW / 2;
    return padL + (idx / (chartPoints.length - 1)) * plotW;
  };
  const getY = (val) => padT + ((maxVal - val) / valRange) * plotH;

  const linePath = chartPoints
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(Number(pt.weight)).toFixed(1)}`)
    .join(" ");

  const areaPath =
    chartPoints.length > 0
      ? `${linePath} L ${getX(chartPoints.length - 1).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${getX(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : "";

  const targetY = getY(idealTarget);

  const handleSaveEntry = (e) => {
    e.preventDefault();
    const w = Number(newWeight);
    const h = Number(newHeight);
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
      alert("Masukkan berat dan tinggi badan yang valid.");
      return;
    }

    const hM = h / 100;
    const bmiVal = Number((w / (hM * hM)).toFixed(1));
    let category;
    if (bmiVal < 18.5) category = "Kurang";
    else if (bmiVal < 25) category = "Normal / Ideal";
    else if (bmiVal < 30) category = "Kelebihan Berat";
    else category = "Obesitas";

    onAddMeasurement({
      id: Date.now(),
      date: newDate,
      time: "08:15 WIB",
      weight: w.toFixed(1),
      height: h,
      bmi: bmiVal.toFixed(1),
      category,
      session: sessionTime === "Sebelum" ? "Sebelum Olahraga" : "Sesudah Olahraga",
      notes,
    });
  };

  const handleDownloadCsv = () => {
    const header = "Tanggal,Waktu,Berat (kg),Tinggi (cm),IMT,Kategori,Sesi\n";
    const rows = measurements
      .map(
        (m) =>
          `${m.date},${m.time || "-"},${m.weight},${m.height},${m.bmi},${m.category},${m.session || "-"}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rekap-pemantauan-imt.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleMeasurements = measurements.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      m.date.toLowerCase().includes(q) ||
      formatShortDate(m.date).toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      (m.session || "").toLowerCase().includes(q)
    );
  });

  const getCategoryBadgeClass = (cat) => {
    const lower = cat.toLowerCase();
    if (lower.includes("kurang")) return "table-badge--blue";
    if (lower.includes("normal") || lower.includes("ideal")) return "table-badge--green";
    if (lower.includes("lebih")) return "table-badge--orange";
    return "table-badge--red";
  };

  return (
    <div className="main-container">
      {/* HEADER */}
      <section className="page-top-header-row">
        <div>
          <div className="standard-badge">
            <span className="standard-dot" />
            <span>BIOMETRICS &amp; PROGRESS PORTAL</span>
          </div>
          <h1 className="hero-title">Pemantauan Berat Badan &amp; Progres IMT</h1>
          <p className="hero-subtitle">
            Pantau fluktuasi berat badan, evaluasi selisih progres latihan, dan
            catat hasil timbangan berkala Anda.
          </p>
        </div>

        <div className="header-action-pills">
          <div className="period-pill">
            <span>Periode: 5 Pekan Terakhir</span>
          </div>
          <button
            type="button"
            className="btn-dark-export"
            onClick={handleDownloadCsv}
          >
            <span>Unduh Rekap</span>
          </button>
        </div>
      </section>

      {/* 3 KPI CARDS */}
      <section className="kpi-three-grid">
        <div className="kpi-card">
          <div className="kpi-card-top">
            <span className="kpi-label">BERAT AWAL</span>
            <span className="kpi-icon-box">⚑</span>
          </div>
          <div className="kpi-value">
            {initialWeight.toFixed(1)} <small>kg</small>
          </div>
          <div className="kpi-footnote">
            {initialEntry ? formatShortDate(initialEntry.date) : "13 Jan 2025"} •
            Mulai Bergabung
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-top">
            <span className="kpi-label">BERAT TERKINI</span>
            <span className="kpi-icon-box">⌛</span>
          </div>
          <div className="kpi-value">
            {latestWeight.toFixed(1)} <small>kg</small>
          </div>
          <div className="kpi-footnote">
            {latestEntry ? formatShortDate(latestEntry.date) : "10 Feb 2025"} •
            Timbangan Terakhir
          </div>
        </div>

        <div className="kpi-card kpi-card--yellow">
          <div className="kpi-card-top">
            <span className="kpi-label">SELISIH TOTAL</span>
            <span className="kpi-percent-pill">↘ {diffPercent}%</span>
          </div>
          <div className="kpi-value">
            {weightDiff > 0 ? `+${weightDiff.toFixed(1)}` : weightDiff.toFixed(1)}{" "}
            <small>kg</small>
          </div>
          <div className="kpi-footnote kpi-footnote--dark">
            ✓ {weightDiff <= 0 ? "Penurunan Terkontrol (Progres Sehat)" : "Kenaikan Massa Tubuh"}
          </div>
        </div>
      </section>

      {/* CHART + NEW ENTRY FORM */}
      <section className="pemantauan-middle-grid">
        {/* LEFT: CHART CARD */}
        <div className="biometric-card chart-panel-card">
          <div className="chart-panel-header">
            <div>
              <h2 className="panel-card-title">
                Grafik Fluktuasi Berat Badan Mingguan
              </h2>
              <p className="panel-card-subtitle">
                Pantau tren pengurangan massa tubuh dan fluktuasi cairan latihan
              </p>
            </div>

            <div className="chart-toggle-group">
              <button
                type="button"
                className={`chart-toggle-btn ${
                  chartFilter === "Sebelum Olahraga" ? "active" : ""
                }`}
                onClick={() => setChartFilter("Sebelum Olahraga")}
              >
                • Sebelum Olahraga
              </button>
              <button
                type="button"
                className={`chart-toggle-btn ${
                  chartFilter === "Sesudah Olahraga" ? "active" : ""
                }`}
                onClick={() => setChartFilter("Sesudah Olahraga")}
              >
                • Sesudah Olahraga
              </button>
            </div>
          </div>

          <div className="chart-canvas-box">
            <div className="chart-legend-bar">
              <div className="chart-legend-items">
                <span>
                  <i className="legend-dot-dark" /> Data Timbangan (kg)
                </span>
                <span>
                  <i className="legend-line-yellow" /> Target Berat Ideal (67.0 kg)
                </span>
              </div>
              <span className="target-diff-pill">
                Target Selisih: {targetDiff} kg lagi
              </span>
            </div>

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="fluctuation-svg"
              role="img"
              aria-label="Grafik Fluktuasi Berat Badan"
            >
              <defs>
                <linearGradient id="areaGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFD000" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FFD000" stopOpacity="0.03" />
                </linearGradient>
              </defs>

              {/* Dashed target line */}
              <line
                x1={padL}
                y1={targetY}
                x2={svgW - padR}
                y2={targetY}
                stroke="#F5B800"
                strokeWidth="1.4"
                strokeDasharray="5 4"
              />
              <text
                x={padL - 6}
                y={targetY + 4}
                textAnchor="end"
                fontSize="9.5"
                fill="#B45309"
                fontWeight="700"
              >
                67 kg
              </text>

              {areaPath && <path d={areaPath} fill="url(#areaGold)" />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="#EAB308"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {chartPoints.map((pt, idx) => {
                const x = getX(idx);
                const y = getY(Number(pt.weight));
                const isLast = idx === chartPoints.length - 1;
                return (
                  <g key={pt.id}>
                    <rect
                      x={x - 20}
                      y={y - 24}
                      width="40"
                      height="16"
                      rx="4"
                      fill={isLast ? "#FFD000" : "#141414"}
                    />
                    <text
                      x={x}
                      y={y - 13}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill={isLast ? "#111111" : "#FFFFFF"}
                    >
                      {pt.weight} kg
                    </text>
                    <circle
                      cx={x}
                      cy={y}
                      r="4.5"
                      fill="#FFFFFF"
                      stroke="#EAB308"
                      strokeWidth="2.5"
                    />
                    <text
                      x={x}
                      y={svgH - 8}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight={isLast ? "700" : "500"}
                      fill={isLast ? "#111111" : "#6E6D68"}
                    >
                      Mgg {idx + 1} ({formatShortDate(pt.date).slice(0, 6)})
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="fluid-analysis-bar">
            <span>
              <strong>Analisis Cairan:</strong> Rata-rata selisih sebelum vs
              sesudah latihan: <strong>-0.4 kg</strong> (dehidrasi cairan &amp;
              keringat). Pastikan rehidrasi 500ml pasca workout.
            </span>
            <span className="fluid-status-ok">Status: Optimal</span>
          </div>
        </div>

        {/* RIGHT: CATAT DATA BARU */}
        <div className="biometric-card">
          <div className="biometric-card-header">
            <div className="biometric-title-group">
              <span className="step-number step-number--yellow">+</span>
              <h2>Catat Data Baru</h2>
            </div>
            <span className="checkin-tag">Check-in</span>
          </div>

          <div className="card-divider" />

          <form className="biometric-form" onSubmit={handleSaveEntry}>
            <div className="field-group">
              <div className="field-label-row">
                <label htmlFor="pemantauan-date">Tanggal Pengukuran</label>
              </div>
              <div className="input-box">
                <input
                  id="pemantauan-date"
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <div className="field-label-row">
                <label htmlFor="pemantauan-weight">Berat Badan (kg)</label>
              </div>
              <div className="input-box">
                <input
                  id="pemantauan-weight"
                  type="number"
                  step="0.1"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  required
                />
                <span className="input-unit">kg</span>
              </div>
            </div>

            <div className="field-group">
              <div className="field-label-row">
                <label htmlFor="pemantauan-height">Tinggi Badan (cm)</label>
              </div>
              <div className="input-box">
                <input
                  id="pemantauan-height"
                  type="number"
                  step="0.1"
                  value={newHeight}
                  onChange={(e) => setNewHeight(e.target.value)}
                  required
                />
                <span className="input-unit">cm</span>
              </div>
            </div>

            <div className="field-group">
              <div className="field-label-row">
                <label>Waktu Timbang</label>
              </div>
              <div className="gender-segmented">
                <button
                  type="button"
                  className={`gender-option ${
                    sessionTime === "Sebelum" ? "active" : ""
                  }`}
                  onClick={() => setSessionTime("Sebelum")}
                >
                  <span>• Sebelum</span>
                </button>
                <button
                  type="button"
                  className={`gender-option ${
                    sessionTime === "Setelah" ? "active" : ""
                  }`}
                  onClick={() => setSessionTime("Setelah")}
                >
                  <span>• Setelah</span>
                </button>
              </div>
            </div>

            <div className="field-group">
              <div className="field-label-row">
                <label htmlFor="pemantauan-notes">
                  Catatan Tambahan (opsional)
                </label>
              </div>
              <textarea
                id="pemantauan-notes"
                className="notes-textarea"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-calculate">
              <span>✓ Simpan</span>
            </button>
          </form>
        </div>
      </section>

      {/* RIWAYAT TABLE */}
      <section className="biometric-card table-card-section">
        <div className="table-top-bar">
          <div>
            <h2 className="panel-card-title">
              Riwayat Pengukuran &amp; Catatan Timbangan
            </h2>
            <p className="panel-card-subtitle">
              Catatan terverifikasi dari gym scale sensor dan log manual anggota
            </p>
          </div>

          <div className="table-search-wrap">
            <input
              type="text"
              placeholder="Cari tanggal atau kategori..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="table-search-input"
            />
          </div>
        </div>

        <div className="history-table-wrap">
          <table className="xteam-data-table">
            <thead>
              <tr>
                <th>TANGGAL</th>
                <th>BERAT</th>
                <th>TINGGI</th>
                <th>IMT</th>
                <th>KATEGORI</th>
                <th>SESI / WAKTU</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {visibleMeasurements.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="table-date-main">
                      {formatShortDate(item.date)}
                    </div>
                    <div className="table-date-sub">
                      {item.time || "08:00 WIB"}
                    </div>
                  </td>
                  <td>
                    <strong>{item.weight} kg</strong>
                  </td>
                  <td>{item.height} cm</td>
                  <td>
                    <strong>{item.bmi}</strong>
                  </td>
                  <td>
                    <span
                      className={`table-cat-badge ${getCategoryBadgeClass(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td>{item.session || "Sebelum Olahraga"}</td>
                  <td>
                    <button
                      type="button"
                      className="table-action-btn"
                      title="Hapus catatan"
                      onClick={() => onDeleteMeasurement(item.id)}
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-pagination-bar">
          <span>
            Menampilkan {visibleMeasurements.length} dari {measurements.length}{" "}
            catatan pengukuran
          </span>
          <div className="pagination-buttons">
            <button type="button" className="page-btn" disabled>
              Sebelumnya
            </button>
            <button type="button" className="page-btn active">
              1
            </button>
            <button type="button" className="page-btn" disabled>
              Berikutnya
            </button>
          </div>
        </div>
      </section>

      {/* DARK GUIDANCE BANNER */}
      <section className="dark-guidance-banner">
        <div className="guidance-check-circle">✓</div>
        <div>
          <h3>Panduan Kebugaran Presisi X Team</h3>
          <p>
            <strong>Catatan Penting:</strong> Hasil ini bukan diagnosis medis.
            Konsultasikan grafik tren komposisi tubuh dengan Personal Trainer
            atau dokter spesialis kedokteran olahraga X Team Gym untuk program
            hipertrofi atau fat loss yang dipersonalisasi.
          </p>
        </div>
      </section>
    </div>
  );
}
