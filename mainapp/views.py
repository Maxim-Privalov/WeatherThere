from django.shortcuts import render
from django.http import JsonResponse
from mainapp import weather

# Create your views here.
def index(request):
	return render(request, 'index.html')

def getWeather(request, city):
	weather_data = weather.getAllWeather(city)
	data = [weather_data.temperature(), weather_data.conditions()]

	return JsonResponse(
		{
		"data": data, 
		}, 
		status=200)
