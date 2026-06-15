import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <div className="footer-brand-name">
                            Rafa<span>Konveksi</span>
                        </div>
                        <p className="footer-brand-desc">
                            Mitra terpercaya untuk kebutuhan produksi baju custom Anda.
                            Kualitas premium, harga bersaing, dan pengerjaan tepat waktu.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="footer-social" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                            <a href="#" className="footer-social" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                            <a href="#" className="footer-social" aria-label="TikTok"><i className="fab fa-tiktok" /></a>
                            <a href="https://wa.me/6281234567890" className="footer-social" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="footer-col-title">Navigasi</h4>
                        <Link to="/" className="footer-link">Beranda</Link>
                        <Link to="/katalog" className="footer-link">Katalog</Link>
                        <Link to="/order" className="footer-link">Order</Link>
                        <Link to="/about" className="footer-link">Tentang Kami</Link>
                        <Link to="/contact" className="footer-link">Kontak</Link>
                    </div>

                    <div>
                        <h4 className="footer-col-title">Layanan</h4>
                        <Link to="/katalog" className="footer-link">Kaos Custom</Link>
                        <Link to="/katalog" className="footer-link">Hoodie & Sweater</Link>
                        <Link to="/katalog" className="footer-link">Polo Shirt</Link>
                        <Link to="/katalog" className="footer-link">Jaket</Link>
                        <Link to="/katalog" className="footer-link">Seragam</Link>
                    </div>

                    <div>
                        <h4 className="footer-col-title">Kontak</h4>
                        <p className="footer-link">Jl. Industri No. 45, Bandung</p>
                        <a href="https://wa.me/6281234567890" className="footer-link">+62 812-3456-7890</a>
                        <a href="mailto:info@rafakonveksi.com" className="footer-link">info@rafakonveksi.com</a>
                        <p className="footer-link" style={{ marginTop: 8, color: 'rgba(255,255,255,0.3)' }}>
                            Senin - Sabtu<br />08:00 - 17:00 WIB
                        </p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>&copy; 2025 Rafa Konveksi. Seluruh hak cipta dilindungi.</span>
                    <span>
                        Dibuat dengan <i className="fas fa-heart" style={{ color: 'var(--accent)', fontSize: 11 }} /> di Bandung
                    </span>
                </div>
            </div>
        </footer>
    )
}