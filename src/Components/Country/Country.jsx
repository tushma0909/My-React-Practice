import React from 'react';

const country = ({country}) => {
    console.log(country.flags.flags.png);
    return (
        <div className='card'>
            <img src={country.flags.flags.png} alt="country.flags.flags.alt" />
            <h3>Name:{country.name.common}</h3>
            <p>Population:{country.population.population}</p>
            <p>Capital:{country.capital.capital}</p>
        </div>
    );
};

export default country;