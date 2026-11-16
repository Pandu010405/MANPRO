
import { useState } from "react";
import "./App.css";

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  // Data pengukuran
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [measurementDate, setMeasurementDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const [bmi, setBmi] = useState(null);
  const [savedMeasurements, setSavedMeasurements] = useState([]);

  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Pengukuran", icon: "⚖" },
    { name: "Riwayat", icon: "▤" },
    { name: "Panduan Kebugaran", icon: "♥" },
    { name: "Pusat Edukasi", icon: "▣" },
  ];

  // Perhitungan IMT
  const calculateBMI = (e) => {
    e.preventDefault();

    const w = Number(weight);
    const h = Number(height) / 100;

    if (
      !Number.isFinite(w) ||
      !Number.isFinite(h) ||
      w <= 0 ||
      h <= 0
    ) {
      alert("Masukkan tinggi dan berat badan yang valid.");
      return;
    }

    const result = w / (h * h);

    let category = "";

    if (result < 18.5) {
      category = "Berat badan kurang";
    } else if (result < 25) {
      category = "Normal";
    } else if (result < 30) {
      category = "Berat badan berlebih";
    } else {
      category = "Obesitas";
    }

    setBmi({
      value: result.toFixed(1),
      category,
    });
  };

  // Simpan pengukuran sementara
  const saveMeasurement = () => {
    if (!bmi) {
      alert("Hitung IMT terlebih dahulu!");
      return;
    }

    const newMeasurement = {
      id: Date.now(),
      date: measurementDate,
      weight: Number(weight),
      height: Number(height),
      bmi: bmi.value,
      category: bmi.category,
    };

    setSavedMeasurements((prev) => [
      newMeasurement,
      ...prev,
    ]);

    alert("Pengukuran berhasil dicatat!");

    setWeight("");
    setHeight("");
    setBmi(null);
  };

  // Ringkasan pengukuran terakhir
  const latestMeasurement = savedMeasurements[0];

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">✦</div>

          <div>
            <h2>FitTrack</h2>
            <span>WEIGHT & FITNESS</span>
          </div>
        </div>

        <div className="sidebar-label">
          MENU UTAMA
        </div>

        <nav className="navigation">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              <span className="nav-icon">
                {item.icon}
              </span>

              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="help-card">
            <span>Butuh bantuan?</span>

            <p>
              Hubungi tim pendukung aplikasi.
            </p>

            <button
              onClick={() =>
                alert("Fitur bantuan akan dikembangkan.")
              }
            >
              Hubungi Kami →
            </button>
          </div>

          <div className="profile">
            <div className="avatar">P</div>

            <div>
              <strong>Pengguna</strong>
              <span>Member</span>
            </div>
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* HEADER */}
        <header className="topbar">

          <div>
            <span className="breadcrumb">
              Halaman / {activeMenu}
            </span>

            <h1>{activeMenu}</h1>
          </div>

          <div className="topbar-right">
            <span className="date-label">
              Personal Fitness Dashboard
            </span>

            <div className="avatar">P</div>
          </div>

        </header>

        {/* ================= DASHBOARD ================= */}
        {activeMenu === "Dashboard" && (
          <>
            <section className="welcome-section">
              <div>
                <span className="eyebrow">
                  SELAMAT DATANG
                </span>

                <h2>
                  Jaga Kesehatan, Capai Tujuanmu! 👋
                </h2>

                <p>
                  Pantau perkembangan tubuh dan bangun
                  kebiasaan hidup sehat mulai hari ini.
                </p>
              </div>

              <div className="welcome-decoration">
                ✦
              </div>
            </section>

            {/* STATISTIK */}
            <section className="stats-grid">

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Berat Badan</span>
                  <span className="stat-icon green">⚖</span>
                </div>

                <h3>
                  {latestMeasurement
                    ? latestMeasurement.weight
                    : "65"}
                  <small> kg</small>
                </h3>

                <p>
                  {latestMeasurement
                    ? "Pengukuran terakhir"
                    : "Contoh data pengukuran"}
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Indeks Massa Tubuh</span>
                  <span className="stat-icon blue">♥</span>
                </div>

                <h3>
                  {latestMeasurement
                    ? latestMeasurement.bmi
                    : "22.5"}
                </h3>

                <p>
                  {latestMeasurement
                    ? latestMeasurement.category
                    : "Normal · Contoh data"}
                </p>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Tinggi Badan</span>
                  <span className="stat-icon purple">↕</span>
                </div>

                <h3>
                  {latestMeasurement
                    ? latestMeasurement.height
                    : "170"}
                  <small> cm</small>
                </h3>

                <p>
                  {latestMeasurement
                    ? "Pengukuran terakhir"
                    : "Contoh data pengukuran"}
                </p>
              </div>

            </section>

            {/* CONTENT */}
            <section className="content-grid">

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Pengukuran Tubuh</h3>
                    <p>
                      Masukkan data pengukuran terbarumu.
                    </p>
                  </div>

                  <span className="panel-symbol">⚖</span>
                </div>

                <form onSubmit={calculateBMI}>
                  <label>Berat Badan (kg)</label>

                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    placeholder="Contoh: 65"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />

                  <label>Tinggi Badan (cm)</label>

                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    placeholder="Contoh: 170"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    required
                  />

                  <button
                    className="primary-button"
                    type="submit"
                  >
                    Hitung Indeks Massa Tubuh →
                  </button>
                </form>

                {bmi && (
                  <div className="bmi-result">
                    <span>Hasil perhitungan IMT</span>
                    <h2>{bmi.value}</h2>
                    <strong>{bmi.category}</strong>
                  </div>
                )}

              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Riwayat Berat Badan</h3>
                    <p>
                      Contoh perkembangan pengukuran.
                    </p>
                  </div>

                  <span className="panel-symbol">▥</span>
                </div>

                <div className="chart">
                  {[70, 68, 69, 67, 66, 65].map(
                    (value, index) => (
                      <div className="chart-column" key={index}>
                        <span>{value} kg</span>

                        <div
                          className="chart-bar"
                          style={{
                            height: `${value * 2.2}px`,
                          }}
                        />

                        <small>
                          {["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"][index]}
                        </small>
                      </div>
                    )
                  )}
                </div>

                <p className="chart-note">
                  *Grafik masih menggunakan data contoh.
                </p>
              </div>

            </section>

            {/* INFORMASI */}
            <section className="bottom-grid">

              <div className="panel info-card">
                <div className="info-icon">🏃</div>

                <div>
                  <h3>Panduan Kebugaran</h3>

                  <p>
                    Temukan informasi aktivitas fisik
                    sesuai kebutuhanmu.
                  </p>

                  <button
                    onClick={() =>
                      setActiveMenu("Panduan Kebugaran")
                    }
                  >
                    Lihat Panduan →
                  </button>
                </div>
              </div>

              <div className="panel info-card">
                <div className="info-icon">📚</div>

                <div>
                  <h3>Pusat Edukasi</h3>

                  <p>
                    Pelajari informasi kesehatan melalui
                    artikel dan materi.
                  </p>

                  <button
                    onClick={() =>
                      setActiveMenu("Pusat Edukasi")
                    }
                  >
                    Baca Materi →
                  </button>
                </div>
              </div>

            </section>
          </>
        )}

        {/* ================= PENGUKURAN ================= */}
        {activeMenu === "Pengukuran" && (
          <>
            <section className="welcome-section">
              <div>
                <span className="eyebrow">
                  BODY MEASUREMENT
                </span>

                <h2>
                  Catat Pengukuran Tubuhmu ⚖️
                </h2>

                <p>
                  Pantau kondisi tubuh dan perkembangan
                  berat badanmu secara berkala.
                </p>
              </div>

              <div className="welcome-decoration">✦</div>
            </section>

            <section className="measurement-layout">

              {/* FORM */}
              <div className="panel">

                <div className="panel-heading">
                  <div>
                    <h3>Form Pengukuran</h3>

                    <p>
                      Masukkan data pengukuran terbaru.
                    </p>
                  </div>

                  <span className="panel-symbol">⚖</span>
                </div>

                <form onSubmit={calculateBMI}>

                  <label>Tanggal Pengukuran</label>

                  <input
                    type="date"
                    value={measurementDate}
                    onChange={(e) =>
                      setMeasurementDate(e.target.value)
                    }
                    required
                  />

                  <label>Berat Badan (kg)</label>

                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    placeholder="Contoh: 65"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />

                  <label>Tinggi Badan (cm)</label>

                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    placeholder="Contoh: 170"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    required
                  />

                  <button
                    className="primary-button"
                    type="submit"
                  >
                    Hitung IMT →
                  </button>

                </form>

                {bmi && (
                  <div className="bmi-result">

                    <span>
                      Hasil Indeks Massa Tubuh
                    </span>

                    <h2>{bmi.value}</h2>

                    <strong>{bmi.category}</strong>

                    <button
                      className="primary-button save-button"
                      type="button"
                      onClick={saveMeasurement}
                    >
                      Simpan Pengukuran
                    </button>

                  </div>
                )}

              </div>

              {/* INFORMASI IMT */}
              <div className="panel">

                <div className="panel-heading">
                  <div>
                    <h3>Informasi Pengukuran</h3>

                    <p>
                      Panduan memahami hasil IMT.
                    </p>
                  </div>

                  <span className="panel-symbol">♥</span>
                </div>

                <div className="bmi-info">

                  <div>
                    <span className="bmi-dot underweight"></span>

                    <div>
                      <strong>Di bawah normal</strong>
                      <p>IMT kurang dari 18,5</p>
                    </div>
                  </div>

                  <div>
                    <span className="bmi-dot normal"></span>

                    <div>
                      <strong>Normal</strong>
                      <p>IMT 18,5 sampai kurang dari 25</p>
                    </div>
                  </div>

                  <div>
                    <span className="bmi-dot overweight"></span>

                    <div>
                      <strong>Berat badan berlebih</strong>
                      <p>IMT 25 sampai kurang dari 30</p>
                    </div>
                  </div>

                  <div>
                    <span className="bmi-dot obesity"></span>

                    <div>
                      <strong>Obesitas</strong>
                      <p>IMT 30 atau lebih</p>
                    </div>
                  </div>

                </div>

                <div className="measurement-tip">
                  <strong>💡 Tips Pengukuran</strong>

                  <p>
                    Lakukan pengukuran secara berkala dengan
                    alat ukur yang sama agar perubahan berat
                    badan dapat dipantau dengan lebih konsisten.
                  </p>
                </div>

              </div>

            </section>

            {/* CATATAN PENGUKURAN */}
            <section className="panel saved-panel">

              <div className="panel-heading">
                <div>
                  <h3>Catatan Pengukuran</h3>

                  <p>
                    Daftar pengukuran yang telah dicatat.
                  </p>
                </div>
              </div>

              {savedMeasurements.length === 0 ? (
                <p className="empty-state">
                  Belum ada pengukuran yang disimpan.
                </p>
              ) : (
                <div className="measurement-table">

                  <div className="measurement-row table-header">
                    <span>Tanggal</span>
                    <span>Berat</span>
                    <span>Tinggi</span>
                    <span>IMT</span>
                    <span>Kategori</span>
                  </div>

                  {savedMeasurements.map((item) => (
                    <div
                      className="measurement-row"
                      key={item.id}
                    >
                      <span>{item.date}</span>
                      <span>{item.weight} kg</span>
                      <span>{item.height} cm</span>
                      <span>{item.bmi}</span>
                      <span>{item.category}</span>
                    </div>
                  ))}

                </div>
              )}

            </section>
          </>
        )}

        {/* ================= RIWAYAT ================= */}
        {activeMenu === "Riwayat" && (
          <>
            <section className="welcome-section">
              <div>
                <span className="eyebrow">MEASUREMENT HISTORY</span>
                <h2>Riwayat Pengukuran 📊</h2>
                <p>Pantau perkembangan berat badanmu.</p>
              </div>
            </section>

            <section className="panel saved-panel">
              <div className="panel-heading">
                <div>
                  <h3>Data Pengukuran</h3>
                  <p>Seluruh catatan pengukuran saat ini.</p>
                </div>
              </div>

              {savedMeasurements.length === 0 ? (
                <p className="empty-state">
                  Belum ada riwayat pengukuran.
                  Silakan lakukan pengukuran terlebih dahulu.
                </p>
              ) : (
                <div className="measurement-table">
                  <div className="measurement-row table-header">
                    <span>Tanggal</span>
                    <span>Berat</span>
                    <span>Tinggi</span>
                    <span>IMT</span>
                    <span>Kategori</span>
                  </div>

                  {savedMeasurements.map((item) => (
                    <div className="measurement-row" key={item.id}>
                      <span>{item.date}</span>
                      <span>{item.weight} kg</span>
                      <span>{item.height} cm</span>
                      <span>{item.bmi}</span>
                      <span>{item.category}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* ================= PANDUAN ================= */}
        {activeMenu === "Panduan Kebugaran" && (
          <>
            <section className="welcome-section">
              <div>
                <span className="eyebrow">FITNESS GUIDE</span>
                <h2>Panduan Aktivitas Fisik 🏃</h2>
                <p>
                  Pelajari aktivitas fisik dan kebiasaan
                  hidup sehat.
                </p>
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel info-card">
                <div className="info-icon">🚶</div>
                <div>
                  <h3>Aktivitas Kardio</h3>
                  <p>
                    Jalan kaki, bersepeda, dan aktivitas
                    aerobik lainnya.
                  </p>
                </div>
              </div>

              <div className="panel info-card">
                <div className="info-icon">🏋️</div>
                <div>
                  <h3>Latihan Kekuatan</h3>
                  <p>
                    Latihan beban untuk membantu menjaga
                    kekuatan otot.
                  </p>
                </div>
              </div>
            </section>

            <section className="panel saved-panel">
              <h3>Panduan Berdasarkan Usia</h3>
              <p className="guide-text">
                Panduan aktivitas akan disesuaikan dengan
                kelompok usia, kondisi fisik, dan kemampuan
                pengguna. Frekuensi latihan perlu disesuaikan
                dengan rekomendasi aktivitas fisik yang berlaku.
              </p>
            </section>
          </>
        )}

        {/* ================= EDUKASI ================= */}
        {activeMenu === "Pusat Edukasi" && (
          <>
            <section className="welcome-section">
              <div>
                <span className="eyebrow">HEALTH EDUCATION</span>
                <h2>Pusat Edukasi Kesehatan 📚</h2>
                <p>
                  Temukan informasi untuk menjaga berat
                  badan dan kesehatan tubuh.
                </p>
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel info-card">
                <div className="info-icon">📖</div>
                <div>
                  <h3>E-book Kesehatan</h3>
                  <p>
                    Materi edukasi untuk membantu memahami
                    pola hidup sehat.
                  </p>
                </div>
              </div>

              <div className="panel info-card">
                <div className="info-icon">📄</div>
                <div>
                  <h3>Jurnal dan Artikel</h3>
                  <p>
                    Referensi ilmiah mengenai kebugaran
                    dan pengelolaan berat badan.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        <footer>
          © 2026 FitTrack · Aplikasi Pemantauan Berat Badan
          dan Panduan Kebugaran
        </footer>

      </main>
    </div>
  );
}

export default App;
