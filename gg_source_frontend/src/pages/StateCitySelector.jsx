import React, { useState, useEffect } from "react";
import Select from "react-select";


const StateCitySelector = () => {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const API_KEY = "YOUR_RAPIDAPI_KEY"; // yahan apni key daalni hai

  // 🏙️ Load states on mount
  useEffect(() => {
    fetch("https://wft-geo-db.p.rapidapi.com/v1/geo/countries/IN/regions", {
      headers: {
        "x-rapidapi-key": "22318d67a9msha836bf22aaea0b1p1e5aa4jsn947976424874",
        "x-rapidapi-host": "wft-geo-db.p.rapidapi.com",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const options = data.data.map((state) => ({
          label: state.name,
          value: state.code,
        }));
        setStates(options);
      })
      .catch((err) => console.error("State fetch error:", err));
  }, []);

  // 🏘️ Load cities when state selected
  const fetchCities = (stateCode) => {
    fetch(
      `https://wft-geo-db.p.rapidapi.com/v1/geo/countries/IN/regions/${stateCode}/cities?limit=50`,
      {
        headers: {
          "x-rapidapi-key": API_KEY,
          "x-rapidapi-host": "wft-geo-db.p.rapidapi.com",
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        const options = data.data.map((city) => ({
          label: city.name,
          value: city.name,
        }));
        setCities(options);
      })
      .catch((err) => console.error("City fetch error:", err));
  };

  return (
    <div className="flex flex-col gap-4 w-80">
      <Select
        options={states}
        value={selectedState}
        onChange={(state) => {
          setSelectedState(state);
          setSelectedCity(null);
          fetchCities(state.value);
        }}
        placeholder="Select State"
        isSearchable
      />

      <Select
        options={cities}
        value={selectedCity}
        onChange={setSelectedCity}
        placeholder={
          selectedState ? "Select City" : "Select a state first"
        }
        isDisabled={!selectedState}
        isSearchable
      />
    </div>
  );
};

export default StateCitySelector;
