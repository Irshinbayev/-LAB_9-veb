from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('projects/<int:project_id>/', views.project_detail, name='project_detail'),
    path('info/', views.info, name='info'),
    path('contact/', views.contact, name='contact'),
]