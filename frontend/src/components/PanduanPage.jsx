import { useState } from "react";
import avatarImg from "../assets/avatar.png";

const AGE_PROTOCOLS = {
  "18 - 29": {
    title: "Target Akumulasi Mingguan (Usia 18 - 29 Tahun)",
    desc: "Fokus primer kelompok usia muda ditujukan pada pengembangan kapasitas anaerobik maksimal, kepadatan tulang fungsional, dan retensi massa otot bebas lemak (LBM) guna mengamankan tingkat metabolisme basal yang progresif.",
    aerobic: "150-300",
    strength: "2 - 3",
    steps: "≥ 8.000",
  },
  "30 - 44": {
    title: "Target Akumulasi Mingguan (Usia 30 - 44 Tahun)",
    desc: "Prioritas diarahkan pada pemeliharaan massa otot, sensitivitas insulin, dan manajemen stres metabolik melalui kombinasi latihan resistensi terstruktur serta kardio zona aerobik.",
    aerobic: "150-240",
    strength: "2 - 3",
    steps: "≥ 7.500",
  },
  "45 - 59": {
    title: "Target Akumulasi Mingguan (Usia 45 - 59 Tahun)",
    desc: "Menjaga kesehatan sendi, kepadatan tulang, serta efisiensi kardiovaskular dengan porsi latihan kekuatan terkontrol dan aktivitas berdampak rendah hingga sedang.",
    aerobic: "150-200",
    strength: "2",
    steps: "≥ 7.000",
  },
  "60 ke atas": {
    title: "Target Akumulasi Mingguan (Usia 60 Tahun ke Atas)",
    desc: "Fokus pada keseimbangan, mobilitas sendi, kekuatan fungsional harian, dan latihan aerobik ringan-sedang yang aman bagi sistem kardiorespirasi.",
    aerobic: "120-150",
    strength: "2",
    steps: "≥ 6.000",
  },
};

const ACTIVITY_MODULES = [
  {
    title: "Latihan Beban (Hypertrophy)",
    badge: "Berat (Intensif)",
    badgeTone: "mod-badge--red",
    desc: "Stimulasi pembentukan massa otot rangka untuk mengoptimalkan pembakaran kalori pasif serta mencegah penumpukan lemak viseral.",
    duration: "45 - 60 Menit",
    freq: "3 - 4x per Pekan",
    focus: "Hipertrofi & Tulang",
    zone: "Zona Beban Bebas",
    examples: "Squat, Bench Press, Romanian Deadlift, Lat Pulldown",
  },
  {
    title: "HIIT & Circuit Training",
    badge: "Berat (Anaerobik)",
    badgeTone: "mod-badge--red",
    desc: "Interval berintensitas tinggi memicu efek EPOC (Afterburn effect), mempertahankan laju oksidasi lemak pasca latihan hingga 24 jam.",
    duration: "25 - 35 Menit",
    freq: "2x per Pekan",
    focus: "VO2 Max & Kalori Kilat",
    zone: "Studio Fungsional",
    examples: "Kettlebell Swing, Battle Rope, Box Jump, Burpees",
  },
  {
    title: "Lari Jarak Menengah",
    badge: "Sedang (Zona 2)",
    badgeTone: "mod-badge--green",
    desc: "Menjaga denyut nadi stabil di Zona 2 (60-70% Max HR) untuk melatih mitokondria dan meningkatkan efisiensi kardiorespirasi total.",
    duration: "40 - 50 Menit",
    freq: "2 - 3x per Pekan",
    focus: "Ketahanan Kardiovaskular",
    zone: "Treadmill & Lintasan",
    examples: "Steady State Run, Tempo Pace, Incline Walk",
  },
  {
    title: "Renang & Mobilitas Sendi",
    badge: "Sedang (Low Impact)",
    badgeTone: "mod-badge--blue",
    desc: "Olahraga nir-tekanan sendi (zero-impact) yang sempurna untuk pemulihan aktif (active recovery) sekaligus membakar energi secara menyeluruh.",
    duration: "45 Menit",
    freq: "1 - 2x per Pekan",
    focus: "Fleksibilitas & Dekompresi",
    zone: "Kolam Prestasi",
    examples: "Freestyle Lap, Backstroke, Thoracic Mobility Flow",
  },
  {
    title: "Bersepeda / RPM Studio",
    badge: "Sedang (Kardio)",
    badgeTone: "mod-badge--blue",
    desc: "Memperkuat otot paha depan, paha belakang, dan betis tanpa risiko benturan keras pada engsel lutut, ideal untuk menjaga defisit energi.",
    duration: "50 - 60 Menit",
    freq: "2 - 3x per Pekan",
    focus: "Daya Tahan Otot Bawah",
    zone: "Spinning Studio",
    examples: "Seated Climb, Sprint Interval, Endurance Cadence",
  },
  {
    title: "Olahraga Tim & Rekreasi",
    badge: "Variatif (Agility)",
    badgeTone: "mod-badge--orange",
    desc: "Futsal, bola basket, atau badminton menyumbang pembakaran kalori dinamis multi-arah, melatih kelincahan dan koordinasi neuromuskular.",
    duration: "60 Menit",
    freq: "1 - 2x per Pekan",
    focus: "Kelincahan & Interaksi",
    zone: "Lapangan X Arena",
    examples: "Badminton Singles, Futsal 5v5, Agility Ladder",
  },
];

export default function PanduanPage() {
  const [ageGroup, setAgeGroup] = useState("18 - 29");
  const [expandedModule, setExpandedModule] = useState(null);

  const protocol = AGE_PROTOCOLS[ageGroup];

  return (
    <div className="main-container">
      {/* TOP HEADER WITH AGE SELECTOR */}
      <section className="page-top-header-row">
        <div>
          <div className="panduan-eyebrow-row">
            <div className="standard-badge" style={{ marginBottom: 0 }}>
              <span className="standard-dot" />
              <span>X TEAM FITNESS PROTOCOL • PANDUAN AKTIVITAS FISIK</span>
            </div>
            <span className="version-caption">
              Versi 3.4 • Pembaruan Kebugaran Klinis
            </span>
          </div>
          <h1 className="hero-title" style={{ marginTop: "14px" }}>
            Panduan Aktivitas Fisik
          </h1>
          <p className="hero-subtitle">
            Rekomendasi jenis, frekuensi, dan intensitas latihan terstruktur
            berdasarkan rentang usia untuk menjaga indeks massa tubuh optimal
            dan kebugaran fungsional atletik.
          </p>
        </div>

        <div className="age-pill-switcher" role="group" aria-label="Rentang Usia">
          {Object.keys(AGE_PROTOCOLS).map((group) => (
            <button
              key={group}
              type="button"
              className={`age-pill-btn ${ageGroup === group ? "active" : ""}`}
              onClick={() => setAgeGroup(group)}
            >
              {group}
            </button>
          ))}
        </div>
      </section>

      {/* DARK HERO PROTOCOL CARD */}
      <section className="panduan-dark-hero">
        <div className="panduan-hero-left">
          <span className="panduan-hero-kicker">
            ⚡ STANDAR INTENSITAS REKOMENDASI
          </span>
          <h2>{protocol.title}</h2>
          <p>{protocol.desc}</p>
          <div className="panduan-hero-note">
            <span>ⓘ</span>
            <span>
              Target ini dioptimalkan untuk menjaga kestabilan IMT dan
              meningkatkan kapasitas metabolisme basal (<strong>BMR</strong>)
              jangka panjang.
            </span>
          </div>
        </div>

        <div className="panduan-hero-metrics">
          <div className="p-metric-card">
            <div className="p-metric-top">
              <span className="p-metric-icon">♡</span>
              <span className="p-metric-tag tag-green">Aerobik</span>
            </div>
            <div className="p-metric-num">{protocol.aerobic}</div>
            <div className="p-metric-unit">MENIT / MINGGU</div>
            <div className="p-metric-foot">Kardio Intensitas Sedang</div>
          </div>

          <div className="p-metric-card">
            <div className="p-metric-top">
              <span className="p-metric-icon">✦</span>
              <span className="p-metric-tag tag-gold">Anaerobik</span>
            </div>
            <div className="p-metric-num">{protocol.strength}</div>
            <div className="p-metric-unit">SESI / MINGGU</div>
            <div className="p-metric-foot">Latihan Kekuatan Otot</div>
          </div>

          <div className="p-metric-card">
            <div className="p-metric-top">
              <span className="p-metric-icon">🏃</span>
              <span className="p-metric-tag tag-teal">NEAT</span>
            </div>
            <div className="p-metric-num">{protocol.steps}</div>
            <div className="p-metric-unit">LANGKAH / HARI</div>
            <div className="p-metric-foot">Aktivitas Harian Dasar</div>
          </div>
        </div>
      </section>

      {/* DAFTAR MODUL AKTIVITAS */}
      <section className="modules-section">
        <div className="modules-header-row">
          <div>
            <h2 className="panel-card-title" style={{ fontSize: "22px" }}>
              Daftar Modul Aktivitas
            </h2>
            <p className="panel-card-subtitle">
              Protokol latihan yang disesuaikan dengan kurikulum pelatih X Team
              Gym.
            </p>
          </div>
          <span className="modules-count-label">
            Menampilkan 6 Modul Aktif • <strong>Tersertifikasi ACSM &amp; NSCA</strong>
          </span>
        </div>

        <div className="modules-six-grid">
          {ACTIVITY_MODULES.map((mod) => {
            const isOpen = expandedModule === mod.title;
            return (
              <div className="module-card" key={mod.title}>
                <div className="module-card-top">
                  <span className="module-icon-square">✦</span>
                  <span className={`module-intensity-badge ${mod.badgeTone}`}>
                    {mod.badge}
                  </span>
                </div>

                <h3>{mod.title}</h3>
                <p className="module-desc">{mod.desc}</p>

                <div className="module-specs-box">
                  <div className="spec-row">
                    <span>◷ Durasi:</span>
                    <strong>{mod.duration}</strong>
                  </div>
                  <div className="spec-row">
                    <span>▤ Frekuensi:</span>
                    <strong>{mod.freq}</strong>
                  </div>
                  <div className="spec-row">
                    <span>◎ Fokus Utama:</span>
                    <strong>{mod.focus}</strong>
                  </div>
                </div>

                {isOpen && (
                  <div className="module-examples-drawer">
                    <strong>Contoh Gerakan:</strong> {mod.examples}
                  </div>
                )}

                <div className="module-card-footer">
                  <button
                    type="button"
                    className="module-link-btn"
                    onClick={() =>
                      setExpandedModule(isOpen ? null : mod.title)
                    }
                  >
                    {isOpen ? "Tutup Contoh" : "Lihat Contoh Gerakan →"}
                  </button>
                  <span className="module-zone-pill">{mod.zone}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM TRAINER + NUTRITION ROW */}
      <section className="panduan-bottom-grid">
        <div className="biometric-card trainer-cta-card">
          <img
            src={avatarImg}
            alt="Personal Trainer X Team"
            className="trainer-photo-thumb"
          />
          <div className="trainer-cta-body">
            <span className="trainer-kicker">
              ✓ Pendampingan Personal Trainer X Team
            </span>
            <h3>Butuh Penyesuaian Program Latihan Sesuai IMT?</h3>
            <p>
              Jika skor IMT Anda berada di kategori khusus atau memiliki riwayat
              cedera sendi, tim Certified Strength &amp; Conditioning Specialist
              (CSCS) kami siap menyusun periodisasi volume dan nutrisi harian
              Anda secara terukur.
            </p>
            <div className="trainer-cta-actions">
              <button
                type="button"
                className="btn-trainer-yellow"
                onClick={() =>
                  alert(
                    "Permintaan konsultasi pelatih X Team Gym telah dicatat!"
                  )
                }
              >
                Konsultasi Pelatih Gym
              </button>
              <button
                type="button"
                className="btn-trainer-text"
                onClick={() =>
                  alert("Protokol X-Fit v3.4: Periodisasi 12 Minggu.")
                }
              >
                Pelajari Protokol X-Fit →
              </button>
            </div>
          </div>
        </div>

        <div className="biometric-card nutrition-sync-card">
          <span className="nutrition-icon-badge">◎</span>
          <h3>Sinkronisasi Nutrisi &amp; Kalori</h3>
          <p>
            Olahraga menyumbang sekitar 20-30% pembakaran kalori harian. Untuk
            perubahan IMT yang berkelanjutan, padukan dengan asupan protein
            minimum 1,6g/kg berat tubuh.
          </p>
          <div className="macro-ratio-box">
            <span>Rasio Makronutrien:</span>
            <strong>40% K / 30% P / 30% L</strong>
          </div>
        </div>
      </section>

      {/* CLINICAL SAFETY NOTICE */}
      <section className="clinical-safety-box">
        <span className="safety-icon">🛡</span>
        <div>
          <strong>CATATAN KEAMANAN &amp; BATASAN KLINIS</strong>
          <p>
            Seluruh protokol di atas merupakan panduan kebugaran umum bagi
            member gym berstatus sehat. Apabila Anda memiliki riwayat
            hipertensi, penyakit kardiovaskular, kelainan muskuloskeletal, atau
            skor IMT &gt; 35 (Obesitas Kelas II), konsultasikan terlebih dahulu
            dengan dokter spesialis kedokteran olahraga sebelum meningkatkan
            intensitas latihan beban atau latihan kardio berat.
          </p>
        </div>
      </section>
    </div>
  );
}
