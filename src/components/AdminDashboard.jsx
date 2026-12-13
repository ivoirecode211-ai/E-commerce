import { useState } from 'react'
import { ArrowLeft, LogOut, PackagePlus, Trash2, Store, Pencil, X } from 'lucide-react'
import { formatPrice } from '../data/products'

const initialForm = { name: '', category: 'Soins du visage', price: '', oldPrice: '', image: '', imageFile: '', description: '' }
const categories = ['Soins du visage', 'Soins du corps', 'Maquillage', 'Cheveux', 'Parfums']

export default function AdminDashboard({ products, onAdd, onUpdate, onDelete, onLogout, onBack }) {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)
  const update = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }))
  const chooseImage = e => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setMessage('Veuillez sélectionner une image.'); e.target.value = ''; return }
    if (file.size > 3 * 1024 * 1024) { setMessage('Image trop volumineuse : 3 Mo maximum.'); e.target.value = ''; return }
    const reader = new FileReader()
    reader.onload = () => setForm(current => ({ ...current, imageFile: String(reader.result), image: '' }))
    reader.readAsDataURL(file)
  }

  const startEdit = product => {
    setEditingId(product.id)
    setForm({
      name: product.name || '',
      category: product.category || 'Soins du visage',
      price: String(product.price ?? ''),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      image: product.image?.startsWith('data:') ? '' : (product.image || ''),
      imageFile: product.image?.startsWith('data:') ? product.image : '',
      description: product.description || ''
    })
    setMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm(initialForm)
    setMessage('')
  }

  const submit = async e => {
    e.preventDefault()
    const existing = products.find(product => product.id === editingId)
    const payload = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      image: form.imageFile || form.image.trim() || existing?.image || 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85',
      description: form.description.trim(),
      tag: existing?.tag || 'Nouveau'
    }
    if (editingId !== null) {
      await onUpdate(payload)
      setMessage('Les informations du produit ont été modifiées.')
      setEditingId(null)
    } else {
      await onAdd(payload)
      setMessage('Produit ajouté à la boutique avec succès.')
    }
    setForm(initialForm)
    window.setTimeout(() => setMessage(''), 3000)
  }

  return <main className="admin-page">
    <header className="admin-topbar">
      <button className="back-link" onClick={onBack}><ArrowLeft size={17}/> Voir la boutique</button>
      <div className="admin-heading"><span className="admin-mark"><Store/></span><div><b>Administration</b><small>IVOIRE CODE</small></div></div>
      <button className="logout-btn" onClick={onLogout}><LogOut size={16}/> Déconnexion</button>
    </header>
    <div className="admin-container">
      <div className="admin-welcome"><div><span className="eyebrow">TABLEAU DE BORD</span><h1>Gestion de la boutique</h1><p>Ajoutez vos produits : ils apparaîtront automatiquement dans la boutique.</p></div><div className="admin-count"><b>{products.length}</b><span>Produits au catalogue</span></div></div>
      <div className="admin-layout">
        <section className="admin-panel">
          <div className="admin-panel-title"><PackagePlus/><div><h2>{editingId !== null ? 'Modifier le produit' : 'Ajouter un produit'}</h2><p>{editingId !== null ? 'Modifiez les informations puis enregistrez.' : 'Renseignez les informations du produit.'}</p></div></div>
          <form className="product-form" onSubmit={submit}>
            <label>Nom du produit *</label><input name="name" value={form.name} onChange={update} placeholder="Ex. Sérum éclat vitamine C" required/>
            <label>Catégorie *</label><select name="category" value={form.category} onChange={update}>{categories.map(c=><option key={c}>{c}</option>)}</select>
            <div className="form-two"><div><label>Prix (FCFA) *</label><input name="price" type="number" min="1" value={form.price} onChange={update} placeholder="12500" required/></div><div><label>Ancien prix (FCFA)</label><input name="oldPrice" type="number" min="1" value={form.oldPrice} onChange={update} placeholder="15000"/></div></div>
            <label>Charger une image depuis votre appareil</label>
            <input className="file-input" type="file" accept="image/*" onChange={chooseImage}/>
            <small className="field-help">Formats image acceptés · 3 Mo maximum</small>
            {form.imageFile && <div className="image-preview"><img src={form.imageFile} alt="Aperçu du produit"/><span>Aperçu de l'image sélectionnée</span><button type="button" onClick={()=>setForm(current=>({...current,imageFile:''}))}>Retirer</button></div>}
            <div className="image-or"><span>OU</span></div>
            <label>URL de l'image</label><input name="image" type="url" value={form.image} onChange={e=>setForm(current=>({...current,image:e.target.value,imageFile:''}))} placeholder="https://exemple.com/image.jpg"/>
            {form.image && <div className="image-preview"><img src={form.image} alt="Aperçu du produit" onError={e=>{e.currentTarget.style.opacity='0.25'}}/><span>Aperçu depuis l'URL</span></div>}
            <label>Description (facultatif)</label><textarea name="description" value={form.description} onChange={update} placeholder="Décrivez brièvement le produit..." rows="3"/>
            <button className="auth-submit" type="submit"><PackagePlus size={17}/>{editingId !== null ? 'Enregistrer les modifications' : 'Publier le produit'}</button>
            {editingId !== null && <button className="cancel-edit-btn" type="button" onClick={cancelEdit}><X size={16}/> Annuler la modification</button>}
            {message && <p className="form-success">{message}</p>}
          </form>
        </section>
        <section className="admin-panel inventory-panel">
          <div className="admin-panel-title"><div><h2>Produits enregistrés</h2><p>Ces produits sont visibles dans la boutique.</p></div></div>
          <div className="inventory-list">{products.map(p=><div className="inventory-item" key={p.id}><img src={p.image} alt=""/><div className="inventory-name"><b>{p.name}</b><small>{p.category}</small><strong>{formatPrice(p.price)}</strong></div><div className="inventory-actions"><button className="edit-product" title="Modifier le produit" aria-label={`Modifier ${p.name}`} onClick={()=>startEdit(p)}><Pencil size={16}/></button><button className="delete-product" title="Supprimer le produit" aria-label={`Supprimer ${p.name}`} onClick={()=>onDelete(p.id)}><Trash2 size={17}/></button></div></div>)}</div>
        </section>
      </div>
    </div>
  </main>
}