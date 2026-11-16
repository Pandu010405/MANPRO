import { useState } from "react";
import avatarImg from "./assets/avatar.png";
import "./App.css";

function XTeamLogo({ titleText = "X TEAM BMI CHECK" }) {
  return (
    <div className="xteam-brand">
      <div className="xteam-logo-lockup">
        <svg
          className="xteam-x-icon"
           width="30"
          height="30"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="3,3 11,3 33,33 25,33" fill="#FFD000" />
          <polygon points="25,3 33,3 11,33 3,33" fill="#FFD000" />
          <circle
            cx="18"
            cy="18"
            r="4.2"
            fill="#121212"
            stroke="#FFD000"
            strokeWidth="1.2"
          />
        </svg>

        <div className="xteam-badge-stack">
          <div className="xteam-badge-top">
            <span className="xteam-word">X TEAM</span>
            <span className="xteam-dot">•</span>
            <span className="xteam-partner">GYM PARTNER</span>
          </div>
          <div className="xteam-bmi-pill">BMI CHECK</div>
        </div>
      </div>

      {titleText && <span className="xteam-main-title">{titleText}</span>}
    </div>
  );
}

function BmiGauge({ bmiValue }) {
  const cx = 140;
  const cy = 22;
  const r = 96;
  const strokeWidth = 22;

  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  const describeArc = (x, y, radius, startAngle, endAngle) => {
    const start = polarToCartesian(x, y, radius, startAngle);
    const end = polarToCartesian(x, y, radius, endAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M",
      start.x.toFixed(2),
      start.y.toFixed(2),
      "A",
      radius,
      radius,
      0,
      largeArcFlag,
      1,
      end.x.toFixed(2),
      end.y.toFixed(2),
    ].join(" ");
  };

  // Map BMI value to angle (in degrees: 0° = right/low BMI, 180° = left/high BMI)
  // Segments:
  // Blue (Kurang < 18.5): 0° .. 43°
  // Green (Normal 18.5 - 24.9): 45° .. 103°
  // Orange (Berlebih 25.0 - 29.9): 105° .. 148°
  // Red (Obesitas >= 30.0): 150° .. 180°
  const numericBmi = Number(bmiValue) || 22.9;
  let needleAngle = 84.5;

  if (numericBmi < 18.5) {
    const clamped = Math.max(12, Math.min(18.4, numericBmi));
    needleAngle = 6 + ((clamped - 12) / (18.4 - 12)) * 35;
  } else if (numericBmi < 25) {
    needleAngle = 47 + ((numericBmi - 18.5) / (24.9 - 18.5)) * 54;
  } else if (numericBmi < 30) {
    needleAngle = 107 + ((numericBmi - 25.0) / (29.9 - 25.0)) * 39;
  } else {
    const clamped = Math.min(40, numericBmi);
    needleAngle = 152 + ((clamped - 30.0) / 10.0) * 24;
  }

  const outerRadius = r + strokeWidth / 2;
  const innerNeedleRadius = r - 44;
  const pivotPoint = polarToCartesian(cx, cy, outerRadius - 2, needleAngle);
  const tipPoint = polarToCartesian(cx, cy, innerNeedleRadius, needleAngle);

  return (
    <div className="gauge-wrapper">
      <svg
        width="280"
        height="148"
        viewBox="0 0 280 148"
        className="bmi-gauge-svg"
      >
        <defs>
          <filter id="needleGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Top dark end-caps */}
        <path
          d={describeArc(cx, cy, r, 180, 189)}
          fill="none"
          stroke="#252525"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />
        <path
          d={describeArc(cx, cy, r, -9, 0)}
          fill="none"
          stroke="#252525"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 1. Red segment (Left - Obesitas) */}
        <path
          d={describeArc(cx, cy, r, 150, 180)}
          fill="none"
          stroke="#EF4444"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 2. Orange segment (Bottom-left - Berlebih) */}
        <path
          d={describeArc(cx, cy, r, 104.5, 148)}
          fill="none"
          stroke="#F59E0B"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 3. Green segment (Bottom-right - Normal) */}
        <path
          d={describeArc(cx, cy, r, 45, 102.5)}
          fill="none"
          stroke="#10B981"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 4. Blue segment (Right - Kurang) */}
        <path
          d={describeArc(cx, cy, r, 0, 43)}
          fill="none"
          stroke="#3B82F6"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* Outer indicator circle on arc edge */}
        <circle
          cx={pivotPoint.x}
          cy={pivotPoint.y}
          r="8.5"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.5"
        />

        {/* Glowing yellow needle pointing inward */}
        <line
          x1={pivotPoint.x}
          y1={pivotPoint.y}
          x2={tipPoint.x}
          y2={tipPoint.y}
          stroke="#FFD000"
          strokeWidth="3.8"
          strokeLinecap="round"
          filter="url(#needleGlow)"
        />
      </svg>
    </div>
  );
}

function App() {
  const [activeMenu, setActiveMenu] = useState("Kalkulator IMT");

  // Default biometric parameters matching Home.png
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("70");
  const [age, setAge] = useState("28");
  const [gender, setGender] = useState("Pria");

  const [bmiResult, setBmiResult] = useState({
    value: 22.9,
    formatted: "22,9",
    category: "Normal",
  });

  const [savedMeasurements, setSavedMeasurements] = useState([
    {
      id: 1,
      date: "2025-05-14",
      height: 175,
      weight: 70,
      age: 28,
      gender: "Pria",
      bmi: "22,9",
      category: "Normal",
    },
  ]);

  const [saveNotice, setSaveNotice] = useState(false);

  const navItems = [
    "Beranda",
    "Kalkulator IMT",
    "Pemantauan",
    "Panduan Aktivitas",
    "Edukasi",
  ];

  const getCategoryMeta = (category) => {
    switch (category) {
      case "Kurang":
        return {
          badgeClass: "status-pill--blue",
          dotColor: "#3B82F6",
          description:
            "Indeks massa tubuh Anda berada di bawah rentang ideal. Tingkatkan asupan nutrisi padat kalori dan latihan beban terukur.",
        };
      case "Normal":
        return {
          badgeClass: "status-pill--green",
          dotColor: "#10B981",
          description:
            "Indeks massa tubuh Anda berada dalam rentang ideal dan sehat untuk atlet maupun aktivitas fisik harian.",
        };
      case "Berlebih":
        return {
          badgeClass: "status-pill--orange",
          dotColor: "#F59E0B",
          description:
            "Indeks massa tubuh Anda berada sedikit di atas rentang ideal. Kombinasikan latihan kardio dan defisit kalori terarah.",
        };
      case "Obesitas":
        return {
          badgeClass: "status-pill--red",
          dotColor: "#EF4444",
          description:
            "Indeks massa tubuh Anda berada pada kategori obesitas. Disarankan berkonsultasi dengan pelatih dan tenaga medis profesional.",
        };
      default:
        return {
          badgeClass: "status-pill--green",
          dotColor: "#10B981",
          description:
            "Indeks massa tubuh Anda berada dalam rentang ideal dan sehat untuk atlet maupun aktivitas fisik harian.",
        };
    }
  };

  const handleCalculateBMI = (e) => {
    if (e) e.preventDefault();

    const w = Number(weight);
    const h = Number(height) / 100;
    const a = Number(age);

    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
      alert("Masukkan tinggi dan berat badan yang valid.");
      return;
    }

    if (!Number.isFinite(a) || a < 1) {
      alert("Masukkan usia yang valid.");
      return;
    }

    const raw = w / (h * h);
    const rounded = Number(raw.toFixed(1));
    const formatted = rounded.toFixed(1).replace(".", ",");

    let category = "Normal";
    if (rounded < 18.5) {
      category = "Kurang";
    } else if (rounded < 25) {
      category = "Normal";
    } else if (rounded < 30) {
      category = "Berlebih";
    } else {
      category = "Obesitas";
    }

    setBmiResult({
      value: rounded,
      formatted,
      category,
    });
  };

  const handleSaveToHistory = () => {
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-CA"),
      height: Number(height) || 175,
      weight: Number(weight) || 70,
      age: Number(age) || 28,
      gender,
      bmi: bmiResult.formatted,
      category: bmiResult.category,
    };

    setSavedMeasurements((prev) => [entry, ...prev]);
    setSaveNotice(true);
    setTimeout(() => setSaveNotice(false), 2500);
  };

  const currentMeta = getCategoryMeta(bmiResult.category);
  const latestMeasurement = savedMeasurements[0];

  return (
    <div className="page-shell">
      {/* ================= TOP HEADER ================= */}
      <header className="site-header">
        <div className="header-inner">
          <XTeamLogo titleText="X TEAM BMI CHECK" />

          <nav className="main-nav" aria-label="Menu Utama">
            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                className={`nav-link ${activeMenu === item ? "active" : ""}`}
                onClick={() => setActiveMenu(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <button type="button" className="user-profile-pill">
            <img
              src={avatarImg}
              alt="David W."
              className="user-avatar-img"
            />
            <span className="user-name">David W.</span>
            <svg
              className="chevron-icon"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="main-container">
        {activeMenu === "Kalkulator IMT" && (
          <>
            {/* HERO TITLE */}
            <section className="hero-header">
              <div className="standard-badge">
                <span className="standard-dot" />
                <span>STANDAR KEMENKES RI &amp; WHO</span>
              </div>

              <h1 className="hero-title">
                Kalkulator Indeks Massa Tubuh (IMT)
              </h1>

              <p className="hero-subtitle">
                Hitung indeks massa tubuh Anda secara akurat untuk memantau
                status berat badan, target komposisi
                <br />
                tubuh atletik, dan kebugaran optimal.
              </p>
            </section>

            {/* TWO-COLUMN CALCULATOR GRID */}
            <section className="calculator-grid">
              {/* LEFT CARD: PARAMETER BIOMETRIK */}
              <div className="biometric-card">
                <div className="biometric-card-header">
                  <div className="biometric-title-group">
                    <span className="step-number">1</span>
                    <h2>Parameter Biometrik</h2>
                  </div>
                  <span className="input-mode-label">INPUT MANDIRI</span>
                </div>

                <div className="card-divider" />

                <form className="biometric-form" onSubmit={handleCalculateBMI}>
                  {/* Tinggi Badan */}
                  <div className="field-group">
                    <div className="field-label-row">
                      <label htmlFor="input-height">Tinggi Badan</label>
                      <span className="field-hint">Satuan Sentimeter</span>
                    </div>
                    <div className="input-box">
                      <input
                        id="input-height"
                        type="number"
                        step="0.1"
                        min="50"
                        max="260"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        required
                      />
                      <span className="input-unit">cm</span>
                    </div>
                  </div>

                  {/* Berat Badan */}
                  <div className="field-group">
                    <div className="field-label-row">
                      <label htmlFor="input-weight">Berat Badan</label>
                      <span className="field-hint">Satuan Kilogram</span>
                    </div>
                    <div className="input-box">
                      <input
                        id="input-weight"
                        type="number"
                        step="0.1"
                        min="10"
                        max="350"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        required
                      />
                      <span className="input-unit">kg</span>
                    </div>
                  </div>

                  {/* Usia */}
                  <div className="field-group">
                    <div className="field-label-row">
                      <label htmlFor="input-age">Usia</label>
                      <span className="field-hint">15 - 80 tahun</span>
                    </div>
                    <div className="input-box">
                      <input
                        id="input-age"
                        type="number"
                        min="15"
                        max="80"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                      />
                      <span className="input-unit">Tahun</span>
                    </div>
                  </div>

                  {/* Jenis Kelamin */}
                  <div className="field-group">
                    <div className="field-label-row">
                      <label>Jenis Kelamin</label>
                    </div>
                    <div
                      className="gender-segmented"
                      role="radiogroup"
                      aria-label="Jenis Kelamin"
                    >
                      <button
                        type="button"
                        className={`gender-option ${
                          gender === "Pria" ? "active" : ""
                        }`}
                        onClick={() => setGender("Pria")}
                      >
                        <span className="gender-symbol male-symbol">♂</span>
                        <span>Pria</span>
                      </button>

                      <button
                        type="button"
                        className={`gender-option ${
                          gender === "Wanita" ? "active" : ""
                        }`}
                        onClick={() => setGender("Wanita")}
                      >
                        <span className="gender-symbol female-symbol">♀</span>
                        <span>Wanita</span>
                      </button>
                    </div>
                  </div>

                  <div className="submit-button-wrap">
                    <button type="submit" className="btn-calculate">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="2.5"
                          y="2.5"
                          width="15"
                          height="15"
                          rx="3"
                          stroke="#111111"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M6 7.5H9M7.5 6V9M11.5 7.5H14M6 13H9M11.5 12H14M11.5 14H14"
                          stroke="#111111"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span>Hitung IMT</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* RIGHT CARD: HASIL PENGUKURAN */}
              <div className="result-card">
                <div className="result-card-header">
                  <div className="result-header-left">
                    <span className="result-live-dot" />
                    <span>HASIL PENGUKURAN</span>
                  </div>
                  <span className="result-standard-pill">
                    WHO &amp; Kemenkes RI
                  </span>
                </div>

                <div className="result-divider" />

                <BmiGauge bmiValue={bmiResult.value} />

                <div className="bmi-score-display">
                  <span className="bmi-big-number">{bmiResult.formatted}</span>
                  <span className="bmi-unit">kg/m²</span>
                </div>

                <div className="bmi-status-row">
                  <div className={`status-pill ${currentMeta.badgeClass}`}>
                    <span
                      className="status-pill-dot"
                      style={{ backgroundColor: currentMeta.dotColor }}
                    />
                    <span>{bmiResult.category}</span>
                  </div>
                </div>

                <p className="bmi-description">{currentMeta.description}</p>

                {/* BMI CATEGORY TABLE */}
                <div className="bmi-range-table">
                  <div
                    className={`bmi-range-row ${
                      bmiResult.category === "Kurang" ? "active-blue" : ""
                    }`}
                  >
                    <div className="range-label">
                      <span className="range-dot dot-blue" />
                      <span>Kurang</span>
                    </div>
                    <span className="range-value">&lt; 18,5</span>
                  </div>

                  <div
                    className={`bmi-range-row ${
                      bmiResult.category === "Normal" ? "active-green" : ""
                    }`}
                  >
                    <div className="range-label">
                      <span className="range-dot dot-green" />
                      <span>Normal</span>
                    </div>
                    <span className="range-value">18,5 – 24,9</span>
                  </div>

                  <div
                    className={`bmi-range-row ${
                      bmiResult.category === "Berlebih" ? "active-orange" : ""
                    }`}
                  >
                    <div className="range-label">
                      <span className="range-dot dot-orange" />
                      <span>Berlebih</span>
                    </div>
                    <span className="range-value">25,0 – 29,9</span>
                  </div>

                  <div
                    className={`bmi-range-row ${
                      bmiResult.category === "Obesitas" ? "active-red" : ""
                    }`}
                  >
                    <div className="range-label">
                      <span className="range-dot dot-red" />
                      <span>Obesitas</span>
                    </div>
                    <span className="range-value">&ge; 30,0</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-save-history"
                  onClick={handleSaveToHistory}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 3.5C5 2.67157 5.67157 2 6.5 2H13.5C14.3284 2 15 2.67157 15 3.5V17.5L10 14.5L5 17.5V3.5Z"
                      stroke="#FFD000"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 6.5V10.5M8 8.5H12"
                      stroke="#FFD000"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>
                    {saveNotice ? "Tersimpan ke riwayat!" : "Simpan ke riwayat"}
                  </span>
                </button>

                <p className="medical-footnote">
                  * Hasil ini bukan diagnosis medis.
                </p>
              </div>
            </section>
          </>
        )}

        {/* ================= BERANDA ================= */}
        {activeMenu === "Beranda" && (
          <section className="subpage-section">
            <div className="hero-header">
              <div className="standard-badge">
                <span className="standard-dot" />
                <span>X TEAM PERFORMANCE DASHBOARD</span>
              </div>
              <h1 className="hero-title">Ringkasan Performa &amp; Biometrik</h1>
              <p className="hero-subtitle">
                Pantau perkembangan komposisi tubuh, indeks massa tubuh terakhir,
                dan akses cepat menuju program latihan X Team Gym.
              </p>
            </div>

            <div className="beranda-stats-grid">
              <div className="biometric-card stat-box">
                <span className="input-mode-label">BERAT BADAN TERAKHIR</span>
                <div className="stat-big-val">
                  {latestMeasurement ? latestMeasurement.weight : 70}{" "}
                  <small>kg</small>
                </div>
                <p className="stat-sub">Target komposisi atletik</p>
              </div>

              <div className="biometric-card stat-box">
                <span className="input-mode-label">INDEKS MASSA TUBUH</span>
                <div className="stat-big-val">
                  {latestMeasurement ? latestMeasurement.bmi : "22,9"}{" "}
                  <small>kg/m²</small>
                </div>
                <p className="stat-sub">
                  Kategori:{" "}
                  <strong>
                    {latestMeasurement ? latestMeasurement.category : "Normal"}
                  </strong>
                </p>
              </div>

              <div className="biometric-card stat-box">
                <span className="input-mode-label">TINGGI BADAN</span>
                <div className="stat-big-val">
                  {latestMeasurement ? latestMeasurement.height : 175}{" "}
                  <small>cm</small>
                </div>
                <p className="stat-sub">Parameter biometrik aktif</p>
              </div>
            </div>

            <div className="subpage-cta-row">
              <button
                type="button"
                className="btn-calculate"
                style={{ maxWidth: "280px" }}
                onClick={() => setActiveMenu("Kalkulator IMT")}
              >
                <span>Buka Kalkulator IMT →</span>
              </button>
            </div>
          </section>
        )}

        {/* ================= PEMANTAUAN ================= */}
        {activeMenu === "Pemantauan" && (
          <section className="subpage-section">
            <div className="hero-header">
              <div className="standard-badge">
                <span className="standard-dot" />
                <span>RIWAYAT &amp; PEMANTAUAN</span>
              </div>
              <h1 className="hero-title">Pemantauan Riwayat IMT</h1>
              <p className="hero-subtitle">
                Catatan hasil pengukuran biometrik yang telah Anda simpan.
              </p>
            </div>

            <div className="biometric-card">
              <div className="biometric-card-header">
                <div className="biometric-title-group">
                  <span className="step-number">▤</span>
                  <h2>Log Pengukuran Member</h2>
                </div>
                <span className="input-mode-label">
                  {savedMeasurements.length} CATATAN
                </span>
              </div>
              <div className="card-divider" />

              <div className="history-table">
                <div className="history-row history-header">
                  <span>Tanggal</span>
                  <span>Tinggi</span>
                  <span>Berat</span>
                  <span>Usia / Gender</span>
                  <span>IMT</span>
                  <span>Status</span>
                </div>
                {savedMeasurements.map((item) => (
                  <div className="history-row" key={item.id}>
                    <span>{item.date}</span>
                    <span>{item.height} cm</span>
                    <span>{item.weight} kg</span>
                    <span>
                      {item.age} thn · {item.gender}
                    </span>
                    <strong>{item.bmi} kg/m²</strong>
                    <span className="history-badge">{item.category}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= PANDUAN AKTIVITAS ================= */}
        {activeMenu === "Panduan Aktivitas" && (
          <section className="subpage-section">
            <div className="hero-header">
              <div className="standard-badge">
                <span className="standard-dot" />
                <span>PROGRAM LATIHAN X TEAM</span>
              </div>
              <h1 className="hero-title">Panduan Aktivitas Fisik</h1>
              <p className="hero-subtitle">
                Rekomendasi porsi latihan kekuatan dan kardio berdasarkan
                kategori Indeks Massa Tubuh Anda.
              </p>
            </div>

            <div className="beranda-stats-grid">
              <div className="biometric-card">
                <h3>Strength &amp; Hypertrophy</h3>
                <p className="stat-sub" style={{ marginTop: "10px" }}>
                  Latihan beban progresif 3–4x seminggu untuk menjaga massa otot
                  bebas lemak dan meningkatkan metabolisme basal.
                </p>
              </div>
              <div className="biometric-card">
                <h3>Conditioning &amp; Cardio</h3>
                <p className="stat-sub" style={{ marginTop: "10px" }}>
                  Kombinasi Zone 2 Endurance dan HIIT 150 menit per minggu untuk
                  kesehatan kardiovaskular dan pembakaran lemak optimal.
                </p>
              </div>
              <div className="biometric-card">
                <h3>Mobility &amp; Recovery</h3>
                <p className="stat-sub" style={{ marginTop: "10px" }}>
                  Peregangan dinamis, pemulihan aktif, dan tidur berkualitas 7–8
                  jam per malam untuk performa atletik berkelanjutan.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ================= EDUKASI ================= */}
        {activeMenu === "Edukasi" && (
          <section className="subpage-section">
            <div className="hero-header">
              <div className="standard-badge">
                <span className="standard-dot" />
                <span>PUSAT EDUKASI KESEHATAN</span>
              </div>
              <h1 className="hero-title">Edukasi Komposisi Tubuh &amp; Nutrisi</h1>
              <p className="hero-subtitle">
                Pelajari standar pengukuran WHO &amp; Kemenkes RI serta panduan
                nutrisi olahraga untuk member X Team Gym.
              </p>
            </div>

            <div className="beranda-stats-grid">
              <div className="biometric-card">
                <h3>Memahami Indeks Massa Tubuh</h3>
                <p className="stat-sub" style={{ marginTop: "10px" }}>
                  IMT dihitung dari berat badan (kg) dibagi kuadrat tinggi badan
                  (m²). Gunakan bersama evaluasi persentase lemak tubuh untuk
                  atlet.
                </p>
              </div>
              <div className="biometric-card">
                <h3>Makronutrisi Seimbang</h3>
                <p className="stat-sub" style={{ marginTop: "10px" }}>
                  Pastikan kecukupan protein 1.6–2.2g/kg berat badan untuk
                  mendukung pemulihan dan sintesis jaringan otot.
                </p>
              </div>
              <div className="biometric-card">
                <h3>Konsultasi Pelatih</h3>
                <p className="stat-sub" style={{ marginTop: "10px" }}>
                  Hubungi pelatih bersertifikasi di cabang X Team Gym terdekat
                  untuk analisis InBody dan program personalisasi.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-columns">
            {/* Col 1 */}
            <div className="footer-col-brand">
              <XTeamLogo titleText="X TEAM GYM" />
              <p className="footer-brand-desc">
                Pusat performa atletik dan optimalisasi komposisi tubuh. Memandu
                langkah Anda mencapai kebugaran puncak secara presisi dan
                terukur.
              </p>
            </div>

            {/* Col 2 */}
            <div className="footer-col">
              <h3 className="footer-heading">Cabang Gym</h3>
              <ul className="footer-list">
                <li>X Team Mega Kuningan - Jakarta Selatan</li>
                <li>X Team Senopati Performance Hub - Jakarta Selatan</li>
                <li>X Team Dago Peak Training - Bandung</li>
                <li>X Team Gubeng Athletic Center - Surabaya</li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="footer-col">
              <h3 className="footer-heading">Jam Operasional</h3>
              <ul className="footer-list">
                <li>
                  Senin - Jumat: <strong>06.00 - 22.00 WIB</strong>
                </li>
                <li>
                  Sabtu &amp; Minggu: <strong>07.00 - 20.00 WIB</strong>
                </li>
                <li>
                  Hari Libur Nasional: <strong>08.00 - 18.00 WIB</strong>
                </li>
              </ul>
            </div>
          </div>

          {/* Disclaimer Box */}
          <div className="footer-disclaimer-box">
            <span className="disclaimer-highlight">CATATAN PENTING:</span> Hasil
            ini bukan diagnosis medis. Hasil perhitungan IMT dan rekomendasi ini
            adalah panduan kebugaran umum untuk member X Team Gym, bukan
            pengganti saran atau diagnosis medis profesional.
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom-bar">
            <span className="copyright-text">
              © 2025 X Team Gym Athletic Performance. Hak Cipta Dilindungi.
            </span>
            <div className="footer-legal-links">
              <a href="#privasi" onClick={(e) => e.preventDefault()}>
                Kebijakan Privasi
              </a>
              <a href="#syarat" onClick={(e) => e.preventDefault()}>
                Syarat &amp; Ketentuan
              </a>
              <a href="#bantuan" onClick={(e) => e.preventDefault()}>
                Bantuan Medis
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
