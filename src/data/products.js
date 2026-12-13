export const categories = [
  { name: 'Soins du visage', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85' },
  { name: 'Soins du corps', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85' },
  { name: 'Maquillage', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85' },
  { name: 'Cheveux', image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=85' },
  { name: 'Parfums', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85' }
]

export const products = [
  { id: 1, name: 'Sérum éclat vitamine C', category: 'Soins du visage', price: 12500, oldPrice: 15000, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85' },
  { id: 2, name: 'Crème hydratante douceur', category: 'Soins du visage', price: 9500, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85' },
  { id: 3, name: 'Rouge à lèvres velours', category: 'Maquillage', price: 6500, oldPrice: 8000, tag: 'Promo', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85' },
  { id: 4, name: 'Parfum floral signature', category: 'Parfums', price: 22000, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85' },
  { id: 5, name: 'Huile nourrissante corps', category: 'Soins du corps', price: 8500, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85' },
  { id: 6, name: 'Masque réparateur cheveux', category: 'Cheveux', price: 10500, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85' },
  { id: 7, name: 'Palette nude essentielle', category: 'Maquillage', price: 14500, image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=85' },
  { id: 8, name: 'Lait corps satin', category: 'Soins du corps', price: 7500, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85' },
  { id: 9, name: 'Gel nettoyant purifiant', category: 'Soins du visage', price: 7000, tag: 'Nouveau', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85' },
  { id: 10, name: 'Crème solaire SPF 50', category: 'Soins du visage', price: 11500, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=85' },
  { id: 11, name: 'Gommage corps douceur', category: 'Soins du corps', price: 9000, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85' },
  { id: 12, name: 'Beurre de karité naturel', category: 'Soins du corps', price: 5500, tag: 'Naturel', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85' },
  { id: 13, name: 'Gloss brillant transparent', category: 'Maquillage', price: 5000, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85' },
  { id: 14, name: 'Fond de teint naturel', category: 'Maquillage', price: 12500, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85' },
  { id: 15, name: 'Shampoing fortifiant', category: 'Cheveux', price: 8000, image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=85' },
  { id: 16, name: 'Sérum capillaire réparateur', category: 'Cheveux', price: 10500, tag: 'Coup de cœur', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85' },
  { id: 17, name: 'Eau de parfum élégance', category: 'Parfums', price: 26000, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85' },
  { id: 18, name: 'Brume parfumée florale', category: 'Parfums', price: 9500, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85' }
]

export const formatPrice = value => new Intl.NumberFormat('fr-FR').format(value) + ' FCFA' 