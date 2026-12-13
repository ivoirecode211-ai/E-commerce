import { ArrowRight } from 'lucide-react'
export default function Hero() {
  return <section className="hero">
    <img className="hero-image" src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1800&q=90" alt="Produits de beauté et soins"/>
    <div className="hero-shade"/>
    <div className="hero-content"><span className="eyebrow">RITUEL BEAUTÉ • NOUVELLE COLLECTION</span><h1>Révélez votre<br/><em>beauté naturelle.</em></h1><p>Des soins sélectionnés avec amour pour prendre soin de vous, chaque jour.</p><a href="#products" className="primary-btn">Découvrir la boutique <ArrowRight size={17}/></a></div>
    <div className="hero-dots"><span/><i/><i/></div>
  </section>
}