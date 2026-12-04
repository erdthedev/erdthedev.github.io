import { useState } from 'react'

const projects = [
  { title: 'ERDIXO', category: 'Web Tools', description: 'Kumpulan alat online yang dirancang untuk membantu berbagai kebutuhan digital sehari-hari.', stack: 'React · Vite · Cloudflare Pages', url: 'https://erdixo.pages.dev/' },
  { title: 'MONTRA', category: 'Personal Finance', description: 'Aplikasi pencatatan keuangan pribadi untuk mengelola pemasukan, pengeluaran, anggaran, dan saldo akun.', stack: 'React · Supabase · Vercel', url: 'https://montra.my.id/' },
  { title: 'LO Sales Management', category: 'Internal Web Application', description: 'Pengembangan sistem untuk mendukung pengelolaan dokumen dan proses administrasi penjualan.', stack: 'React · Supabase', url: '' },
]
const skills = [
  ['Backend & Web', 'PHP', 'Laravel', 'JavaScript', 'React', 'HTML & CSS'],
  ['Database & Tools', 'MySQL', 'Supabase', 'Git & GitHub', 'Cloudflare'],
  ['Administrasi', 'Mekari Jurnal', 'Microsoft Excel', 'Administrasi keuangan', 'Rekonsiliasi data'],
]
const nav = [['home','Beranda'],['about','Tentang Saya'],['portfolio','Portfolio'],['pendidikan','Pendidikan'],['pengalaman','Pengalaman'],['blog','Blog'],['contact','Kontak']]
function IconLink(){return <span aria-hidden="true">↗</span>}
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <header className="topbar"><div className="container nav-inner">
      <a href="#home" className="brand">erdinus<span>.</span></a>
      <button className="hamburger" aria-label="Buka menu" onClick={()=>setMenuOpen(!menuOpen)}><i/><i/><i/></button>
      <nav className={menuOpen?'nav-menu is-open':'nav-menu'}>{nav.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
    </div></header>
    <main>
      <section id="home" className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="kicker">Halo, selamat datang 👋</p>
            <h1>Saya <strong>Erdinus</strong></h1>
            <h2>Informatics Graduate · IT & Finance Administration</h2>
            <p className="lead">Saya tertarik pada teknologi informasi, pengembangan aplikasi web, dan pengelolaan administrasi keuangan.</p>
            <a className="btn-primary" href="#contact">Hubungi Saya</a>
          </div>
          <div className="hero-art"><div className="blob"/><div className="monogram">E<span>.</span></div><p>Terus belajar, mencoba, dan berkembang.</p></div>
        </div>
      </section>
      <section id="about" className="section about-section"><div className="container two-col">
        <div><p className="section-kicker">Tentang Saya</p><h2 className="section-title">Informatika dan administrasi keuangan.</h2>
          <p className="body-copy">Saya merupakan lulusan Informatika dari Universitas Mercu Buana Yogyakarta. Saya memiliki ketertarikan pada pengembangan teknologi dan bagaimana sistem informasi dapat membantu pekerjaan menjadi lebih teratur dan efisien.</p>
          <p className="body-copy">Saat ini saya bekerja di bidang administrasi akuntansi, keuangan, dan dukungan TI. Keseharian saya mencakup pengelolaan data, dokumen penjualan, pencatatan keuangan, serta penggunaan aplikasi dan perangkat kerja digital.</p>
        </div>
        <div className="about-side"><p className="section-kicker">Fokus Saya</p><h3>Hal yang ingin terus saya kembangkan</h3><ul><li>Pengembangan aplikasi berbasis web</li><li>Pengelolaan dan analisis data</li><li>Administrasi serta proses keuangan</li><li>Solusi digital untuk kebutuhan operasional</li></ul><a className="simple-link" href="https://github.com/erdthedev" target="_blank" rel="noreferrer">Kunjungi GitHub <IconLink/></a></div>
      </div></section>
      <section className="section skills-section"><div className="container"><div className="section-head"><div><p className="section-kicker">Keahlian</p><h2 className="section-title">Tools yang pernah saya gunakan.</h2></div><p className="body-copy">Beberapa teknologi dan aplikasi yang saya gunakan dalam pekerjaan maupun proyek pribadi.</p></div>
        <div className="skill-grid">{skills.map((group,i)=><article className="skill-card" key={group[0]}><span className="skill-number">0{i+1}</span><h3>{group[0]}</h3><div className="skill-tags">{group.slice(1).map(x=><span key={x}>{x}</span>)}</div></article>)}</div>
      </div></section>
      <section id="portfolio" className="section portfolio-section"><div className="container"><p className="section-kicker">Portfolio</p><h2 className="section-title">Proyek dan hal yang pernah saya kerjakan.</h2><p className="body-copy portfolio-intro">Berikut beberapa proyek yang saya kembangkan sebagai bagian dari proses belajar dan eksplorasi.</p>
        <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.title}><div className={'project-visual visual-'+i}><span>{p.title.slice(0,2)}</span><small>{p.category}</small></div><div className="project-info"><p className="project-category">{p.category}</p><h3>{p.title}</h3><p>{p.description}</p><div className="project-stack">{p.stack}</div>{p.url?<a className="project-link" href={p.url} target="_blank" rel="noreferrer">Kunjungi proyek <IconLink/></a>:<span className="project-private">Proyek internal</span>}</div></article>)}</div>
      </div></section>
      <section id="pendidikan" className="section education-section"><div className="container two-col"><div><p className="section-kicker">Pendidikan</p><h2 className="section-title">Riwayat pendidikan.</h2></div><article className="education-item"><span className="year">2020 — 2025</span><h3>Universitas Mercu Buana Yogyakarta</h3><p>Sarjana Komputer (S.Kom.)</p><p>Program Studi Informatika</p></article></div></section>
      <section id="pengalaman" className="section experience-section"><div className="container"><p className="section-kicker">Pengalaman</p><h2 className="section-title">Pengalaman kerja.</h2><div className="timeline">
        <article className="timeline-item"><span className="year">Maret 2025 — Sekarang</span><div><h3>Admin Akuntansi / Staf Keuangan dan Dukungan TI</h3><h4>PT Lingkar Organik Indonesia · Divisi Keuangan</h4><p>Mendukung administrasi keuangan, pengelolaan dokumen penjualan, rekap dan validasi data, serta kebutuhan teknologi informasi operasional.</p></div></article>
        <article className="timeline-item"><span className="year">Maret 2021 — Maret 2023</span><div><h3>Staf Packing House</h3><h4>Operasional</h4><p>Terlibat dalam proses persiapan, pengemasan, dan penanganan produk dalam kegiatan operasional harian.</p></div></article>
      </div></div></section>
      <section id="blog" className="section blog-section"><div className="container"><p className="section-kicker">Blog</p><h2 className="section-title">Catatan dan tulisan.</h2><div className="blog-empty"><span>✳</span><div><h3>Ruang untuk berbagi hal yang sedang dipelajari.</h3><p>Bagian ini akan berisi catatan, pengalaman, dan hal-hal menarik seputar teknologi maupun kehidupan sehari-hari.</p></div></div></div></section>
      <section id="contact" className="section contact-section"><div className="container contact-inner"><p className="section-kicker">Kontak</p><h2 className="section-title">Mari terhubung.</h2><p className="body-copy">Terbuka untuk diskusi, berbagi pengalaman, dan kesempatan profesional.</p><div className="social-links"><a href="https://github.com/erdthedev" target="_blank" rel="noreferrer">GitHub <IconLink/></a><a href="https://www.linkedin.com/in/erdinus-6b4a312a4/" target="_blank" rel="noreferrer">LinkedIn <IconLink/></a></div><footer><a href="#home" className="brand">erdinus<span>.</span></a><p>© {new Date().getFullYear()} Erdinus. Dibuat dengan semangat belajar.</p><a href="#home">Kembali ke atas ↑</a></footer></div></section>
    </main>
  </>
}