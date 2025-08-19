// import weather data and return promise
function getWeatherData(city) {
	const city_url = `data-weather&city=${city}`;

	return new Promise((resolve, reject) => {
	fetch(city_url, {
		}).then((response) => response.json()).then(function(data) {
  			resolve({"temperature": data["data"][0], "condition": data["data"][1]});

		}).catch(function(error) {
			reject(error);
		})
	})
}

window.onload = function() {
	// DOM customiztion and adding functions
	var current_city = "";
	Object.values = Object.values || (obj => Object.keys(obj).map(key => obj[key]));

	var weather_container = document.querySelectorAll(".weather-container")[0].style.display = "inline-block";
	var notice_loading_message = document.querySelectorAll(".notice__loading")[0].style.display = "block";
	var animation_block = document.querySelectorAll(".animation-block")[0].style.display = "flex";

	var transfer_button = document.querySelectorAll("#weather_transfer");
	var header_banner = document.querySelectorAll(".header-banner");

	//transfer arrow button
	if (transfer_button.length > 0 && header_banner.length > 0) {
		transfer_button[0].onclick = function() {
			window.scrollTo(0, header_banner[0].scrollHeight);
		}

	}
	// date structures:

	//months and their codes for calculations 
	const calendar_dates = [
							["января", 1], 
							["февраля", 4], 
							["марта", 4], 
							["апреля", 0],
							["мая", 2],
							["июня", 5],
							["июля", 0], 
							["августа", 3], 
							["сентября", 6],
							["октября", 1], 
							["ноября", 4], 
							["декабря", 6]
						];

	//also for days of the week			
	const days_of_week = {0: "Суббота", 1: "Воскресенье", 2: "Понедельник", 3: "Вторник", 4: "Среда", 5: "Четверг", 6: "Пятница"};

	
	function style_last_block() {
		// customizing styles for a incomplete last weather block
		var block_container = document.getElementsByClassName("block-container");
			
			const window_width = window.innerWidth;
			if (block_container.length > 0 && block_container[4] != undefined) {
				const weather_block = Array.from( 
					document.querySelectorAll(".weather-block")
				).pop();
				//set last box position
				let elempoint = window_width - (Number(weather_block.offsetLeft) + Number(weather_block.style.width) + 10);
				// checking breakpoint
				if (elempoint <= 180) {
					block_container[4].style.boxShadow = "inset 1px 0px 5px black";
				}
				else {
					block_container[4].style.boxShadow = "inset 0px 0px 0px transparent";
				}
			
			}
	}

	var search_field = document.querySelectorAll("#search_field");
	var search_button = document.querySelectorAll("#search_button");
	// search event
	if (search_field.length > 0 && search_button.length > 0 && header_banner.length > 0) {
		search_button[0].onclick = function() {
			// Raise the first letter to uppercase:
			var block_container = document.getElementsByClassName("block-container");
			current_city_split = search_field[0].value.split("");
			current_city_split[0] = current_city_split[0].toUpperCase();
			current_city = current_city_split.join("");
			//send name of the city to a search function 
			app.getweather(current_city);

			window.scrollTo(0, 700);
			//styling last block
			style_last_block();
			
		}
	}
	window.onresize = function() {
		// styling last block if window width was been changed
		style_last_block();
	}
	

	
	// vue instance
	var app = new Vue({
		el: "#app",
		delimiters: ["[[", "]]"],
		data: {
			is_load: null,
			animation: true,
			city: '',
			days: null,
			dates: null,
			city: null,
			error: null,
		},
		methods: {
			getweather: function(city) {
				// initialization variables
				var is_loading = null;
				this.city = city;
				this.is_load = undefined;
				var error_message = document.querySelectorAll(".error-message");
				error_message[0].style.display = "none";

			getWeatherData(city).then((response) => {
				// getting data
				var days_hours = [];
				var date = {};
				try {
					// change the weather object for output
					for (var i = 0; i < response["temperature"].length; i++) {
						days_hours.push(response["temperature"][i]["date"].split(" "));
					}
					for (var d = 0; d < days_hours.length; d++) {

						let temperature = response["temperature"][d]["temp"];
						let feels_like = response["temperature"][d]["feels_like"];
						let wind_speed = response["condition"][d]["wind_speed"];
						let pressure = response["condition"][d]["pressure"];
						let condition = response["condition"][d]["condition"];

						let day = days_hours[d][0];
						let hour = [
							{
						"hour": days_hours[d][1], 
						"temp": temperature, 
						"feels_like": feels_like, 
						"wind_speed": wind_speed, 
						"pressure": pressure, 
						"condition": condition
							}
						];

						if (d != 0 && days_hours[d][0] == days_hours[d - 1][0]) {
							date[day].push(hour);				
						} else {
							date[day] = [];
							date[day].push(hour);
						}
					}

					this.days = Object.values(date);


					// customizing date and adding the days of the week
					var num_dates = Object.keys(date);
					this.dates = new Array();

					for (let n = 0; n < num_dates.length; n++) {

						let date_part = num_dates[n].split("-");
						let month = calendar_dates[Number(date_part[1]) - 1];
						let day = Number(date_part[2]);
						let year = date_part[0];

						// calculations to get the days of the week
						// Year code = (6 + lastTwoDigitsOfTheYear + lastTwoDigitsOfTheYear / 4) % 7
						// Weel code = (dayOfTheMonth + TheCodeOfMonth + YearCode) % 7
						let year_split = year.split("").slice(-2).join("");
						let year_code = (6 + Number(year_split) + Number(year_split) / 4) % 7;

						// if the year is a leap year, then add 1
						var leap_year = ( (Number(year) % 4) == 0) ? 1 : 0;
						var week_code = Math.floor((day + month[1] + year_code) % 7) + leap_year;
						week_code = (week_code == 7) ? 0 : week_code;

						var day_of_week = days_of_week[week_code];
						day_of_week = (n == 0) ? "Сегодня" : day_of_week;
						day_of_week = (n == 1) ? "Завтра" : day_of_week;
					
						var new_date = `${String(day_of_week)} ${String(day)} ${String(month[0])} ${String(year)}`;


						this.dates.push(new_date);
					}
					is_loading = true;

				} catch (e) {
					// error handling
					is_loading = null;
					error_message[0].style.display = "inline-block";
					error_message[0].innerHTML = "Данный регион не найден";
				}
				this.is_load = is_loading;


				})
			}
		}
	})
}