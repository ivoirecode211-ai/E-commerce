from django.db import models
class Product(models.Model):
    name=models.CharField(max_length=180)
    category=models.CharField(max_length=100, db_index=True)
    price=models.PositiveIntegerField()
    old_price=models.PositiveIntegerField(null=True, blank=True)
    description=models.TextField(blank=True)
    tag=models.CharField(max_length=60, blank=True)
    image=models.ImageField(upload_to='products/', blank=True, null=True)
    image_url=models.URLField(blank=True)
    is_active=models.BooleanField(default=True)
    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)
    class Meta: ordering=['-created_at']
    def __str__(self): return self.name
