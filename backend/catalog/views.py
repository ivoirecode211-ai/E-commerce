
from django.contrib.auth import get_user_model
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import Product
from .serializers import ProductSerializer
from .permissions import IsAdminOrReadOnly


class AdminTokenSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        identifier = attrs.get(self.username_field)

        if identifier and "@" in identifier:
            User = get_user_model()
            users = User.objects.filter(email__iexact=identifier)

            if users.count() != 1:
                raise AuthenticationFailed("Identifiants incorrects.")

            attrs[self.username_field] = users.first().get_username()

        data = super().validate(attrs)

        if not self.user.is_staff:
            raise AuthenticationFailed(
                "Ce compte n'a pas les droits administrateur."
            )

        return data


class AdminTokenView(TokenObtainPairView):
    permission_classes = [AllowAny]
    serializer_class = AdminTokenSerializer


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        qs = Product.objects.all()

        if not (
            self.request.user
            and self.request.user.is_authenticated
            and self.request.user.is_staff
        ):
            qs = qs.filter(is_active=True)

        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')

        if category:
            qs = qs.filter(category__iexact=category)

        if search:
            qs = qs.filter(name__icontains=search)

        return qs
