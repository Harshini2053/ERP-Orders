from rest_framework import viewsets, mixins
from rest_framework.response import Response
from django.http import HttpResponse
from .models import Supplier, Product, Stock, Order
from .serializers import (
    SupplierSerializer, ProductSerializer, OrderCreateSerializer, OrderReadSerializer
)
from .permissions import IsAdminOrReadOnly, CanListAllOrders


# Home endpoint for Inventory
def home(request):
    html = """
    <h1>Welcome to the ERP API</h1>
    <nav>
        <a href="/api/inventory/">Home</a> |
        <a href="/api/inventory/api/products/">Products</a> |
        <a href="/api/inventory/api/suppliers/">Suppliers</a> |
        <a href="/api/inventory/api/orders/">Orders</a>
    </nav>
    <p>Click a link to explore the API endpoints.</p>
    """
    return HttpResponse(html)

class SupplierViewSet(viewsets.ModelViewSet):
    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer
    permission_classes = [IsAdminOrReadOnly]


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.select_related('supplier', 'stock')
    serializer_class = ProductSerializer
    permission_classes = [IsAdminOrReadOnly]

    def perform_create(self, serializer):
        product = serializer.save()
        Stock.objects.create(product=product, quantity=0)


class OrderViewSet(viewsets.GenericViewSet,
                   mixins.CreateModelMixin,
                   mixins.ListModelMixin,
                   mixins.RetrieveModelMixin):
    queryset = Order.objects.all().prefetch_related('items__product')
    permission_classes = [CanListAllOrders]

    def get_serializer_class(self):
        if self.action == 'create':
            return OrderCreateSerializer
        return OrderReadSerializer

    def get_queryset(self):
        qs = super().get_queryset().order_by('-id')
        user = self.request.user
        if user.is_staff or user.groups.filter(name__in=['Manager']).exists():
            return qs
        return qs.filter(created_by=user)
