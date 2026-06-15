import { useState, useMemo } from 'react'
import ScrollReveal from '../components/ScrollReveal'

interface ProductOption {
    id: number
    name: string
    basePrice: number
    category: string
}

interface MaterialOption {
    id: string
    name: string
    additionalPrice: number
}

const products: ProductOption[] = [
    { id: 1, name: 'Kaos Cotton Combed 30s', basePrice: 35000, category: 'Kaos' },
    { id: 2, name: 'Kaos Polyester Dryfit', basePrice: 40000, category: 'Kaos' },
    { id: 3, name: 'Hoodie Fleece Premium', basePrice: 85000, category: 'Hoodie' },
    { id: 4, name: 'Hoodie Terry', basePrice: 90000, category: 'Hoodie' },
    { id: 5, name: 'Polo Shirt Lacoste', basePrice: 55000, category: 'Polo' },
    { id: 6, name: 'Polo Shirt CVC', basePrice: 50000, category: 'Polo' },
    { id: 7, name: 'Jaket Parasut', basePrice: 95000, category: 'Jaket' },
    { id: 8, name: 'Jaket Fleece', basePrice: 100000, category: 'Jaket' },
    { id: 9, name: 'Seragam Kerja', basePrice: 60000, category: 'Seragam' },
]

const materials: MaterialOption[] = [
    { id: 'standard', name: 'Standar', additionalPrice: 0 },
    { id: 'premium', name: 'Premium (+Rp 10.000)', additionalPrice: 10000 },
    { id: 'import', name: 'Import (+Rp 20.000)', additionalPrice: 20000 },
]

const sizes = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL']

interface FormErrors {
    name?: string
    whatsapp?: string
    product?: string
    material?: string
    size?: string
    quantity?: string
}

export default function Order() {
    const [name, setName] = useState('')
    const [whatsapp, setWhatsapp] = useState('')
    const [productId, setProductId] = useState('')
    const [materialId, setMaterialId] = useState('standard')
    const [selectedSize, setSelectedSize] = useState('')
    const [quantity, setQuantity] = useState('')
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitted, setSubmitted] = useState(false)

    const selectedProduct = products.find((p) => p.id === Number(productId))
    const selectedMaterial = materials.find((m) => m.id === materialId)

    const unitPrice = useMemo(() => {
        if (!selectedProduct || !selectedMaterial) return 0
        return selectedProduct.basePrice + selectedMaterial.additionalPrice
    }, [selectedProduct, selectedMaterial])

    const discount = useMemo(() => {
        const qty = Number(quantity) || 0
        if (qty >= 500) return 0.15
        if (qty >= 200) return 0.1
        if (qty >= 100) return 0.05
        return 0
    }, [quantity])

    const subtotal = useMemo(() => {
        return unitPrice * (Number(quantity) || 0)
    }, [unitPrice, quantity])

    const totalEstimate = useMemo(() => {
        return Math.round(subtotal * (1 - discount))
    }, [subtotal, discount])

    const formatRupiah = (n: number) =>
        'Rp ' + n.toLocaleString('id-ID')

    const validate = (): boolean => {
        const e: FormErrors = {}
        if (!name.trim()) e.name = 'Nama wajib diisi'
        if (!whatsapp.trim()) e.whatsapp = 'No WhatsApp wajib diisi'
        else if (!/^0\d{8,12}$/.test(whatsapp.replace(/\s|-/g, '')))
            e.whatsapp = 'Format nomor tidak valid (contoh: 081234567890)'
        if (!productId) e.product = 'Pilih produk terlebih dahulu'
        if (!materialId) e.material = 'Pilih bahan terlebih dahulu'
        if (!selectedSize) e.size = 'Pilih ukuran terlebih dahulu'
        if (!quantity || Number(quantity) < 12) e.quantity = 'Minimal order 12 pcs'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const handleSubmit = (ev: React.FormEvent) => {
        ev.preventDefault()
        if (!validate()) return

        const message = [
            `*ORDER BARU — Rafa Konveksi*`,
            ``,
            `Nama: ${name}`,
            `WhatsApp: ${whatsapp}`,
            `Produk: ${selectedProduct?.name}`,
            `Bahan: ${selectedMaterial?.name}`,
            `Ukuran: ${selectedSize}`,
            `Jumlah: ${quantity} pcs`,
            `Harga Satuan: ${formatRupiah(unitPrice)}`,
            discount > 0 ? `Diskon: ${discount * 100}%` : '',
            `*Total Estimasi: ${formatRupiah(totalEstimate)}*`,
            ``,
            `_Estimasi harga ini bersifat perkiraan. Harga final akan dikonfirmasi oleh tim kami._`,
        ].filter(Boolean).join('\n')

        const phone = '6281234567890'
        const encoded = encodeURIComponent(message)
        window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank')
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <>
                <section className="page-hero">
                    <div className="page-hero-bg">
                        <img src="https://picsum.photos/seed/order-success-bg/1920/400" alt="" />
                    </div>
                    <div className="page-hero-content">
                        <h1 className="page-hero-title">Order Berhasil</h1>
                        <p className="page-hero-subtitle">Pesanan Anda sedang dikirim ke WhatsApp</p>
                    </div>
                </section>
                <section className="section">
                    <div className="container-sm" style={{ textAlign: 'center' }}>
                        <ScrollReveal>
                            <div style={{
                                width: 80, height: 80,
                                background: 'rgba(45,138,86,0.1)',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 24px',
                                fontSize: 36, color: 'var(--success)',
                            }}>
                                <i className="fas fa-check" />
                            </div>
                            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
                                Pesanan Dikirim ke WhatsApp
                            </h2>
                            <p style={{ color: 'var(--text-light)', marginBottom: 32, maxWidth: 400, marginLeft: 'auto', marginRight: 'auto' }}>
                                Silakan lengkapi pembayaran dan konfirmasi pesanan Anda melalui WhatsApp. Tim kami akan segera memproses.
                            </p>
                            <button onClick={() => { setSubmitted(false); setErrors({}); }} className="btn btn-dark">
                                <i className="fas fa-plus" /> Buat Pesanan Baru
                            </button>
                        </ScrollReveal>
                    </div>
                </section>
            </>
        )
    }

    return (
        <>
            <section className="page-hero">
                <div className="page-hero-bg">
                    <img src="https://picsum.photos/seed/order-hero-bg/1920/400" alt="" />
                </div>
                <div className="page-hero-content">
                    <h1 className="page-hero-title">Buat <span className="accent-text">Pesanan</span></h1>
                    <p className="page-hero-subtitle">Isi form di bawah untuk mendapatkan estimasi harga dan kirim pesanan via WhatsApp</p>
                    <div className="breadcrumb">
                        <a href="/">Beranda</a>
                        <span className="sep">/</span>
                        <span>Order</span>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="order-layout">
                        {/* Form */}
                        <ScrollReveal className="reveal-left">
                            <div className="order-form-card">
                                <h2 className="order-form-title">Detail Pesanan</h2>
                                <p className="order-form-subtitle">Lengkapi data berikut untuk melakukan pemesanan</p>

                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Nama Lengkap <span className="required">*</span></label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                placeholder="Masukkan nama Anda"
                                                value={name}
                                                onChange={(e) => { setName(e.target.value); setErrors({ ...errors, name: undefined }) }}
                                            />
                                            {errors.name && <div className="form-error show">{errors.name}</div>}
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">No. WhatsApp <span className="required">*</span></label>
                                            <input
                                                type="tel"
                                                className="form-input"
                                                placeholder="081234567890"
                                                value={whatsapp}
                                                onChange={(e) => { setWhatsapp(e.target.value); setErrors({ ...errors, whatsapp: undefined }) }}
                                            />
                                            {errors.whatsapp && <div className="form-error show">{errors.whatsapp}</div>}
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Pilih Produk <span className="required">*</span></label>
                                        <select
                                            className="form-select"
                                            value={productId}
                                            onChange={(e) => { setProductId(e.target.value); setErrors({ ...errors, product: undefined }) }}
                                        >
                                            <option value="">-- Pilih Produk --</option>
                                            {products.map((p) => (
                                                <option key={p.id} value={p.id}>
                                                    {p.name} — {formatRupiah(p.basePrice)}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.product && <div className="form-error show">{errors.product}</div>}
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Pilih Bahan <span className="required">*</span></label>
                                        <select
                                            className="form-select"
                                            value={materialId}
                                            onChange={(e) => { setMaterialId(e.target.value); setErrors({ ...errors, material: undefined }) }}
                                        >
                                            {materials.map((m) => (
                                                <option key={m.id} value={m.id}>{m.name}</option>
                                            ))}
                                        </select>
                                        {errors.material && <div className="form-error show">{errors.material}</div>}
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Pilih Ukuran <span className="required">*</span></label>
                                        <div className="size-options">
                                            {sizes.map((s) => (
                                                <button
                                                    key={s}
                                                    type="button"
                                                    className={`size-option${selectedSize === s ? ' active' : ''}`}
                                                    onClick={() => { setSelectedSize(s); setErrors({ ...errors, size: undefined }) }}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                        {errors.size && <div className="form-error show">{errors.size}</div>}
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Jumlah Pesanan (pcs) <span className="required">*</span></label>
                                        <input
                                            type="number"
                                            className="form-input"
                                            placeholder="Minimal 12 pcs"
                                            min="12"
                                            value={quantity}
                                            onChange={(e) => { setQuantity(e.target.value); setErrors({ ...errors, quantity: undefined }) }}
                                        />
                                        {errors.quantity && <div className="form-error show">{errors.quantity}</div>}
                                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                                            Diskon otomatis: 100+ pcs (5%), 200+ pcs (10%), 500+ pcs (15%)
                                        </p>
                                    </div>

                                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}>
                                        <i className="fab fa-whatsapp" /> Kirim Pesanan via WhatsApp
                                    </button>
                                </form>
                            </div>
                        </ScrollReveal>

                        {/* Summary */}
                        <ScrollReveal className="reveal-right">
                            <div className="order-summary">
                                <h3 className="order-summary-title">
                                    <i className="fas fa-receipt" /> Ringkasan Pesanan
                                </h3>

                                <div className="summary-item">
                                    <span className="summary-item-label">Produk</span>
                                    <span className="summary-item-value">
                                        {selectedProduct ? selectedProduct.name : '-'}
                                    </span>
                                </div>
                                <div className="summary-item">
                                    <span className="summary-item-label">Bahan</span>
                                    <span className="summary-item-value">
                                        {selectedMaterial ? selectedMaterial.name.replace(/\s*\(.*\)/, '') : '-'}
                                    </span>
                                </div>
                                <div className="summary-item">
                                    <span className="summary-item-label">Ukuran</span>
                                    <span className="summary-item-value">{selectedSize || '-'}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="summary-item-label">Harga Satuan</span>
                                    <span className="summary-item-value">{unitPrice ? formatRupiah(unitPrice) : '-'}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="summary-item-label">Jumlah</span>
                                    <span className="summary-item-value">{quantity ? `${quantity} pcs` : '-'}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="summary-item">
                                        <span className="summary-item-label">Diskon</span>
                                        <span className="summary-item-value" style={{ color: 'var(--success)' }}>
                                            -{discount * 100}%
                                        </span>
                                    </div>
                                )}

                                <div className="summary-total">
                                    <span className="summary-total-label">Total Estimasi</span>
                                    <span className="summary-total-value">
                                        {totalEstimate > 0 ? formatRupiah(totalEstimate) : 'Rp 0'}
                                    </span>
                                </div>

                                <div className="summary-note">
                                    <i className="fas fa-info-circle" />
                                    Estimasi harga di atas bersifat perkiraan. Harga final dapat berubah setelah konfirmasi dari tim kami berdasarkan detail desain dan finishing.
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    )
}