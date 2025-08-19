from django.urls import re_path, path
from mainapp import views

urlpatterns = [
	re_path(r'^$', views.index, name="home"),
	path('data-weather&city=<str:city>/', views.getWeather),
]