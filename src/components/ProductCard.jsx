import { Heart, ShoppingBag } from 'lucide-react'
import { formatPrice } from '../data/products'
export default function ProductCard({ product, onAdd }) {
  return <article className="product-card"><div className="product-image"><img src={product.image} alt={product.name}/>{product.tag && <span className="product-tag">{product.tag}</span>}<button className="favorite-btn" aria-label="Ajouter aux favoris"><Heart size={18}/></button><button className="quick-add" onClick={()=>onAdd(product)}><ShoppingBag size={16}/> Ajouter au panier</button></div><div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><div className="price-line"><b>{formatPrice(product.price)}</b>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div></div></article>
}