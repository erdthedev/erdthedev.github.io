import { useState } from 'react'

const projects = [
  {
    number: '01',
    name: 'ERDIXO',
    type: 'Web tools',
    description: 'Kumpulan alat online sederhana untuk membantu pekerjaan sehari-hari, dengan fokus pada pengalaman yang cepat dan mudah digunakan.',
    stack: ['React', 'Vite', 'Cloudflare Pages'],
    url: 'https://erdixo.pages.dev/',
    status: 'Live',
  },
  {
    number: '02',
    name: 'MONTRA',
    type: 'Personal finance',
    description: 'Aplikasi pencatatan keuangan pribadi untuk mengelola pemasukan, pengeluaran, anggaran, dan perpindahan saldo antar akun.',
    stack: ['React', 'Supabase', 'Vercel'],
    url: 'https://montra.my.id/',
    status: 'Live',
  },
  {
    number: '03',
    name: 'LO Sales Management',
    type: 'Internal system',
    description: 'Sistem internal untuk membantu alur dokumen penjualan, mulai dari sales order hingga faktur dan pencatatan pembayaran.',
    stack: ['React', 'Supabase'],
    url: '',
    status: 'In development',
  },
]

const skills = [
  { title: 'Web development', items: ['PHP', 'Laravel', 'JavaScript', 'React', 'HTML & CSS'] },
  { title: 'Database & tools', items: ['MySQL', 'Supabase', 'Git & GitHub', 'Cloudflare'] },
  { title: 'Finance & office', items: ['Mekari Jurnal', 'Microsoft Excel', 'Administrasi keuangan', 'Rekonsiliasi data'] },
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navItems = ['Tentang', 'Keahlian', 'Proyek', 'Pengalaman', 'Pendidikan', 'Kontak']

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#beranda" onClick={closeMenu}>erdinus<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka navigasi">
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'navigation open' : 'navigation'}>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
        </nav>
        <a className="header-contact" href="#kontak">Hubungi saya <Arrow diagonal /></a>
      </header>

      <main id="beranda">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="availability-dot"></span> Halo, selamat datang</p>
            <h1>Saya <span className="serif-name">Erdinus.</span><br />Senang belajar dan<br className="desktop-break" /> membangun sesuatu.</h1>
            <p className="hero-description">Lulusan Informatika yang tertarik pada teknologi, pengembangan web, dan pengelolaan administrasi keuangan.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#proyek">Lihat karya saya <Arrow /></a>
              <a className="text-link" href="#kontak">Mari terhubung <Arrow diagonal /></a>
            </div>
          </div>
          <div className="hero-aside">
            <div className="portrait-placeholder">
              <div className="portrait-monogram">E.</div>
              <span>Yogyakarta, Indonesia</span>
            </div>
            <p className="hero-note">Teknologi adalah ruang untuk terus mencoba, memahami, dan menciptakan hal yang berguna.</p>
          </div>
          <div className="hero-bottom"><span>PORTOFOLIO PRIBADI</span><span>INFORMATIKA · TEKNOLOGI · ADMINISTRASI</span><span>SCROLL UNTUK MELIHAT <Arrow /></span></div>
        </section>

        <section className="intro section-wrap section-block" id="tentang">
          <div className="section-label"><span>01</span> Tentang saya</div>
          <div className="intro-content">
            <h2>Saya suka memahami bagaimana sesuatu bekerja, lalu mencari cara untuk membuatnya lebih baik.</h2>
            <div className="intro-columns">
              <p>Saya merupakan lulusan Informatika dari Universitas Mercu Buana Yogyakarta. Ketertarikan saya berada di persimpangan teknologi informasi dan pekerjaan administrasi keuangan.</p>
              <p>Dalam pekerjaan, saya terbiasa mengelola data, menggunakan aplikasi keuangan, dan membantu kebutuhan teknologi. Di luar itu, saya senang mengeksplorasi ide melalui proyek-proyek kecil yang saya bangun sendiri.</p>
            </div>
            <a className="underlined-link" href="https://github.com/erdthedev" target="_blank" rel="noreferrer">Lihat GitHub saya <Arrow diagonal /></a>
          </div>
        </section>

        <section className="skills-section section-wrap section-block" id="keahlian">
          <div className="section-label"><span>02</span> Keahlian</div>
          <div className="skills-content">
            <div className="section-heading-row"><h2>Hal yang saya<br />kerjakan.</h2><p>Beberapa bidang dan tools yang pernah saya gunakan dalam pekerjaan maupun proyek pribadi.</p></div>
            <div className="skill-grid">
              {skills.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap section-block" id="proyek">
          <div className="section-label"><span>03</span> Proyek pilihan</div>
          <div className="projects-content">
            <div className="section-heading-row"><h2>Beberapa hal<br />yang pernah dibuat.</h2><p>Proyek yang berangkat dari kebutuhan nyata, rasa ingin tahu, dan keinginan untuk terus belajar.</p></div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.number}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-main">
                    <div className="project-title-line"><h3>{project.name}</h3><span className="project-type">{project.type}</span></div>
                    <p>{project.description}</p>
                    <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  </div>
                  <div className="project-end">
                    <span className={project.status === 'Live' ? 'status live' : 'status'}>{project.status}</span>
                    {project.url ? <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Buka ${project.name}`}><Arrow diagonal /></a> : <span className="project-lock">—</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-wrap section-block" id="pengalaman">
          <div className="section-label"><span>04</span> Pengalaman</div>
          <div className="timeline-content">
            <h2>Pengalaman kerja.</h2>
            <article className="timeline-item">
              <div className="timeline-date">Maret 2025 — Sekarang</div>
              <div><h3>Admin Akuntansi / Staf Keuangan dan Dukungan TI</h3><p className="timeline-company">PT Lingkar Organik Indonesia · Divisi Keuangan</p><p>Mendukung proses administrasi keuangan, pengelolaan dokumen penjualan, rekap data, serta kebutuhan teknologi informasi dalam kegiatan operasional.</p></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">Maret 2021 — Maret 2023</div>
              <div><h3>Staf Packing House</h3><p className="timeline-company">Lingkungan operasional</p><p>Terlibat dalam proses penanganan dan persiapan produk, termasuk pengemasan serta kegiatan operasional harian.</p></div>
            </article>
          </div>
        </section>

        <section className="education-section section-wrap section-block" id="pendidikan">
          <div className="section-label"><span>05</span> Pendidikan</div>
          <div className="education-content">
            <h2>Tempat saya belajar.</h2>
            <div className="education-card"><span className="education-year">2020 — 2025</span><div><h3>Universitas Mercu Buana Yogyakarta</h3><p>Sarjana Komputer (S.Kom.) · Informatika</p></div><span className="education-mark">S.Kom.</span></div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="kontak">
          <div className="contact-top"><span>06 / Kontak</span><span>TERBUKA UNTUK BERKENALAN DAN BERDISKUSI</span></div>
          <h2>Ada sesuatu yang<br /><span>ingin dibicarakan?</span></h2>
          <p>Silakan hubungi saya atau temukan saya melalui platform berikut.</p>
          <div className="contact-links">
            <a href="https://github.com/erdthedev" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
            <a href="https://www.linkedin.com/in/erdinus-6b4a312a4/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
          </div>
          <footer><a className="wordmark footer-mark" href="#beranda">erdinus<span>.</span></a><span>© {new Date().getFullYear()} Erdinus</span><a href="#beranda">Kembali ke atas ↑</a></footer>
        </section>
      </main>
    </>
  )
}

export default App