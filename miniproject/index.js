function getWeather() {
    //getting data from the input
    let city = document.getElementById("city")
    showWeather(city.value)


}


async function showWeather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'bd6ff67d9fmshf15df00ddb7596ep1b2b9djsn77ac9fabefe2',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        if(!response){
            throw new Error("Dano not valid")
        }
         const result = await response.json();
        //  console.log(result);
         
        getdata(result)
       
    } catch (error) {
        console.log(error);
    }
}


function getdata(result) {

    let item = document.getElementById("main")
    item.innerHTML =
        `<p>city: ${result.name}</p>
    <p>temparature: ${result.main.temp}</p>
    `


}