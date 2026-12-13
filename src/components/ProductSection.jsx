import ProductCard from './ProductCard'
export default function ProductSection({ products, onAdd, title='Nos meilleures ventes', subtitle='LES COUPS DE CŒUR' }) {
  return <section className="section products-section" id="products"><div className="section-heading"><div><span className="eyebrow">{subtitle}</span><h2>{title}</h2><p>Les essentiels beauté que vous allez adorer.</p></div><a href="#products" className="text-link">Voir tous les produits →</a></div>
    {products.length ? <div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd}/>)}</div> : <p className="empty-state">Aucun produit ne correspond à votre recherche.</p>}
  </section>
}