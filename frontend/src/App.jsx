import { useState } from "react";
import avatarImg from "./assets/avatar.png";
import BerandaPage from "./components/BerandaPage";
import PemantauanPage from "./components/PemantauanPage";
import PanduanPage from "./components/PanduanPage";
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
  const cy = 120;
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

  // Top semicircle arch (180° = Left/low BMI -> 270° = Top -> 360° = Right/high BMI)
  // Segments:
  // Blue (Kurang < 18.5): 180° .. 217°
  // Green (Normal 18.5 - 24.9): 219° .. 277°
  // Orange (Berlebih 25.0 - 29.9): 279° .. 322°
  // Red (Obesitas >= 30.0): 324° .. 360°
  const numericBmi = Number(bmiValue) || 22.9;
  let needleAngle;

  if (numericBmi < 18.5) {
    const clamped = Math.max(12, Math.min(18.4, numericBmi));
    needleAngle = 184 + ((clamped - 12) / (18.4 - 12)) * 31;
  } else if (numericBmi < 25) {
    needleAngle = 221 + ((numericBmi - 18.5) / (24.9 - 18.5)) * 54;
  } else if (numericBmi < 30) {
    needleAngle = 281 + ((numericBmi - 25.0) / (29.9 - 25.0)) * 39;
  } else {
    const clamped = Math.min(40, numericBmi);
    needleAngle = 326 + ((clamped - 30.0) / 10.0) * 30;
  }

  const tipPoint = polarToCartesian(cx, cy, r - 18, needleAngle);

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

        {/* Bottom dark end-caps */}
        <path
          d={describeArc(cx, cy, r, 171, 180)}
          fill="none"
          stroke="#252525"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />
        <path
          d={describeArc(cx, cy, r, 0, 9)}
          fill="none"
          stroke="#252525"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 1. Blue segment (Left - Kurang) */}
        <path
          d={describeArc(cx, cy, r, 180, 217)}
          fill="none"
          stroke="#3B82F6"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 2. Green segment (Top-left - Normal) */}
        <path
          d={describeArc(cx, cy, r, 219, 277)}
          fill="none"
          stroke="#10B981"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 3. Orange segment (Top-right - Berlebih) */}
        <path
          d={describeArc(cx, cy, r, 279, 322)}
          fill="none"
          stroke="#F59E0B"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* 4. Red segment (Right - Obesitas) */}
        <path
          d={describeArc(cx, cy, r, 324, 360)}
          fill="none"
          stroke="#EF4444"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* Glowing yellow needle pointing outward from bottom center pivot to arc */}
        <line
          x1={cx}
          y1={cy}
          x2={tipPoint.x}
          y2={tipPoint.y}
          stroke="#FFD000"
          strokeWidth="3.8"
          strokeLinecap="round"
          filter="url(#needleGlow)"
        />

        {/* Center pivot circle */}
        <circle
          cx={cx}
          cy={cy}
          r="8.5"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

const computeBiometricMetrics = (weightKg, heightCm, ageYears, selectedGender) => {
  const hM = heightCm / 100;
  const rawBmi = weightKg / (hM * hM);
  const bmi = Number(rawBmi.toFixed(1));
  const formatted = bmi.toFixed(1).replace(".", ",");

  let category;
  if (bmi < 18.5) {
    category = "Kurang";
  } else if (bmi < 25) {
    category = "Normal";
  } else if (bmi < 30) {
    category = "Berlebih";
  } else {
    category = "Obesitas";
  }

  const sexFactor = selectedGender === "Pria" ? 1 : 0;
  const rawBodyFat = 1.2 * bmi + 0.23 * ageYears - 10.8 * sexFactor - 5.4;
  const bodyFat = Math.max(3.0, Number(rawBodyFat.toFixed(1)));

  const heightInches = heightCm / 2.54;
  const devineBase = selectedGender === "Pria" ? 50 : 45.5;
  const idealWeight = Number(
    Math.max(35, devineBase + 2.3 * (heightInches - 60)).toFixed(1)
  );

  const bmrOffset = selectedGender === "Pria" ? 5 : -161;
  const bmr = Math.round(10 * weightKg + 6.25 * heightCm - 5 * ageYears + bmrOffset);

  return {
    value: bmi,
    formatted,
    category,
    bodyFat: bodyFat.toFixed(1).replace(".", ","),
    idealWeight: idealWeight.toFixed(1).replace(".", ","),
    bmr: bmr.toLocaleString("id-ID"),
    gender: selectedGender,
    age: ageYears,
  };
};

function App() {
  const [activeMenu, setActiveMenu] = useState("Beranda");

  // Default biometric parameters matching Home.png
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("70");
  const [age, setAge] = useState("28");
  const [gender, setGender] = useState("Pria");

  const [bmiResult, setBmiResult] = useState(() =>
    computeBiometricMetrics(70, 175, 28, "Pria")
  );

  const [savedMeasurements, setSavedMeasurements] = useState([
    {
      id: 5,
      date: "2025-02-10",
      time: "08:15 WIB",
      height: 175,
      weight: 68.5,
      age: 28,
      gender: "Pria",
      bmi: "22.4",
      category: "Normal / Ideal",
      session: "Sebelum Olahraga",
    },
    {
      id: 4,
      date: "2025-02-03",
      time: "19:40 WIB",
      height: 175,
      weight: 69.4,
      age: 28,
      gender: "Pria",
      bmi: "22.7",
      category: "Normal / Ideal",
      session: "Sesudah Olahraga",
    },
    {
      id: 3,
      date: "2025-01-27",
      time: "07:50 WIB",
      height: 175,
      weight: 70.1,
      age: 28,
      gender: "Pria",
      bmi: "22.9",
      category: "Normal / Ideal",
      session: "Sebelum Olahraga",
    },
    {
      id: 2,
      date: "2025-01-20",
      time: "08:05 WIB",
      height: 175,
      weight: 71.0,
      age: 28,
      gender: "Pria",
      bmi: "23.2",
      category: "Kelebihan Berat",
      session: "Sebelum Olahraga",
    },
    {
      id: 1,
      date: "2025-01-13",
      time: "09:10 WIB",
      height: 175,
      weight: 72.0,
      age: 28,
      gender: "Pria",
      bmi: "23.5",
      category: "Kelebihan Berat",
      session: "Sesi Pertama Gym",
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

  const getCategoryMeta = (category, selectedGender) => {
    const isMale = selectedGender === "Pria";
    switch (category) {
      case "Kurang":
        return {
          badgeClass: "status-pill--blue",
          dotColor: "#3B82F6",
          description: isMale
            ? "IMT berada di bawah rentang ideal pria. Fokus pada surplus kalori berprotein tinggi dan latihan kekuatan hipertrofi."
            : "IMT berada di bawah rentang ideal wanita. Tingkatkan asupan nutrisi seimbang dan latihan beban ringan terstruktur.",
        };
      case "Normal":
        return {
          badgeClass: "status-pill--green",
          dotColor: "#10B981",
          description: isMale
            ? "IMT berada dalam rentang ideal pria untuk menjaga massa otot, stamina atletik, dan kebugaran harian."
            : "IMT berada dalam rentang ideal wanita dengan proporsi komposisi tubuh sehat untuk aktivitas fisik harian.",
        };
      case "Berlebih":
        return {
          badgeClass: "status-pill--orange",
          dotColor: "#F59E0B",
          description: isMale
            ? "IMT sedikit di atas rentang ideal pria. Kombinasikan latihan beban dan kardio untuk menurunkan lemak tubuh."
            : "IMT sedikit di atas rentang ideal wanita. Terapkan defisit kalori ringan dan latihan kardio serta pengencangan otot.",
        };
      case "Obesitas":
        return {
          badgeClass: "status-pill--red",
          dotColor: "#EF4444",
          description: isMale
            ? "IMT pria berada pada kategori obesitas. Disarankan program penurunan berat bertahap bersama pelatih dan tenaga medis."
            : "IMT wanita berada pada kategori obesitas. Disarankan program kebugaran berdampak rendah dan konsultasi tenaga medis.",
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
    const hCm = Number(height);
    const a = Number(age);

    if (!Number.isFinite(w) || !Number.isFinite(hCm) || w <= 0 || hCm <= 0) {
      alert("Masukkan tinggi dan berat badan yang valid.");
      return;
    }

    if (!Number.isFinite(a) || a < 1) {
      alert("Masukkan usia yang valid.");
      return;
    }

    setBmiResult(computeBiometricMetrics(w, hCm, a, gender));
  };

  const handleGenderChange = (nextGender) => {
    setGender(nextGender);
    const w = Number(weight);
    const hCm = Number(height);
    const a = Number(age);
    if (w > 0 && hCm > 0 && a >= 1) {
      setBmiResult(computeBiometricMetrics(w, hCm, a, nextGender));
    }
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

  const currentMeta = getCategoryMeta(bmiResult.category, bmiResult.gender);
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
      <main
        className={
          activeMenu === "Kalkulator IMT" || activeMenu === "Edukasi"
            ? "main-container"
            : "page-main-full"
        }
      >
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
                        onClick={() => handleGenderChange("Pria")}
                      >
                        <span className="gender-symbol male-symbol">♂</span>
                        <span>Pria</span>
                      </button>

                      <button
                        type="button"
                        className={`gender-option ${
                          gender === "Wanita" ? "active" : ""
                        }`}
                        onClick={() => handleGenderChange("Wanita")}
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
                  <span className="result-profile-tag">
                    {bmiResult.gender} · {bmiResult.age} thn
                  </span>
                </div>

                <p className="bmi-description">{currentMeta.description}</p>

                {/* GENDER & AGE SPECIFIC METRICS */}
                <div className="biometric-metrics-strip">
                  <div className="metric-pill-box">
                    <span className="metric-pill-label">Lemak Tubuh</span>
                    <strong className="metric-pill-value">
                      {bmiResult.bodyFat}%
                    </strong>
                  </div>
                  <div className="metric-pill-box">
                    <span className="metric-pill-label">Berat Ideal</span>
                    <strong className="metric-pill-value">
                      {bmiResult.idealWeight} kg
                    </strong>
                  </div>
                  <div className="metric-pill-box">
                    <span className="metric-pill-label">Kalori Basal</span>
                    <strong className="metric-pill-value">
                      {bmiResult.bmr} kkal
                    </strong>
                  </div>
                </div>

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
          <BerandaPage
            latestMeasurement={latestMeasurement}
            onNavigateCalculator={() => setActiveMenu("Kalkulator IMT")}
          />
        )}

        {/* ================= PEMANTAUAN ================= */}
        {activeMenu === "Pemantauan" && (
          <PemantauanPage
            measurements={savedMeasurements}
            onAddMeasurement={(entry) =>
              setSavedMeasurements((prev) => [entry, ...prev])
            }
            onDeleteMeasurement={(id) =>
              setSavedMeasurements((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}

        {/* ================= PANDUAN AKTIVITAS ================= */}
        {activeMenu === "Panduan Aktivitas" && <PanduanPage />}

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
