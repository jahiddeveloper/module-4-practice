import React from 'react';
import "./Country.css"

const Country = ({country}) => {
    console.log(country.name.official)

    const visitedHandler = () => {
        console.log("btn clicked")
    }


    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name : {country.name.common}</h3>
            <p>Population : {country.population.population}</p>
            <h4>Official Name : {country.name.official}</h4>
            <p>Area : {country.area.area} <b>To Compare :</b> {country.area.area > 300000 ? "Big Country" : "Small Country"}</p>

            <button onClick={visitedHandler}>Not Visited</button>
        </div>
    );
};

export default Country;