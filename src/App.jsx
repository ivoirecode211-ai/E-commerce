import { useEffect, useMemo, useState } from 'react'
import { Check, ShoppingBag } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoryGrid from './components/CategoryGrid'
import ProductSection from './components/ProductSection'
import Benefits from './components/Benefits'
import Footer from './components/Footer'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import { products as demoProducts } from './data/products'
import { api, getToken, productToFormData } from './api'

const ACCESS_KEY = 'ivoire_code_access'
const REFRESH_KEY = 'ivoire_code_refresh'

export default function App() {
  const [cart, setCart] = useState([])
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')
  const [page, setPage] = useState('shop')
  const [isAdmin, setIsAdmin] = useState(() => Boolean(getToken()))
  const [products, setProducts] = useState(demoProducts)

  const notify = message => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3000)
  }

  const loadProducts = async () => {
    try {
      const data = await api.products()
      setProducts(data.map(p => ({ ...p, oldPrice: p.old_price, image: p.image || p.image_url || '' })))
    } catch {
      // L'interface reste consultable avec les produits de démonstration si Django n'est pas lancé.
    }
  }

  useEffect(() => { loadProducts() }, [])

  const filtered = useMemo(() => products.filter(p =>
    `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())
  ), [products, query])

  const addToCart = product => {
    setCart(current => [...current, product])
    notify(`${product.name} ajouté au panier`)
  }

  const login = async (email, password) => {
    try {
      const data = await api.login({ username: email, password })
      localStorage.setItem(ACCESS_KEY, data.access)
      localStorage.setItem(REFRESH_KEY, data.refresh)
      setIsAdmin(true)
      await loadProducts()
      setPage('admin')
      return true
    } catch {
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
    setIsAdmin(false)
    setPage('shop')
  }

  const addProduct = async product => {
    try {
      const created = await api.createProduct(productToFormData(product))
      setProducts(current => [{ ...created, oldPrice: created.old_price, image: created.image || created.image_url }, ...current])
      notify('Produit publié avec succès.')
    } catch (error) {
      notify(`Erreur : ${error.message}`)
      throw error
    }
  }

  const updateProduct = async product => {
    try {
      const updated = await api.updateProduct(product.id, productToFormData(product))
      setProducts(current => current.map(item => item.id === product.id
        ? { ...updated, oldPrice: updated.old_price, image: updated.image || updated.image_url }
        : item))
      notify('Produit modifié avec succès.')
    } catch (error) {
      notify(`Erreur : ${error.message}`)
      throw error
    }
  }

  const deleteProduct = async id => {
    try {
      await api.deleteProduct(id)
      setProducts(current => current.filter(product => product.id !== id))
      notify('Produit supprimé.')
    } catch (error) {
      notify(`Erreur : ${error.message}`)
    }
  }

  if (page === 'login') return <><AdminLogin onBack={() => setPage('shop')} onLogin={login}/>{notice && <div className="toast">{notice}</div>}</>
  if (page === 'admin') return isAdmin
    ? <><AdminDashboard products={products} onAdd={addProduct} onUpdate={updateProduct} onDelete={deleteProduct} onLogout={logout} onBack={() => { loadProducts(); setPage('shop') }}/>{notice && <div className="toast">{notice}</div>}</>
    : <AdminLogin onBack={() => setPage('shop')} onLogin={login}/>

  return <>
    <Header cartCount={cart.length} onSearch={setQuery} onAccount={() => setPage(isAdmin ? 'admin' : 'login')}/>
    <main>
      <Hero/>
      <CategoryGrid/>
      <div className="promo-band"><span>IVOIRE CODE • SÉLECTION</span><h2>La beauté commence par prendre soin de soi.</h2><a href="#products">Trouver mon essentiel <span>→</span></a></div>
      <ProductSection products={filtered} onAdd={addToCart} title={query ? 'Résultats de recherche' : 'Nos produits'} subtitle={query ? 'VOTRE RECHERCHE' : 'LA SÉLECTION IVOIRE CODE'}/>
      <Benefits/>
    </main>
    <Footer/>
    {notice && <div className="toast"><Check size={18}/>{notice}</div>}
    <button className="floating-cart" aria-label="Panier"><ShoppingBag/><span>{cart.length}</span></button>
  </>
}
