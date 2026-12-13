export default function BerandaPage({
  latestMeasurement,
  onNavigateCalculator,
}) {
  const displayBmi = latestMeasurement ? latestMeasurement.bmi.replace(",", ".") : "22.4";
  const displayWeight = latestMeasurement ? latestMeasurement.weight : "68.5";
  const displayHeight = latestMeasurement ? latestMeasurement.height : "175";
  const displayCategory = latestMeasurement ? latestMeasurement.category : "Normal / Ideal";

  const bmiNum = Number(displayBmi) || 22.4;
  // Map BMI 14..34 to 5%..95% along the horizontal bar
  const dotPercent = Math.max(5, Math.min(95, ((bmiNum - 14) / (34 - 14)) * 100));

  const features = [
    {
      title: "Pencatatan tinggi dan berat badan",
      desc: "Input data akurat dengan histori pembaruan rutin setiap sesi gym.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 8h10M7 12h6" />
        </svg>
      ),
    },
    {
      title: "Perhitungan IMT",
      desc: "Kalkulasi instan otomatis dengan kategori kesehatan atletik terverifikasi.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="8" y1="11" x2="10" y2="11" />
          <line x1="14" y1="11" x2="16" y2="11" />
          <line x1="8" y1="16" x2="10" y2="16" />
          <line x1="14" y1="16" x2="16" y2="16" />
        </svg>
      ),
    },
    {
      title: "Pemantauan perubahan berat badan",
      desc: "Pantau tren penurunan lemak dan kenaikan massa otot dari waktu ke waktu.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
    {
      title: "Panduan aktivitas fisik",
      desc: "Rekomendasi program strength training dan kardio sesuai profil biometrik.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      ),
    },
    {
      title: "Materi edukasi",
      desc: "Wawasan nutrisi, kalori harian, dan panduan kebugaran berbasis riset ahli.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Masukkan data",
      desc: "Input data tinggi badan, berat badan, usia, dan jenis kelamin secara presisi melalui formulir terintegrasi.",
    },
    {
      num: "02",
      title: "Lihat hasil",
      desc: "Dapatkan klasifikasi IMT instan sesuai standar baku Kemenkes & Asia Pasifik disertai interpretasi kesehatan.",
    },
    {
      num: "03",
      title: "Pantau progres",
      desc: "Simpan catatan dan amati grafik fluktuasi komposisi tubuh berkala di gym untuk evaluasi target latihan.",
    },
  ];

  const scrollToHowItWorks = () => {
    const el = document.getElementById("cara-kerja-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="beranda-wrapper">
      {/* DARK HERO SECTION */}
      <section className="beranda-hero-band">
        <div className="beranda-hero-inner">
          <div className="beranda-hero-left">
            <div className="hero-lab-pill">
              <span className="hero-lab-dot" />
              <span>X TEAM GYM PERFORMANCE LAB</span>
            </div>

            <h1 className="beranda-hero-title">
              Ketahui IMT-mu dalam hitungan detik
            </h1>

            <p className="beranda-hero-desc">
              Hitung Indeks massa tubuh secara cepat, presisi, dan
              terstandarisasi untuk mendukung target kebugaran serta program
              latihan member X Team Gym.
            </p>

            <div className="beranda-hero-actions">
              <button
                type="button"
                className="btn-hero-yellow"
                onClick={onNavigateCalculator}
              >
                <span>Hitung IMT sekarang</span>
              </button>
              <button
                type="button"
                className="btn-hero-outline"
                onClick={scrollToHowItWorks}
              >
                <span>Pelajari Cara Kerja</span>
              </button>
            </div>
          </div>

          <div className="beranda-hero-preview">
            <div className="preview-top-row">
              <div className="preview-title-wrap">
                <span className="preview-icon-box">▤</span>
                <span>Hasil Kalkulasi</span>
              </div>
              <span className="preview-status-badge">{displayCategory}</span>
            </div>

            <div className="preview-bmi-block">
              <span className="preview-bmi-label">INDEKS MASSA TUBUH</span>
              <div className="preview-bmi-number">
                {displayBmi} <small>kg/m²</small>
              </div>
            </div>

            <div className="preview-bar-wrap">
              <div className="preview-bar-track">
                <span className="pbar-seg seg-blue" />
                <span className="pbar-seg seg-green" />
                <span className="pbar-seg seg-orange" />
                <span className="pbar-seg seg-red" />
                <span
                  className="pbar-indicator"
                  style={{ left: `${dotPercent}%` }}
                />
              </div>
              <div className="preview-bar-labels">
                <span>Kurus (&lt;18.5)</span>
                <span className="label-ideal">Ideal (18.5–24.9)</span>
                <span>Berlebih (≥25)</span>
              </div>
            </div>

            <div className="preview-stats-pair">
              <div className="preview-stat-box">
                <span>Berat Badan</span>
                <strong>{displayWeight} kg</strong>
              </div>
              <div className="preview-stat-box">
                <span>Tinggi Badan</span>
                <strong>{displayHeight} cm</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FITUR UNGGULAN */}
      <section className="beranda-features-section">
        <div className="section-container">
          <div className="section-center-header">
            <span className="section-eyebrow">FITUR UNGGULAN</span>
            <h2 className="section-heading">
              Solusi Lengkap Pemantauan Komposisi Tubuh
            </h2>
          </div>

          <div className="features-five-grid">
            {features.map((feat) => (
              <div className="feature-mini-card" key={feat.title}>
                <div className="feature-icon-badge">{feat.icon}</div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARA KERJA */}
      <section id="cara-kerja-section" className="beranda-steps-band">
        <div className="section-container">
          <div className="section-center-header">
            <span className="section-eyebrow">PANDUAN LANGKAH</span>
            <h2 className="section-heading">Cara Kerja</h2>
            <p className="section-subcopy">
              Langkah mudah dan sistematis untuk memantau status kebugaran Anda
              secara konsisten.
            </p>
          </div>

          <div className="steps-three-grid">
            {steps.map((step) => (
              <div className="step-card" key={step.num}>
                <div className="step-card-top">
                  <span className="step-yellow-badge">{step.num}</span>
                  <span className="step-muted-icon">▤</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="official-notice-box">
            <div className="notice-shield-icon">✓</div>
            <div>
              <strong>PEMBERITAHUAN KEBUGARAN RESMI X TEAM</strong>
              <p>
                Kalkulator dan rekomendasi ini adalah panduan kebugaran umum
                untuk member X Team Gym.{" "}
                <strong>Hasil ini bukan diagnosis medis.</strong> Konsultasikan
                selalu rencana latihan intensif serta asupan nutrisi Anda dengan
                dokter atau spesialis kedokteran olahraga resmi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
