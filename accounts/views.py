from django.shortcuts import render
from django.http import HttpResponse

# Create your views here.

def login_page(request):
    try:
        return render(request, 'accounts/login.html')
    except Exception as e:
        # If template fails, return simple HTTP response
        return HttpResponse(f"""
        <h1>Login Page</h1>
        <p>Template error: {str(e)}</p>
        <p>This means the login URL is working, but there's a template issue.</p>
        """)

def test_view(request):
    return HttpResponse("<h1>Accounts app is working!</h1>")

def simple_test(request):
    return render(request, 'accounts/simple_test.html')