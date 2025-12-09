import { use } from "react"
import Country from '../Country/Country'

export default function Countries({countriesPromise}) {
    const countriesData =use(countriesPromise)
    const countries = countriesData.countries

    return (
        <div>
        <h2>In the Countries: {countries.length} </h2>
        {
            countries.map(country => <Country key={country.cca3.cca3} country={country}></Country>)
        }
        </div>
    )
}
  