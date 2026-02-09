async function fetchJson(url) {
    const response = await fetch(url)
    const obj = await response.json()
    return obj
}

async function getDashboardData(query) {
    let getDestination;
    let getWeathers;
    let getAirports;
    try {
        [getDestination, getWeathers, getAirports] = await Promise.all([
            fetchJson(`http://localhost:3333/destinations?search=${query}`),
            fetchJson(`http://localhost:3333/weathers?search=${query}`),
            fetchJson(`http://localhost:3333/airports?search=${query}`)
        ])
    } catch (error) {
        throw new Error('Operazione fallita')
    }

    const destination = getDestination[0]
    const airports = getAirports[0]
    const weathers = getWeathers[0]

    const data = {
        city: destination.name,
        country: destination.country,
        temperature: weathers.temperature,
        weather: weathers.weather_description,
        airport: airports.name
    }
    return data
}

(async () => {
    try {
        const data = await getDashboardData('London')
        console.log('dashboard data:', data);
        console.log(
            `${data.city} is in ${data.country}.\n` +
            `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n` +
            `The main airport is ${data.airport}.\n`
        );
    } catch (error) {
        console.error("Destinazione non trovata")
    }
})()


