import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
    { path: '/', label: 'Beranda' },
    { path: '/katalog', label: 'Katalog' },
    { path: '/order', label: 'Order' },
    { path: '/about', label: 'Tentang' },
    { path: '/contact', label: 'Kontak' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const { pathname } = useLocation()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        setMenuOpen(false)
    }, [pathname])

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    return (
        <>
            <nav className={`navbar ${scrolled ? 'navbar-solid' : 'navbar-transparent'}`}>
                <div className="navbar-inner">
                    <Link to="/" className="nav-logo">
                        Rafa<span>Konveksi</span>
                    </Link>
                    <div className="nav-links">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`nav-link${pathname === item.path ? ' active' : ''}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <a href="https://wa.me/6281234567890" target="_blank" rel="noopener" className="nav-cta">
                            <i className="fab fa-whatsapp" /> Hubungi Kami
                        </a>
                    </div>
                    <button
                        className={`hamburger${menuOpen ? ' open' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Menu"
                    >
                        <span /><span /><span />
                    </button>
                </div>
            </nav>

            <div className={`mobile-overlay${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(false)} />
            <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`mobile-link${pathname === item.path ? ' active' : ''}`}
                    >
                        {item.label}
                    </Link>
                ))}
                <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener"
                    className="btn btn-primary"
                >
                    <i className="fab fa-whatsapp" /> Hubungi Kami
                </a>
            </div>
        </>
    )
}