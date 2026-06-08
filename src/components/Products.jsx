import { useState } from 'react'
import { PRODUCTS, CATEGORIES, CAT_LABELS } from '../data/data'

function ProductCard({ product }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="product-card reveal">
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name} loading="lazy" />
        {product.badge && <div className="product-badge">{product.badge}</div>}
      </div>
      <div className="product-info">
        <div className="product-cat">{CAT_LABELS[product.cat]}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-price">
          {product.old && <span className="product-price-old">{product.old} دج</span>}
          {product.price} دج
        </div>
        <button className={`product-btn${added ? ' added' : ''}`} onClick={handleAdd}>
          <i className={`fas ${added ? 'fa-check' : 'fa-cart-plus'}`}></i>
          {added ? 'تمت الإضافة' : 'أضف للسلة'}
        </button>
      </div>
    </div>
  )
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.cat === activeCategory
    const matchQ = !query || p.name.includes(query)
    return matchCat && matchQ
  })

  return (
    <section className="section" id="products" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="products-header reveal">
          <div className="section-label">متجرنا</div>
          <h2 className="section-title">
            أحدث <span className="text-gradient">الإكسسوارات</span> وقطع الغيار
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            تشكيلة واسعة من أفضل الماركات بأسعار منافسة وجودة مضمونة.
          </p>
        </div>

        <div className="products-search reveal">
          <input
            type="text"
            placeholder="ابحث عن منتج..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <i className="fas fa-search search-icon"></i>
        </div>

        <div className="products-filter reveal">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn${activeCategory === cat ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {CAT_LABELS[cat]}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filtered.length > 0 ? (
            filtered.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>
              <i className="fas fa-search" style={{ fontSize: '2rem', marginBottom: '12px', display: 'block' }}></i>
              لم يتم العثور على منتجات
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
