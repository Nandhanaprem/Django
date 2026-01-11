from django.shortcuts import render

# Create your views here.
def staffDashboard(request):
    return render(request,"staff-dashboard.html")