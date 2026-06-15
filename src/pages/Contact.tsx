import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'

const contactInfo = [
    {
        icon: 'fa-map-marker-alt',
        title: 'Alamat Workshop',
        text: 'Jl. Industri No. 45, Kelurahan Cibadak,\nKecamatan Astanaanyar, Bandung 40241',
    },
    {
        icon: 'fa-phone',
        title: 'WhatsApp',
        text: '+62 812-3456-7890',
        link: 'https://wa.me/6281234567890',
    },
    {
        icon: 'fa-envelope',
        title: 'Email',
        text: 'info@rafakonveksi.com',
        link: 'mailto:info@rafakonveksi.com',
    },
    {
        icon: 'fa-clock',
        title: 'Jam Operasional',
        text: 'Senin - Sabtu, 08:00 - 17:00 WIB',
    },
]

export default function Contact() {
    const [formName, setFormName] = useState('')
    const [formEmail, setFormEmail] = useState('')
    const [formSubject, setFormSubject] = useState('')
    const [formMessage, setFormMessage] = useState('')
    const [sent, setSent] = useState(false)

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const msg = `Halo Rafa Konveksi,\n\nNama: ${formName}\nEmail: ${formEmail}\n\n${formMessage}`
        window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank')
        setSent(true)
        setTimeout(() => setSent(false), 4000)
    }

    return (
        <>
            <section className="page-hero">
                <div className="page-hero-bg">
                    <img src="https://picsum.photos/seed/contact-hero-bg/1920/400" alt="" />
                </div>
                <div className="page-hero-content">
                    <h1 className="page-hero-title">Hubungi <span className="accent-text">Kami</span></h1>
                    <p className="page-hero-subtitle">Kami siap membantu menjawab pertanyaan Anda</p>
                    <div className="breadcrumb">
                        <a href="/">Beranda</a>
                        <span className="sep">/</span>
                        <span>Kontak</span>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-layout">
                        <ScrollReveal className="reveal-left">
                            <div>
                                <h2 className="section-title" style={{ marginBottom: 8 }}>
                                    Informasi <span className="accent-text">Kontak</span>
                                </h2>
                                <p style={{ fontSize: 15, color: 'var(--text-light)', marginBottom: 28 }}>
                                    Silakan hubungi kami melalui salah satu channel di bawah ini, atau isi form di samping untuk mengirim pesan langsung.
                                </p>

                                <div className="contact-info-cards">
                                    {contactInfo.map((item, i) => (
                                        <div key={i} className="contact-info-card">
                                            <div className="contact-info-icon">
                                                <i className={`fas ${item.icon}`} />
                                            </div>
                                            <div className="contact-info-text">
                                                <h4>{item.title}</h4>
                                                {item.link ? (
                                                    <a href={item.link} target={item.link.startsWith('http') ? '_blank' : undefined} rel="noopener" style={{ color: 'var(--text-light)' }}>
                                                        {item.text}
                                                    </a>
                                                ) : (
                                                    <p style={{ whiteSpace: 'pre-line' }}>{item.text}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="contact-map">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.2!2d107.6!3d-6.93!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTUnNDguMCJTIDEwN8KwMzYnMDAuMCJF!5e0!3m2!1sid!2sid!4v1700000000000"
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Lokasi Rafa Konveksi"
                                    />
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal className="reveal-right">
                            <div className="contact-form-card">
                                <h3>Kirim Pesan</h3>
                                <p>Isi form di bawah dan pesan Anda akan dikirim via WhatsApp</p>

                                <form onSubmit={handleContactSubmit} noValidate>
                                    <div className="form-group">
                                        <label className="form-label">Nama Lengkap <span className="required">*</span></label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="Masukkan nama Anda"
                                            value={formName}
                                            onChange={(e) => setFormName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email <span className="required">*</span></label>
                                        <input
                                            type="email"
                                            className="form-input"
                                            placeholder="email@contoh.com"
                                            value={formEmail}
                                            onChange={(e) => setFormEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Subjek</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="Perihal pesan Anda"
                                            value={formSubject}
                                            onChange={(e) => setFormSubject(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Pesan <span className="required">*</span></label>
                                        <textarea
                                            className="form-textarea"
                                            placeholder="Tulis pesan Anda di sini..."
                                            value={formMessage}
                                            onChange={(e) => setFormMessage(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                                        <i className="fab fa-whatsapp" /> Kirim via WhatsApp
                                    </button>
                                    {sent && (
                                        <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--success)' }}>
                                            <i className="fas fa-check-circle" /> Pesan berhasil dikirim!
                                        </p>
                                    )}
                                </form>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    )
}