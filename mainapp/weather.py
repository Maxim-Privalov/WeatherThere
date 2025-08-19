import requests

class getAllWeather:

	def __init__(self, location, app_id='5e6dc27e787b1c8349ca8a9344abedbc', lang="ru", units='metric'):
		self.location = location
		self.app_id = app_id 
		self.units = units
		self.lang = lang
		self.exceptions = None

		try:
			#getting data from api
			self.weather_data = requests.get("http://api.openweathermap.org/data/2.5/forecast",
				params={
					"q": self.location,
					"lang": self.lang,
					"units": self.units,
					"appid": self.app_id,
				}).json()
			
			if self.weather_data["cod"] != '200':
				self.exceptions = {"code": 400, "message": "Error 400: Bad request"}

		except Exception as ex:
			self.exceptions = ex

	#spliting weather data for export
	def temperature(self):
		try:
			
			if self.exceptions == None:
				temperatures = []
				for i in range(len(self.weather_data["list"])):
					container_data = {}
					container_data["date"] = self.weather_data["list"][i]["dt_txt"]
					container_data["temp"] = self.weather_data["list"][i]["main"]["temp"]
					container_data["feels_like"] = self.weather_data["list"][i]["main"]["feels_like"]
					temperatures.append(container_data)

				return temperatures

		except Exception as ex:
			return None

	def conditions(self):
		try:
			
			if self.exceptions == None:
				weather_data = []
				for i in range(len(self.weather_data["list"])):
					container_data = {}
					container_data["date"] = self.weather_data["list"][i]["dt_txt"]
					container_data["condition"] = self.weather_data["list"][i]["weather"][0]["description"]
					container_data["wind_speed"] = self.weather_data["list"][i]["wind"]["speed"]
					container_data["pressure"] = self.weather_data["list"][i]["main"]["pressure"]
					weather_data.append(container_data)

				return weather_data

		except Exception as ex:
			return ex
