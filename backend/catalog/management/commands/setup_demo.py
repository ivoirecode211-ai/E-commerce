from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from catalog.models import Product
class Command(BaseCommand):
    help='Crée le compte administrateur et 18 produits de démonstration'
    def handle(self,*args,**kwargs):
        User=get_user_model(); email='admin@ivoirecode.ci'
        user,_=User.objects.get_or_create(username=email,defaults={'email':email})
        user.email=email; user.is_staff=True; user.is_superuser=True
        user.set_password('IvoireCode2026!'); user.save()
        rows=[
        ('Crème hydratante douceur','Soins visage',8500,'Hydratation quotidienne.','photo-1608248543803-ba4f8c70ae0b'),
        ('Sérum éclat vitamine C','Soins visage',12000,'Sérum pour une peau lumineuse.','photo-1620916566398-39f1143ab7be'),
        ('Lait corporel nourrissant','Soins corps',9500,'Soin nourrissant pour le corps.','photo-1601049541289-9b1b7bbbfe19'),
        ('Huile naturelle','Soins corps',7000,'Huile de soin multi-usage.','photo-1608571423902-eed4a5ad8108'),
        ('Gel nettoyant doux','Soins visage',6500,'Nettoie délicatement la peau.','photo-1556229010-6c3f2c9ca5f8'),
        ('Masque purifiant','Soins visage',8000,'Masque purifiant hebdomadaire.','photo-1596755389378-c31d21fd1273'),
        ('Parfum floral','Parfums',18000,'Une fragrance élégante.','photo-1594035910387-fea47794261f'),
        ('Brume parfumée','Parfums',9000,'Brume légère et fraîche.','photo-1541643600914-78b084683601'),
        ('Savon naturel','Savons',3500,'Savon doux pour le quotidien.','photo-1600857544200-b2f666a9a2ec'),
        ('Gommage corps','Soins corps',7500,'Exfolie en douceur.','photo-1571781926291-c477ebfd024b'),
        ('Crème mains','Soins corps',4500,'Protège et adoucit les mains.','photo-1608248543803-ba4f8c70ae0b'),
        ('Baume lèvres','Maquillage',3000,'Soin nourrissant des lèvres.','photo-1586495777744-4413f21062fa'),
        ('Rouge à lèvres','Maquillage',6500,'Couleur intense et confortable.','photo-1586495777744-4413f21062fa'),
        ('Palette maquillage','Maquillage',14000,'Palette de teintes polyvalentes.','photo-1522335789203-aabd1fc54bc9'),
        ('Lotion tonique','Soins visage',6000,'Tonifie après le nettoyage.','photo-1556229010-6c3f2c9ca5f8'),
        ('Crème solaire','Soins visage',11000,'Protection solaire quotidienne.','photo-1556228720-195a672e8a03'),
        ('Coffret beauté','Coffrets',25000,'Sélection de soins à offrir.','photo-1608248543803-ba4f8c70ae0b'),
        ('Eau de parfum','Parfums',22000,'Parfum raffiné pour toutes occasions.','photo-1594035910387-fea47794261f')]
        for name,category,price,desc,photo in rows:
            Product.objects.get_or_create(name=name,defaults={'category':category,'price':price,'description':desc,'image_url':f'https://images.unsplash.com/{photo}?auto=format&fit=crop&w=900&q=85'})
        self.stdout.write(self.style.SUCCESS('Compte administrateur et produits prêts.'))
        self.stdout.write('Identifiant : admin@ivoirecode.ci | Mot de passe : IvoireCode2026!')
