import { useState } from 'react'
import { Search, UserRound, Heart, ShoppingBag, Menu, X, Truck } from 'lucide-react'

export default function Header({ cartCount, onSearch, onAccount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const submit = e => { e.preventDefault(); onSearch(search) }
  return <>
    <div className="top-strip"><Truck size={14}/> Livraison à Abidjan et partout en Côte d'Ivoire <span>•</span> Service client : +225 07 00 00 00 00</div>
    <header className="header">
      <button className="mobile-menu icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen ? <X/> : <Menu/>}</button>
      <a className="brand" href="#"><img src="/logo.svg" alt="IVOIRE CODE"/><span><b>IVOIRE CODE</b><small>VOTRE BOUTIQUE EN LIGNE</small></span></a>
      <form className="search-box" onSubmit={submit}><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Rechercher un produit, une marque..."/><button aria-label="Rechercher"><Search size={19}/></button></form>
      <div className="header-actions">
        <button className="action-link" onClick={onAccount}><UserRound/><span>Mon compte</span></button>
        <button className="icon-btn" aria-label="Favoris"><Heart/></button>
        <button className="icon-btn cart-button" aria-label="Panier"><ShoppingBag/><i>{cartCount}</i></button>
      </div>
    </header>
    <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
      <a className="all-categories" href="#categories">☰ &nbsp; Toutes les catégories</a>
      <a href="#">Accueil</a><a href="#categories">Soins du visage</a><a href="#categories">Soins du corps</a><a href="#categories">Maquillage</a><a href="#categories">Cheveux</a><a href="#products">Promotions</a>
    </nav>
  </>
}