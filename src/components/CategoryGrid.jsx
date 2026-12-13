import { categories } from '../data/products'
export default function CategoryGrid() {
  return <section className="section categories-section" id="categories"><div className="section-heading"><div><span className="eyebrow">EXPLOREZ NOS UNIVERS</span><h2>Nos catégories</h2></div><a href="#products" className="text-link">Tout découvrir →</a></div>
    <div className="category-grid">{categories.map((c,i)=><a className="category-card" href="#products" key={c.name}><div className="category-image"><img src={c.image} alt={c.name}/><span>0{i+1}</span></div><h3>{c.name}</h3></a>)}</div>
  </section>
}