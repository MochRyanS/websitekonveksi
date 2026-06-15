import ScrollReveal from '../components/ScrollReveal'

export default function About() {
    return (
        <>
            <section className="about-hero">
                <div className="about-hero-bg">
                    <img src="https://picsum.photos/seed/about-hero-factory/1920/500" alt="" />
                </div>
                <div className="about-hero-overlay" />
                <div className="about-hero-content">
                    <h1 className="about-hero-title">Tentang <span className="accent-text">Rafa Konveksi</span></h1>
                    <p className="about-hero-subtitle">Mengenal lebih dekat mitra produksi baju terpercaya Anda</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="about-content">
                        <ScrollReveal className="reveal-left">
                            <div className="about-img-wrap">
                                <img src="https://picsum.photos/seed/about-workshop/800/600" alt="Workshop Rafa Konveksi" />
                                <div className="about-img-badge">
                                    8+
                                    <small>Tahun Pengalaman</small>
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal className="reveal-right">
                            <div className="about-text">
                                <h2>Cerita di Balik <span className="accent-text">Rafa Konveksi</span></h2>
                                <p>
                                    Rafa Konveksi didirikan pada tahun 2017 di kota Bandung, jantung industri garmen Indonesia.
                                    Bermula dari workshop kecil dengan 5 mesin jahit dan 3 tenaga kerja, kami terus bertumbuh
                                    berkat kepercayaan pelanggan yang terus meningkat.
                                </p>
                                <p>
                                    Saat ini, Rafa Konveksi telah memiliki workshop seluas 800m² dengan lebih dari 30 mesin
                                    produksi dan 50 tenaga kerja terlatih. Kami telah memproduksi lebih dari 50.000 potong
                                    pakaian untuk ratusan pelanggan dari berbagai sektor.
                                </p>
                                <p>
                                    Filosofi kami sederhana: menghasilkan produk berkualitas tinggi dengan harga yang adil,
                                    dikerjakan oleh orang-orang yang bangga dengan pekerjaannya.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <section className="section section-warm">
                <div className="container">
                    <div className="about-content" style={{ gap: 48 }}>
                        <ScrollReveal className="reveal-left">
                            <div className="about-text">
                                <h2>Visi <span className="accent-text">& Misi</span></h2>
                                <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>
                                    Visi
                                </p>
                                <p>
                                    Menjadi konveksi terdepan di Indonesia yang dikenal karena kualitas, inovasi, dan
                                    kepuasan pelanggan dalam setiap produk yang dihasilkan.
                                </p>
                                <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8, marginTop: 20 }}>
                                    Misi
                                </p>
                                <ul style={{ paddingLeft: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    {[
                                        'Menjaga standar kualitas tinggi di setiap lini produksi',
                                        'Menggunakan bahan baku terbaik dari supplier terpercaya',
                                        'Memberikan pelayanan konsultasi yang responsif dan profesional',
                                        'Terus berinovasi dalam teknik produksi dan desain',
                                        'Membangun hubungan jangka panjang dengan setiap pelanggan',
                                    ].map((item, i) => (
                                        <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-light)' }}>
                                            <i className="fas fa-check-circle" style={{ color: 'var(--accent)', marginTop: 3, flexShrink: 0 }} />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal className="reveal-right">
                            <div className="about-img-wrap">
                                <img src="https://picsum.photos/seed/about-team-working/800/600" alt="Tim Rafa Konveksi" />
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <ScrollReveal>
                            <h2 className="section-title">Nilai-Nilai <span className="accent-text">Kami</span></h2>
                        </ScrollReveal>
                        <ScrollReveal delay={1}>
                            <p className="section-subtitle">
                                Prinsip yang menjadi fondasi dalam setiap aktivitas bisnis kami.
                            </p>
                        </ScrollReveal>
                    </div>
                    <div className="about-values" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                        {[
                            { icon: 'fa-gem', title: 'Kualitas', desc: 'Tidak pernah berkompromi dengan standar kualitas produk' },
                            { icon: 'fa-handshake', title: 'Kepercayaan', desc: 'Menjaga amanah pelanggan sebagai prioritas utama' },
                            { icon: 'fa-lightbulb', title: 'Inovasi', desc: 'Selalu mencari cara baru yang lebih baik dan efisien' },
                            { icon: 'fa-users', title: 'Kolaborasi', desc: 'Bekerja sama sebagai tim untuk hasil terbaik' },
                        ].map((item, i) => (
                            <ScrollReveal key={i} delay={i + 1}>
                                <div className="about-value">
                                    <div className="about-value-icon">
                                        <i className={`fas ${item.icon}`} />
                                    </div>
                                    <div className="about-value-text">
                                        <h4>{item.title}</h4>
                                        <p>{item.desc}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-bg">
                    <img src="https://picsum.photos/seed/about-cta-bg/1920/600" alt="" />
                </div>
                <div className="cta-overlay" />
                <div className="container">
                    <div className="cta-content">
                        <ScrollReveal>
                            <h2 className="cta-title">Tertarik Bekerja Sama?</h2>
                        </ScrollReveal>
                        <ScrollReveal delay={1}>
                            <p className="cta-desc">
                                Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal delay={2}>
                            <a
                                href="https://wa.me/6281234567890?text=Halo%20Rafa%20Konveksi%2C%20saya%20tertarik%20untuk%20bekerja%20sama."
                                target="_blank"
                                rel="noopener"
                                className="btn btn-primary btn-lg"
                            >
                                <i className="fab fa-whatsapp" /> Hubungi via WhatsApp
                            </a>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    )
}