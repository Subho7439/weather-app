import React, { useEffect,useState } from 'react'
import "./App.css"
const App = () => {
  const [City,setCity] = useState("Kolkata")
  const [WeatherData,setWeatherData] = useState(null)
  let currentDate = new Date()
  let months = ["January","February","March","April","May","june","July","August","September","October","November","December"]
  let Month = months[currentDate.getMonth()]
  let Day = currentDate.getDate()
  let Year = currentDate.getFullYear()
  let formatted = `${Month} ${Day},${Year}`
  let Api_Key = '326188c36d2ec176c174a49d06d3d316'
 
  const fetchWeatherData = async () => {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${Api_Key}`)
      const data = await response.json()
      setWeatherData(data)
      console.log(data)
      console.log(data.name)
    } catch (error) {
     console.log(error) 
    }
     
  }
  useEffect(() => 
    {fetchWeatherData()}
  ,[])
  function handleSubmit(e){
      e.preventDefault()
      fetchWeatherData()
  }
  function getImageIcon(main){
    switch(main){
      case "Clouds" : return "https://static.vecteezy.com/system/resources/previews/000/391/866/original/illustration-of-cloud-icon-vector.jpg";
      case "Rain" : return "https://th.bing.com/th/id/OIP.s7BrrEFFXTfTUOEHlxeACQHaHa?w=200&h=200&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1";
      case "Mist" : return "https://th.bing.com/th/id/OIP.ilx9xbslofoCjQWhbORTnQHaHa?w=200&h=201&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1";
      case "Haze" : return "https://th.bing.com/th?q=Background+Less+Haze+Icon&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&ucfimg=1&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247";
      default : null;
    }
  }
  return (
    <div id='hi'>
      {WeatherData && (
        <>
          <h5>{formatted}</h5>
          <h2>{WeatherData.name}</h2>
          <img id="ki" src={getImageIcon(WeatherData.weather[0].main)} />
          <h1>{WeatherData.main.temp}F</h1>
          <h5>{WeatherData.weather[0].main}</h5>
          <form onSubmit={handleSubmit}>
          <div id="pi">
          <input id="siuu" type="text" placeholder='enter the city name here'  onChange={(e)=>{setCity(e.target.value)}}/>
          <button id="ji" type='submit'>get</button>
          </div>
          </form>
       </>


      )}

      
      
    </div>
  )
}

export default App
