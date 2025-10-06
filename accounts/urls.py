from django.urls import path
from accounts.views import login_page, test_view, simple_test

urlpatterns = [
    path('login/', login_page, name='login'),
    path('test/', test_view, name='test'),
    path('simple/', simple_test, name='simple_test'),
]

