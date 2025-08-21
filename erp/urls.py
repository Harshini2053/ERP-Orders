from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.http import HttpResponse

# Simple homepage view
def erp_home(request):
    return HttpResponse(("""
        <h1>Welcome to the ERP API</h1>
        <ul>
            <li><a href="/api/inventory/products.json">Products</a></li>
            <li><a href="/api/inventory/suppliers.json">Suppliers</a></li>
            <li><a href="/api/inventory/orders.json">Orders</a></li>
        </ul>
    """))

urlpatterns = [
    path('', erp_home, name='erp_home'),
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # ERP app URLs
   # path('api/erp/', include('erp.urls')),

    # Inventory app URLs
    path('api/inventory/', include('inventory.urls')),
]
