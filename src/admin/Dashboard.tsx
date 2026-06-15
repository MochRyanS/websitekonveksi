import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

interface OrderItem {
    id: number
    name: string
    whatsapp: string
    product: string
    material: string
    size: string
    quantity: number
    total: number
    status: 'new' | 'processing' | 'done'
    date: string
}

interface ProductItem {
    id: number
    name: string
    category: string
    basePrice: number
    image: string
}

const formatRp = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

const initialOrders: OrderItem[] = [
    { id: 1, name: 'Ahmad Rizky', whatsapp: '081234567890', product: 'Kaos Cotton Combed 30s', material: 'Standar', size: 'L', quantity: 200, total: 6650000, status: 'new', date: '2025-01-15' },
    { id: 2, name: 'Siti Nurhaliza', whatsapp: '082345678901', product: 'Hoodie Fleece Premium', material: 'Premium', size: 'XL', quantity: 100, total: 9520000, status: 'processing', date: '2025-01-14' },
    { id: 3, name: 'Budi Santoso', whatsapp: '083456789012', product: 'Polo Shirt Lacoste', material: 'Standar', size: 'M', quantity: 500, total: 23375000, status: 'done', date: '2025-01-10' },
    { id: 4, name: 'Dewi Lestari', whatsapp: '084567890123', product: 'Jaket Parasut', material: 'Import', size: 'L', quantity: 150, total: 15225000, status: 'new', date: '2025-01-15' },
    { id: 5, name: 'Rudi Hermawan', whatsapp: '085678901234', product: 'Kaos Polyester Dryfit', material: 'Standar', size: 'XL', quantity: 300, total: 11400000, status: 'processing', date: '2025-01-13' },
]

const initialProducts: ProductItem[] = [
    { id: 1, name: 'Kaos Cotton Combed 30s', category: 'Kaos', basePrice: 35000, image: 'https://picsum.photos/seed/adm-kaos1/200/200' },
    { id: 2, name: 'Kaos Polyester Dryfit', category: 'Kaos', basePrice: 40000, image: 'https://picsum.photos/seed/adm-kaos2/200/200' },
    { id: 3, name: 'Hoodie Fleece Premium', category: 'Hoodie', basePrice: 85000, image: 'https://picsum.photos/seed/adm-hoodie1/200/200' },
    { id: 4, name: 'Hoodie Terry', category: 'Hoodie', basePrice: 90000, image: 'https://picsum.photos/seed/adm-hoodie2/200/200' },
    { id: 5, name: 'Polo Shirt Lacoste', category: 'Polo', basePrice: 55000, image: 'https://picsum.photos/seed/adm-polo1/200/200' },
    { id: 6, name: 'Polo Shirt CVC', category: 'Polo', basePrice: 50000, image: 'https://picsum.photos/seed/adm-polo2/200/200' },
    { id: 7, name: 'Jaket Parasut', category: 'Jaket', basePrice: 95000, image: 'https://picsum.photos/seed/adm-jaket1/200/200' },
    { id: 8, name: 'Jaket Fleece', category: 'Jaket', basePrice: 100000, image: 'https://picsum.photos/seed/adm-jaket2/200/200' },
    { id: 9, name: 'Seragam Kerja', category: 'Seragam', basePrice: 60000, image: 'https://picsum.photos/seed/adm-seragam/200/200' },
]

function Toast({ message, type, onRemove }: Readonly<{ message: string; type: 'success' | 'error'; onRemove: () => void }>) {
    useEffect(() => {
        const timer = setTimeout(onRemove, 3000)
        return () => clearTimeout(timer)
    }, [onRemove])

    return (
        <div className={`toast ${type}`}>
            <i className={`fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`} />
            {message}
        </div>
    )
}

function ProductModal({
    product,
    onSave,
    onClose,
}: Readonly<{
    product: ProductItem | null
    onSave: (p: Omit<ProductItem, 'id'> & { id?: number }) => void
    onClose: () => void
}>) {
    const [name, setName] = useState(product?.name || '')
    const [category, setCategory] = useState(product?.category || 'Kaos')
    const [basePrice, setBasePrice] = useState(String(product?.basePrice || ''))

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!name || !basePrice) return
        onSave({
            id: product?.id,
            name,
            category,
            basePrice: Number(basePrice),
            image: product?.image || `https://picsum.photos/seed/new-${Date.now()}/200/200`,
        })
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h3 className="modal-title">{product ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Nama Produk</label>
                        <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Kaos Cotton 24s" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Kategori</label>
                        <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                            {['Kaos', 'Hoodie', 'Polo', 'Jaket', 'Seragam'].map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Harga Dasar (Rp)</label>
                        <input type="number" className="form-input" value={basePrice} onChange={(e) => setBasePrice(e.target.value)} placeholder="35000" min="0" required />
                    </div>
                    <div className="modal-actions">
                        <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>Batal</button>
                        <button type="submit" className="btn btn-primary btn-sm">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default function Dashboard() {
    const navigate = useNavigate()
    const [orders, setOrders] = useState<OrderItem[]>(() => {
        const saved = localStorage.getItem('rafa_orders')
        return saved ? JSON.parse(saved) : initialOrders
    })
    const [products, setProducts] = useState<ProductItem[]>(() => {
        const saved = localStorage.getItem('rafa_products')
        return saved ? JSON.parse(saved) : initialProducts
    })
    const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'error' }[]>([])
    const [modalProduct, setModalProduct] = useState<ProductItem | null | 'new'>(null)
    const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders')

    useEffect(() => {
        if (localStorage.getItem('rafa_admin') !== 'true') {
            navigate('/admin/login', { replace: true })
        }
    }, [navigate])

    useEffect(() => { localStorage.setItem('rafa_orders', JSON.stringify(orders)) }, [orders])
    useEffect(() => { localStorage.setItem('rafa_products', JSON.stringify(products)) }, [products])

    const addToast = (message: string, type: 'success' | 'error') => {
        const id = Date.now()
        setToasts((prev) => [...prev, { id, message, type }])
    }
    const removeToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

    const totalOrders = orders.length
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)

    const productCount: Record<string, number> = {}
    orders.forEach((o) => {
        productCount[o.product] = (productCount[o.product] || 0) + o.quantity
    })
    const bestSeller = Object.entries(productCount).sort((a, b) => b[1] - a[1])[0]

    const updateOrderStatus = (id: number, status: OrderItem['status']) => {
        setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o))
        addToast('Status order berhasil diperbarui', 'success')
    }

    const deleteOrder = (id: number) => {
        setOrders((prev) => prev.filter((o) => o.id !== id))
        addToast('Order berhasil dihapus', 'success')
    }

    const handleSaveProduct = (data: Omit<ProductItem, 'id'> & { id?: number }) => {
        if (data.id) {
            setProducts((prev) => prev.map((p) => p.id === data.id ? { ...p, ...data } as ProductItem : p))
            addToast('Produk berhasil diperbarui', 'success')
        } else {
            const newId = Math.max(0, ...products.map((p) => p.id)) + 1
            setProducts((prev) => [...prev, { ...data, id: newId } as ProductItem])
            addToast('Produk baru berhasil ditambahkan', 'success')
        }
        setModalProduct(null)
    }

    const deleteProduct = (id: number) => {
        setProducts((prev) => prev.filter((p) => p.id !== id))
        addToast('Produk berhasil dihapus', 'success')
    }

    const handleLogout = () => {
        localStorage.removeItem('rafa_admin')
        navigate('/admin/login', { replace: true })
    }

    const statusLabel: Record<string, string> = { new: 'Baru', processing: 'Proses', done: 'Selesai' }

    if (localStorage.getItem('rafa_admin') !== 'true') return null

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div className="dashboard-header-logo">
                    Rafa<span>Konveksi</span> — Admin
                </div>
                <div className="dashboard-header-right">
                    <span className="dashboard-user"><i className="fas fa-user-circle" /> Admin</span>
                    <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt" /> Keluar
                    </button>
                </div>
            </header>

            <div className="dashboard-body">
                <h2 className="dashboard-title">Dashboard</h2>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-card-icon orders"><i className="fas fa-shopping-bag" /></div>
                        <div className="stat-card-number">{totalOrders}</div>
                        <div className="stat-card-label">Total Order</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-card-icon revenue"><i className="fas fa-coins" /></div>
                        <div className="stat-card-number">{formatRp(totalRevenue)}</div>
                        <div className="stat-card-label">Total Pendapatan</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-card-icon product"><i className="fas fa-trophy" /></div>
                        <div className="stat-card-number" style={{ fontSize: 20 }}>
                            {bestSeller ? bestSeller[0] : '-'}
                        </div>
                        <div className="stat-card-label">
                            {bestSeller ? `Produk Terlaris (${bestSeller[1]} pcs)` : 'Produk Terlaris'}
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
                    <button
                        className={`filter-btn${activeTab === 'orders' ? ' active' : ''}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        <i className="fas fa-shopping-bag" /> Daftar Order ({orders.length})
                    </button>
                    <button
                        className={`filter-btn${activeTab === 'products' ? ' active' : ''}`}
                        onClick={() => setActiveTab('products')}
                    >
                        <i className="fas fa-box" /> Kelola Produk ({products.length})
                    </button>
                </div>

                {activeTab === 'orders' && (
                    <div className="dashboard-section">
                        <div className="dashboard-table-wrap">
                            <table className="dashboard-table">
                                <thead>
                                    <tr>
                                        <th>Pelanggan</th>
                                        <th>Produk</th>
                                        <th>Qty</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Tanggal</th>
                                        <th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                                                Belum ada order masuk
                                            </td>
                                        </tr>
                                    ) : (
                                        orders.map((order) => (
                                            <tr key={order.id}>
                                                <td>
                                                    <div style={{ fontWeight: 600 }}>{order.name}</div>
                                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.whatsapp}</div>
                                                </td>
                                                <td>{order.product}</td>
                                                <td>{order.quantity} pcs</td>
                                                <td style={{ fontWeight: 600 }}>{formatRp(order.total)}</td>
                                                <td>
                                                    <span className={`status-badge ${order.status}`}>
                                                        {statusLabel[order.status]}
                                                    </span>
                                                </td>
                                                <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>{order.date}</td>
                                                <td>
                                                    <div className="action-btns">
                                                        {order.status === 'new' && (
                                                            <button className="action-btn" title="Ubah ke Proses" onClick={() => updateOrderStatus(order.id, 'processing')}>
                                                                <i className="fas fa-play" />
                                                            </button>
                                                        )}
                                                        {order.status === 'processing' && (
                                                            <button className="action-btn" title="Ubah ke Selesai" onClick={() => updateOrderStatus(order.id, 'done')}>
                                                                <i className="fas fa-check" />
                                                            </button>
                                                        )}
                                                        <button className="action-btn delete" title="Hapus" onClick={() => deleteOrder(order.id)}>
                                                            <i className="fas fa-trash-alt" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div className="dashboard-section">
                        <div className="dashboard-section-header">
                            <h3 className="dashboard-section-title">Daftar Produk</h3>
                            <button className="btn btn-primary btn-sm" onClick={() => setModalProduct('new')}>
                                <i className="fas fa-plus" /> Tambah Produk
                            </button>
                        </div>
                        <div className="dashboard-table-wrap">
                            <table className="dashboard-table">
                                <thead>
                                    <tr>
                                        <th>Produk</th>
                                        <th>Kategori</th>
                                        <th>Harga Dasar</th>
                                        <th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((p) => (
                                        <tr key={p.id}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                    <img src={p.image} alt={p.name} style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }} />
                                                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                                                </div>
                                            </td>
                                            <td>{p.category}</td>
                                            <td style={{ fontWeight: 600 }}>{formatRp(p.basePrice)}</td>
                                            <td>
                                                <div className="action-btns">
                                                    <button className="action-btn" title="Edit" onClick={() => setModalProduct(p)}>
                                                        <i className="fas fa-pen" />
                                                    </button>
                                                    <button className="action-btn delete" title="Hapus" onClick={() => deleteProduct(p.id)}>
                                                        <i className="fas fa-trash-alt" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {modalProduct !== null && (
                <ProductModal
                    product={modalProduct === 'new' ? null : modalProduct}
                    onSave={handleSaveProduct}
                    onClose={() => setModalProduct(null)}
                />
            )}

            <div className="toast-container">
                {toasts.map((t) => (
                    <Toast key={t.id} message={t.message} type={t.type} onRemove={() => removeToast(t.id)} />
                ))}
            </div>
        </div>
    )
}