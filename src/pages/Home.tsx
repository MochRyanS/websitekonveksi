import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import TestimonialCard from '../components/TestimonialCard'

const advantages = [
    {
        icon: 'fa-tag',
        title: 'Harga Terjangkau',
        desc: 'Harga kompetitif langsung dari pabrik tanpa perantara. Semakin banyak pesanan, semakin hemat.',
    },
    {
        icon: 'fa-bolt',
        title: 'Produksi Cepat',
        desc: 'Proses produksi 7-14 hari kerja. Tepat waktu sesuai deadline yang disepakati.',
    },
    {
        icon: 'fa-gem',
        title: 'Kualitas Premium',
        desc: 'Quality control ketat di setiap tahap produksi. Jahitan rapi, sablon awet, bahan nyaman.',
    },
    {
        icon: 'fa-headset',
        title: 'Layanan Konsultasi',
        desc: 'Tim profesional siap membantu dari desain hingga finishing. Gratis konsultasi awal.',
    },
]

const services = [
    { name: 'Kaos', price: 'Mulai Rp 35.000', image: 'https://i.pinimg.com/736x/21/fc/62/21fc62811784ac25aa53bf77fea90aa6.jpg' },
    { name: 'Hoodie', price: 'Mulai Rp 85.000', image: 'https://i.pinimg.com/1200x/3e/9d/25/3e9d2593c8cd5c6cbcebfabd496740f8.jpg' },
    { name: 'Polo Shirt', price: 'Mulai Rp 55.000', image: 'https://i.pinimg.com/1200x/59/fd/42/59fd42aa3c730e2a5b1e8cc7802998d1.jpg' },
    { name: 'Jaket', price: 'Mulai Rp 95.000', image: 'https://i.pinimg.com/1200x/b2/70/e9/b270e93827d8fcb612e2c1cc6219eb06.jpg' },
]

const testimonials = [
    {
        name: 'Ahmad Rizky',
        role: 'Founder, Komunitas Runners ID',
        text: 'Sudah 3 kali order kaos event di Rafa Konveksi dan selalu puas. Jahitan rapi, sablon tidak pecah setelah dic berkali-kali. Recommended!',
        avatar: 'https://picsum.photos/seed/testi-ahmad/100/100',
        stars: 5,
    },
    {
        name: 'Fitri',
        role: 'HR Manager, PT Maju Sejahtera',
        text: 'Seragam kantor kami dibuat di sini. Prosesnya sangat profesional dari awal sampai akhir. Karyawan sangat puas dengan kenyamanan bahannya.',
        avatar: 'https://picsum.photos/seed/testi-siti/100/100',
        stars: 5,
    },
    {
        name: 'Zaki S',
        role: 'Ketua Panitia, Festival Seni 2024',
        text: 'Order 2000pcs kaos festival dengan deadline 2 minggu. Hasilnya luar biasa, tepat waktu dan kualitas di atas ekspektasi. Terima kasih Rafa!',
        avatar: 'https://picsum.photos/seed/testi-budi/100/100',
        stars: 5,
    },
]

export default function Home() {
    return (
        <>
            {/* HERO */}
            <section className="hero">
                <div className="hero-bg">
                    <img src="https://picsum.photos/seed/conveksi-factory-hero/1920/1080" alt="" />
                </div>
                <div className="hero-overlay" />
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <i className="fas fa-circle" style={{ fontSize: 6 }} />
                            Dipercaya 500+ Pelanggan
                        </div>
                        <h1 className="hero-title">
                            Jasa Konveksi<br />
                            Profesional &amp; <span className="accent-text">Terpercaya</span>
                        </h1>
                        <p className="hero-desc">
                            Solusi lengkap untuk produksi baju custom bisnis Anda.
                            Kaos, hoodie, polo, jaket, hingga seragam — dikerjakan oleh tim berpengalaman dengan standar kualitas tinggi.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/order" className="btn btn-primary btn-lg">
                                Pesan Sekarang <i className="fas fa-arrow-right" style={{ fontSize: 14 }} />
                            </Link>
                            <Link to="/katalog" className="btn btn-outline-light btn-lg">
                                Lihat Katalog
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="hero-scroll">
                    <span>Scroll</span>
                    <div className="hero-scroll-line" />
                </div>
            </section>

            {/* KEUNGGULAN */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <ScrollReveal>
                            <h2 className="section-title">Mengapa Memilih <span className="accent-text">Rafa Konveksi</span>?</h2>
                        </ScrollReveal>
                        <ScrollReveal delay={1}>
                            <p className="section-subtitle">
                                Kami menggabungkan pengalaman bertahun-tahun dengan teknologi modern untuk menghasilkan produk berkualitas tinggi.
                            </p>
                        </ScrollReveal>
                    </div>
                    <div className="advantages-grid">
                        {advantages.map((item, i) => (
                            <ScrollReveal key={i} delay={i + 1}>
                                <div className="advantage-card">
                                    <div className="advantage-icon">
                                        <i className={`fas ${item.icon}`} />
                                    </div>
                                    <h3 className="advantage-title">{item.title}</h3>
                                    <p className="advantage-desc">{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* LAYANAN */}
            <section className="section section-dark">
                <div className="container">
                    <div className="section-header">
                        <ScrollReveal>
                            <h2 className="section-title">Layanan Produksi Kami</h2>
                        </ScrollReveal>
                        <ScrollReveal delay={1}>
                            <p className="section-subtitle">
                                Berbagai jenis pakaian custom yang bisa kami produksi sesuai kebutuhan Anda.
                            </p>
                        </ScrollReveal>
                    </div>
                    <div className="services-grid">
                        {services.map((item, i) => (
                            <ScrollReveal key={i} delay={i + 1}>
                                <div className="service-card">
                                    <img src={item.image} alt={item.name} className="service-card-img" loading="lazy" />
                                    <div className="service-card-overlay">
                                        <h3 className="service-card-name">{item.name}</h3>
                                        <span className="service-card-price">{item.price}</span>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: 48 }}>
                        <ScrollReveal>
                            <Link to="/katalog" className="btn btn-outline-light">
                                Lihat Semua Produk <i className="fas fa-arrow-right" style={{ fontSize: 13 }} />
                            </Link>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* TESTIMONI */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <ScrollReveal>
                            <h2 className="section-title">Apa Kata <span className="accent-text">Pelanggan Kami</span></h2>
                        </ScrollReveal>
                        <ScrollReveal delay={1}>
                            <p className="section-subtitle">
                                Kepuasan pelanggan adalah prioritas utama kami. Berikut testimoni dari mereka yang sudah bekerja sama dengan Rafa Konveksi.
                            </p>
                        </ScrollReveal>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((item, i) => (
                            <ScrollReveal key={i} delay={i + 1}>
                                <TestimonialCard {...item} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-section">
                <div className="cta-bg">
                    <img src="https://picsum.photos/seed/cta-conveksi-bg/1920/600" alt="" />
                </div>
                <div className="cta-overlay" />
                <div className="container">
                    <div className="cta-content">
                        <ScrollReveal>
                            <h2 className="cta-title">Siap Memulai Produksi Baju Anda?</h2>
                        </ScrollReveal>
                        <ScrollReveal delay={1}>
                            <p className="cta-desc">
                                Konsultasikan kebutuhan Anda sekarang. Tim kami siap membantu dari desain hingga produksi selesai.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal delay={2}>
                            <div className="cta-buttons">
                                <a
                                    href="https://wa.me/6281234567890?text=Halo%20Rafa%20Konveksi%2C%20saya%20ingin%20konsultasi%20tentang%20pesanan%20baju."
                                    target="_blank"
                                    rel="noopener"
                                    className="btn btn-primary btn-lg"
                                >
                                    <i className="fab fa-whatsapp" /> Chat WhatsApp
                                </a>
                                <Link to="/order" className="btn btn-outline-light btn-lg">
                                    Order Online
                                </Link>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    )
}