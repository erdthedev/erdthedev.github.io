import { useMemo, useState } from 'react'
import { marked } from 'marked'

const nav = [['home','Beranda'],['about','Tentang Saya'],['portfolio','Portfolio'],['pendidikan','Pendidikan'],['pengalaman','Pengalaman'],['blog','Blog'],['contact','Kontak']]
const projects = [
  { title: 'MONTRA', category: 'Personal Finance', description: 'Aplikasi pencatatan keuangan pribadi untuk mengelola pemasukan, pengeluaran, anggaran, dan saldo akun.', stack: 'React · Supabase · Vercel', url: 'https://montra.my.id/' },
  { title: 'ERDIXO', category: 'Web Tools', description: 'Kumpulan alat online untuk membantu berbagai kebutuhan digital sehari-hari.', stack: 'React · Vite · Cloudflare Pages', url: 'https://erdixo.pages.dev/' },
  { title: 'LO Sales Management', category: 'Web Application', description: 'Sistem internal untuk mendukung pengelolaan dokumen dan administrasi penjualan.', stack: 'React · Supabase', url: '' },
]
const skills = [
  ['Programming & Web', 'PHP', 'Laravel', 'JavaScript', 'React', 'HTML & CSS'],
  ['Database & Platform', 'PostgreSQL', 'MySQL', 'Supabase', 'Git & GitHub'],
  ['Finance & Productivity', 'Mekari Jurnal', 'Microsoft Excel', 'Administrasi keuangan', 'Rekonsiliasi data'],
]
const certifications = ['PHP dan MySQL','Membangun Aplikasi Gen AI dengan Microsoft Azure','Gemini di Gmail','Belajar Penerapan Data Science dengan Microsoft Fabric','Laravel Framework']
const rawPosts = import.meta.glob('../content/blog/*.md', { eager: true, query: '?raw', import: 'default' })

function parsePost([path, raw]) {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)
  const metadata = {}
  if (match) {
    match[1].split('\n').forEach(line => {
      const split = line.match(/^([\w-]+):\s*(.*)$/)
      if (split) metadata[split[1]] = split[2].replace(/^['"]|['"]$/g, '')
    })
  }
  const body = match ? match[2] : raw
  const title = metadata.title || path.split('/').pop().replace(/\.md$/, '').replace(/[-_]/g, ' ')
  const excerpt = metadata.excerpt || body.replace(/^#+\s.*$/gm, '').replace(/[*_>`#]/g, '').trim().slice(0, 180)
  return { slug: path.split('/').pop().replace(/\.md$/, ''), title, date: metadata.date || '', category: metadata.category || 'Catatan', excerpt, html: marked.parse(body), body }
}

function IconLink(){ return <span aria-hidden="true">↗</span> }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePost, setActivePost] = useState(null)
  const posts = useMemo(() => Object.entries(rawPosts).map(parsePost).sort((a,b) => b.date.localeCompare(a.date)), [])
  const openPost = post => {
    setActivePost(post)
    window.location.hash = 'artikel-' + post.slug
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const closePost = () => {
    setActivePost(null)
    window.location.hash = 'blog'
  }
  return <>
    <header className="topbar"><div className="container nav-inner">
      <a href="#home" className="brand">erdinus<span>.</span></a>
      <button className="hamburger" aria-label="Buka menu" onClick={()=>setMenuOpen(!menuOpen)}><i/><i/><i/></button>
      <nav className={menuOpen?'nav-menu is-open':'nav-menu'}>{nav.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>{setMenuOpen(false);setActivePost(null)}}>{label}</a>)}</nav>
    </div></header>
    {activePost ? <main className="article-page"><div className="container article-container"><button className="back-link" onClick={closePost}>← Kembali ke Blog</button><p className="section-kicker">{activePost.category}{activePost.date ? ' · '+activePost.date : ''}</p><h1>{activePost.title}</h1><article className="markdown-body" dangerouslySetInnerHTML={{__html:activePost.html}} /></div></main> : <main>
      <section id="home" className="hero section"><div className="container hero-grid">
        <div className="hero-copy"><p className="kicker">Halo Semua 👋, Saya</p><h1><strong>Erdinus</strong></h1><h2>Informatics Graduate | IT &amp; Finance Administration</h2><p className="lead">Portofolio ini menampilkan perjalanan, pengalaman, dan proyek saya dalam bidang teknologi informasi serta administrasi keuangan.</p><a className="btn-primary" href="#contact">Hubungi Saya</a></div>
        <div className="hero-art"><div className="blob"/><div className="monogram">E<span>.</span></div><p>Terus belajar dan bertumbuh.</p></div>
      </div></section>
      <section id="about" className="section about-section"><div className="container two-col">
        <div><p className="section-kicker">Tentang Saya</p><h2 className="section-title">Informatics Graduate &amp; IT enthusiast.</h2>
          <p className="body-copy">Saya adalah lulusan Informatika yang memiliki pengalaman di bidang administrasi keuangan, operasional bisnis, dan pengembangan aplikasi web. Saya senang menggabungkan teknologi dan proses bisnis untuk membantu pekerjaan menjadi lebih efisien dan akurat.</p>
          <p className="body-copy">Memiliki keterampilan dalam PHP, Laravel, MySQL, PostgreSQL, JavaScript, Supabase, serta penggunaan Mekari Jurnal. Saya selalu terbuka untuk mempelajari hal baru, berkembang, dan berkontribusi dalam proyek yang bermakna di bidang IT maupun keuangan.</p>
        </div>
        <div className="about-side"><p className="section-kicker">Spesialisasi</p><h3>Teknologi dan proses bisnis</h3><ul><li>Pengembangan aplikasi berbasis web</li><li>Database dan pengelolaan data</li><li>Administrasi keuangan dan bisnis</li><li>Digitalisasi proses operasional</li></ul><a className="simple-link" href="https://github.com/erdthedev" target="_blank" rel="noreferrer">Kunjungi GitHub <IconLink/></a></div>
      </div></section>
      <section className="section skills-section"><div className="container"><div className="section-head"><div><p className="section-kicker">Keahlian</p><h2 className="section-title">Spesialisasi &amp; Tech Stack.</h2></div><p className="body-copy">Teknologi, platform, dan aplikasi yang saya gunakan dalam pekerjaan maupun proyek.</p></div>
        <div className="skill-grid">{skills.map((group,i)=><article className="skill-card" key={group[0]}><span className="skill-number">0{i+1}</span><h3>{group[0]}</h3><div className="skill-tags">{group.slice(1).map(x=><span key={x}>{x}</span>)}</div></article>)}</div>
      </div></section>
      <section id="portfolio" className="section portfolio-section"><div className="container"><p className="section-kicker">Portfolio</p><h2 className="section-title">Proyek yang pernah saya kerjakan.</h2><p className="body-copy portfolio-intro">Beberapa proyek personal dan pengembangan sistem yang menjadi bagian dari perjalanan saya di bidang teknologi.</p>
        <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.title}><div className={'project-visual visual-'+i}><span>{p.title.slice(0,2)}</span><small>{p.category}</small></div><div className="project-info"><p className="project-category">{p.category}</p><h3>{p.title}</h3><p>{p.description}</p><div className="project-stack">{p.stack}</div>{p.url?<a className="project-link" href={p.url} target="_blank" rel="noreferrer">Lihat Selengkapnya <IconLink/></a>:<span className="project-private">Proyek internal</span>}</div></article>)}</div>
      </div></section>
      <section id="pendidikan" className="section education-section"><div className="container"><p className="section-kicker">Pendidikan</p><h2 className="section-title">Riwayat pendidikan.</h2><div className="education-list">
        <article className="education-item"><span className="year">September 2021 — Agustus 2025</span><h3>Universitas Mercu Buana Yogyakarta</h3><p>Bachelor's Degree / Sarjana Komputer (S.Kom.)</p><p>Informatika</p></article>
        <article className="education-item"><span className="year">Juni 2018 — April 2020</span><h3>SMK GKPI 1 Pematangsiantar</h3><p>Vocational High School Diploma</p><p>Teknik Komputer dan Jaringan</p></article>
      </div></div></section>
      <section id="pengalaman" className="section experience-section"><div className="container"><p className="section-kicker">Pengalaman</p><h2 className="section-title">Pengalaman kerja.</h2><div className="timeline">
        <article className="timeline-item"><span className="year">Maret 2021 — Sekarang</span><div><h3>Finance Administrator</h3><h4>Lingkar Organik · Sleman, Yogyakarta</h4><ul><li>Mengelola administrasi penjualan, termasuk sales order, dokumen pengiriman, ongkos kirim, faktur, dan verifikasi uang muka.</li><li>Menggunakan Mekari Jurnal untuk mendukung administrasi akuntansi dan menjaga akurasi pencatatan transaksi.</li><li>Menyusun laporan penjualan serta memvalidasi data keuangan.</li><li>Membantu administrasi perpajakan, termasuk penyiapan dan dokumentasi Faktur Pajak Keluaran.</li><li>Mendukung operasional melalui pengelolaan data, pelaporan, dan perangkat digital.</li></ul></div></article>
        <article className="timeline-item"><span className="year">Juli 2019 — Juli 2019</span><div><h3>Computer Technician</h3><h4>LKP Teknosmart Computer Course · Pematangsiantar</h4><ul><li>Melakukan instalasi ulang sistem operasi pada komputer desktop dan laptop.</li><li>Menginstal serta mengonfigurasi perangkat lunak dan aplikasi.</li><li>Membantu troubleshooting dan pemeliharaan komputer dasar.</li></ul></div></article>
        <article className="timeline-item"><span className="year">April 2018 — April 2018</span><div><h3>Computer Technician</h3><h4>Primekom · Pematangsiantar</h4><ul><li>Melakukan pemeliharaan komputer serta troubleshooting hardware dan software.</li><li>Menginstal sistem operasi, perangkat lunak, dan aplikasi pendukung.</li><li>Mendiagnosis dan menyelesaikan masalah umum pada komputer.</li></ul></div></article>
      </div></div></section>
      <section className="section certification-section"><div className="container two-col"><div><p className="section-kicker">Sertifikasi</p><h2 className="section-title">Pelatihan &amp; sertifikasi.</h2><p className="body-copy">Beberapa materi dan program pembelajaran yang pernah saya ikuti.</p></div><ul className="cert-list">{certifications.map(item=><li key={item}>{item}</li>)}</ul></div></section>
      <section id="blog" className="section blog-section"><div className="container"><p className="section-kicker">Blog</p><h2 className="section-title">Tulisan dan catatan.</h2><p className="body-copy portfolio-intro">Catatan seputar teknologi, pengalaman, dan hal-hal yang sedang saya pelajari.</p>
        {posts.length ? <div className="blog-grid">{posts.map(post=><article className="blog-card" key={post.slug}><p className="project-category">{post.category}{post.date ? ' · '+post.date : ''}</p><h3>{post.title}</h3><p>{post.excerpt}{post.excerpt.length>=180?'…':''}</p><button className="project-link" onClick={()=>openPost(post)}>Baca Selengkapnya <IconLink/></button></article>)}</div> : <div className="blog-empty"><span>✳</span><div><h3>Belum ada tulisan.</h3><p>Artikel baru akan muncul otomatis di sini setelah file Markdown ditambahkan ke folder <code>content/blog</code>.</p></div></div>}
      </div></section>
      <section id="contact" className="section contact-section"><div className="container contact-inner"><p className="section-kicker">Kontak</p><h2 className="section-title">Mari terkoneksi.</h2><p className="body-copy">Saya terbuka untuk kolaborasi, diskusi proyek, dan peluang profesional.</p><div className="contact-details"><a href="mailto:erdinushutahean19@gmail.com">erdinushutahean19@gmail.com</a><a href="tel:+6281215305799">0812 1530 5799</a><span>Sleman, Yogyakarta, Indonesia</span></div><div className="social-links"><a href="https://github.com/erdthedev" target="_blank" rel="noreferrer">GitHub <IconLink/></a><a href="https://www.linkedin.com/in/erdinus-6b4a312a4/" target="_blank" rel="noreferrer">LinkedIn <IconLink/></a><a href="https://montra.my.id/" target="_blank" rel="noreferrer">Personal Website <IconLink/></a></div><footer><a href="#home" className="brand">erdinus<span>.</span></a><p>© {new Date().getFullYear()} Erdinus. Dibuat dengan semangat belajar.</p><a href="#home">Kembali ke atas ↑</a></footer></div></section>
    </main>}
  </>
}
