from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return request.user and request.user.is_staff

class CanListAllOrders(BasePermission):
    def has_permission(self, request, view):
        # Anyone authenticated can create orders; list requires admin/manager
        if view.action == 'create':
            return True
        if view.action in ['list']:
            return request.user.is_staff or request.user.groups.filter(name__in=['Manager']).exists()
        return True
    # Non-admin/manager can see only their own order
    def has_object_permission(self, request, view, obj):
        if request.user.is_staff or request.user.groups.filter(name__in=['Manager']).exists():
            return True
        return obj.created_by == request.user