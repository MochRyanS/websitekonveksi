import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import ProductCard from '../components/ProductCard'

interface Product {
    id: number
    name: string
    category: string
    description: string
    priceRange: string
    basePrice: number
    image: string
    badge?: string
}

const allProducts: Product[] = [
    {
        id: 1,
        name: 'Kaos Cotton Combed 30s',
        category: 'Kaos',
        description: 'Bahan adem, nyaman dipakai sehari-hari. Cocok untuk event, komunitas, dan merchandise.',
        priceRange: 'Rp 35.000 - 65.000',
        basePrice: 35000,
        image: 'https://i.pinimg.com/736x/4f/9f/08/4f9f08c7df10bffd74df612eaa8dd512.jpg',
        badge: 'Terlaris',
    },
    {
        id: 2,
        name: 'Kaos Polyester Dryfit',
        category: 'Kaos',
        description: 'Bahan cepat kering, cocok untuk olahraga dan aktivitas outdoor.',
        priceRange: 'Rp 40.000 - 70.000',
        basePrice: 40000,
        image: 'https://i.pinimg.com/736x/aa/80/b5/aa80b5b8d9eada1f18d521a3bc759ac1.jpg',
    },
    {
        id: 3,
        name: 'Hoodie Fleece Premium',
        category: 'Hoodie',
        description: 'Bahan fleece tebal, hangat dan nyaman. Sablon atau bordir tersedia.',
        priceRange: 'Rp 85.000 - 150.000',
        basePrice: 85000,
        image: 'https://i.pinimg.com/1200x/3e/9d/25/3e9d2593c8cd5c6cbcebfabd496740f8.jpg',
        badge: 'Premium',
    },
    {
        id: 4,
        name: 'Hoodie Terry',
        category: 'Hoodie',
        description: 'Bahan terry halus dengan tekstur unik. Ideal untuk streetwear brand.',
        priceRange: 'Rp 90.000 - 160.000',
        basePrice: 90000,
        image: 'https://i.pinimg.com/736x/fa/99/85/fa99857e8357b92b08e2441baa4213eb.jpg',
    },
    {
        id: 5,
        name: 'Polo Shirt Lacoste',
        category: 'Polo',
        description: 'Kerah formal dengan bahan cotton pique. Seragam kantor dan sekolah.',
        priceRange: 'Rp 55.000 - 95.000',
        basePrice: 55000,
        image: 'https://i.pinimg.com/1200x/59/fd/42/59fd42aa3c730e2a5b1e8cc7802998d1.jpg',
    },
    {
        id: 6,
        name: 'Polo Shirt CVC',
        category: 'Polo',
        description: 'Perpaduan cotton dan viscose, lebih halus dan tidak mudah kusut.',
        priceRange: 'Rp 50.000 - 85.000',
        basePrice: 50000,
        image: 'https://i.pinimg.com/1200x/59/fd/42/59fd42aa3c730e2a5b1e8cc7802998d1.jpg',
    },
    {
        id: 7,
        name: 'Jaket Parasut',
        category: 'Jaket',
        description: 'Anti air dan ringan. Cocok untuk outdoor, event, dan seragam tim.',
        priceRange: 'Rp 95.000 - 175.000',
        basePrice: 95000,
        image: 'https://i.pinimg.com/1200x/29/66/fc/2966fc5305ccd11b1d0238b84e2b4318.jpg',
        badge: 'Best Deal',
    },
    {
        id: 8,
        name: 'Jaket Fleece',
        category: 'Jaket',
        description: 'Bahan fleece tebal dan hangat. Bordir atau sablon sesuai keinginan.',
        priceRange: 'Rp 100.000 - 180.000',
        basePrice: 100000,
        image: 'https://i.pinimg.com/736x/1b/d5/e2/1bd5e25867677dc4fb0cb75576c36719.jpg',
    },
    {
        id: 9,
        name: 'Seragam Kerja',
        category: 'Seragam',
        description: 'Desain formal sesuai identitas perusahaan. Bahan berkualitas tinggi.',
        priceRange: 'Rp 60.000 - 120.000',
        basePrice: 60000,
        image: 'https://i.pinimg.com/1200x/3c/c6/f5/3cc6f5d89292e29c80f347edba5f07e3.jpg',
    },
]

const categories = ['Semua', 'Kaos', 'Hoodie', 'Polo', 'Jaket', 'Seragam']

export default function Katalog() {
    const [activeFilter, setActiveFilter] = useState('Semua')

    const filtered = activeFilter === 'Semua'
        ? allProducts
        : allProducts.filter((p) => p.category === activeFilter)

    return (
        <>
            {/* Page Hero */}
            <section className="page-hero">
                <div className="page-hero-bg">
                    <img src="https://picsum.photos/seed/katalog-hero-bg/1920/400" alt="" />
                </div>
                <div className="page-hero-content">
                    <h1 className="page-hero-title">Katalog <span className="accent-text">Produk</span></h1>
                    <p className="page-hero-subtitle">Temukan jenis pakaian yang sesuai dengan kebutuhan Anda</p>
                    <div className="breadcrumb">
                        <a href="/">Beranda</a>
                        <span className="sep">/</span>
                        <span>Katalog</span>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="katalog-filters">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
                                onClick={() => setActiveFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="products-grid">
                        {filtered.map((product, i) => (
                            <ScrollReveal key={product.id} delay={Math.min(i + 1, 4)}>
                                <ProductCard product={product} />
                            </ScrollReveal>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                            <i className="fas fa-box-open" style={{ fontSize: 40, marginBottom: 16, display: 'block' }} />
                            Belum ada produk di kategori ini.
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}

export type { Product }