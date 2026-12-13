from rest_framework import serializers
from .models import Product
class ProductSerializer(serializers.ModelSerializer):
    image_file=serializers.ImageField(write_only=True, required=False, allow_null=True)
    image=serializers.SerializerMethodField()
    class Meta:
        model=Product
        fields=['id','name','category','price','old_price','description','tag','image','image_url','image_file','is_active','created_at','updated_at']
    def get_image(self,obj):
        request=self.context.get('request')
        if obj.image:
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ''
    def create(self,validated_data):
        upload=validated_data.pop('image_file',None)
        if upload: validated_data['image']=upload
        return super().create(validated_data)
    def update(self,instance,validated_data):
        upload=validated_data.pop('image_file',None)
        if upload: instance.image=upload
        return super().update(instance,validated_data)
