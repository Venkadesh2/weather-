

let button=document.querySelector('.btun')

button.addEventListener('click',()=>{

    let country_name= document.querySelector('.search_input').value
    console.log(country_name);
    let fetchs=fetch(`https://api.openweathermap.org/data/2.5/weather?q=${country_name}%20&appid=032f5e373e161ea2b5c7cb82d293960c&units=metric`)
    fetchs.then((res)=>{
        console.log(res);
        if (res.status==404){
            alert("Invalid Data Enter Again ")
        }
        else{
        jsonData=res.json()
        console.log(jsonData);
        jsonData.then((data)=>{

            console.log(data)

            let country=document.querySelector('.country')
            let tempertage=document.querySelector('.tempspan')
            let img_weather=document.querySelector(".weather_re")
            country.textContent=data.name
            tempertage.textContent=data.main.temp.toFixed(1)
            console.log(data.weather[0].main);
            console.log(img_weather);    
            
            if (data.weather[0].main=='Clouds'){
                img_weather.src="img/clouds.png";
            }
            else if(data.weather[0].main=='Clear'){
                img_weather.src="img/clear.png";
            }
            else if(data.weather[0].main=='Drizzle'){
                img_weather.src="img/drizzle.png";
            }
            else if(data.weather[0].main=='Mist'){
                img_weather.src=`img/mist.png`;
            }
            else if(data.weather[0].main=='Rain'){
                img_weather.src=`img/rain.png`;
            }
            else if(data.weather[0].main=='Snow'){
                img_weather.src=`img/snow.png`;
            }

            //WIND
            let hum_text=document.querySelector('.hum_text')

            let kmspeed=document.querySelector('.kmspeed')
            
            hum_text.textContent=data.main.humidity

            kmspeed.textContent=data.wind.speed
        })
    
    }
    })
    
        
})



