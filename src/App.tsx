import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Katalog from './pages/Katalog'
import Order from './pages/Order'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './admin/Login'
import Dashboard from './admin/Dashboard'

export default function App() {
    const { pathname } = useLocation()
    const isAdmin = pathname.startsWith('/admin')

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [pathname])

    // Re-attach scroll observer after route change
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                    }
                })
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        )
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
            observer.observe(el)
        })
        return () => observer.disconnect()
    }, [pathname])

    if (isAdmin) {
        return (
            <Routes>
                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin/dashboard" element={<Dashboard />} />
            </Routes>
        )
    }

    return (
        <>
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/katalog" element={<Katalog />} />
                    <Route path="/order" element={<Order />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </main>
            <Footer />
        </>
    )
}