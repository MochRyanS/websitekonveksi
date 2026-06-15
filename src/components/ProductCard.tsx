import { Link } from 'react-router-dom'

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

interface Props {
    product: Product
}

export default function ProductCard({ product }: Readonly<Props>) {
    return (
        <div className="product-card">
            <div className="product-card-img-wrap">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-card-img"
                    loading="lazy"
                />
                {product.badge && (
                    <span className="product-card-badge">{product.badge}</span>
                )}
            </div>
            <div className="product-card-body">
                <h3 className="product-card-name">{product.name}</h3>
                <p className="product-card-desc">{product.description}</p>
                <span className="product-card-price">{product.priceRange}</span>
            </div>
            <div className="product-card-footer">
                <Link to="/order" className="btn btn-dark btn-sm" style={{ width: '100%' }}>
                    Pesan Sekarang
                </Link>
            </div>
        </div>
    )
}