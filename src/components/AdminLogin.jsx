import { useState } from 'react'
import { ArrowLeft, LockKeyhole, UserRound } from 'lucide-react'

export default function AdminLogin({ onBack, onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = e => {
    e.preventDefault()
    const ok = onLogin(email.trim().toLowerCase(), password)
    if (!ok) setError('Adresse e-mail ou mot de passe incorrect.')
  }

  return <main className="auth-page">
    <button className="back-link" onClick={onBack}><ArrowLeft size={17}/> Retour à la boutique</button>
    <section className="auth-card">
      <img src="/logo.svg" alt="IVOIRE CODE" />
      <span className="eyebrow">ESPACE SÉCURISÉ</span>
      <h1>Connexion administrateur</h1>
      <p>Connectez-vous pour gérer les produits de la boutique IVOIRE CODE.</p>
      <form onSubmit={submit}>
        <label>Adresse e-mail</label>
        <div className="auth-input"><UserRound size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@ivoirecode.ci" required /></div>
        <label>Mot de passe</label>
        <div className="auth-input"><LockKeyhole size={17}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Votre mot de passe" required /></div>
        {error && <div className="form-error">{error}</div>}
        <button className="auth-submit" type="submit">Se connecter</button>
      </form>
      <div className="demo-credentials"><b>Accès de démonstration</b><span>Identifiant : admin@ivoirecode.ci</span><span>Mot de passe : IvoireCode2026!</span></div>
    </section>
  </main>
}