import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ADMIN_EMAIL = 'admin@rafakonveksi.com'
const ADMIN_PASS = 'rafa2024'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    if (localStorage.getItem('rafa_admin') === 'true') {
        navigate('/admin/dashboard', { replace: true })
        return null
    }

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (!email || !password) {
            setError('Email dan password wajib diisi')
            return
        }

        if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
            localStorage.setItem('rafa_admin', 'true')
            navigate('/admin/dashboard', { replace: true })
        } else {
            setError('Email atau password salah. Silakan coba lagi.')
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-logo">
                    Rafa<span>Konveksi</span>
                </div>
                <p className="login-subtitle">Masuk ke panel admin</p>

                <div className={`login-error${error ? ' show' : ''}`}>
                    <i className="fas fa-exclamation-circle" />
                    {error}
                </div>

                <form onSubmit={handleLogin} noValidate>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="admin@rafakonveksi.com"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError('') }}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            placeholder="Masukkan password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError('') }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}>
                        Masuk
                    </button>
                </form>

                <div className="login-divider">atau</div>

                <button
                    className="btn btn-outline btn-lg"
                    style={{ width: '100%' }}
                    onClick={() => {
                        setEmail(ADMIN_EMAIL)
                        setPassword(ADMIN_PASS)
                    }}
                >
                    <i className="fas fa-magic" /> Demo Login
                </button>

                <div className="login-back">
                    <a href="/">Kembali ke website</a>
                </div>
            </div>
        </div>
    )
}