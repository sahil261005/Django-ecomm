from django.shortcuts import render, get_object_or_404
from products.models import Product

# Create your views here.

def get_product(request, slug):
    try:
        product = get_object_or_404(Product, slug=slug)
        return render(request, 'products/product.html', {'product': product})
    except Exception as e:
        return render(request, 'products/product.html', {'product': None, 'error': str(e)})
