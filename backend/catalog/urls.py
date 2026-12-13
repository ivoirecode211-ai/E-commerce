from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, AdminTokenView
router=DefaultRouter(); router.register('products',ProductViewSet,basename='product')
urlpatterns=[path('auth/token/',AdminTokenView.as_view(),name='token'),path('',include(router.urls))]
