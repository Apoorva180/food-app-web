import { Autocomplete, TextField } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { placesBengaluru, placesMangalore } from '../../data/placesAuto';
import { setPlace } from '../../redux/reducers/placeAutoCompleteSlice';
import './searchBarForPlace.css'

const SearchBarForPlace = () => {
    const dispatch = useDispatch();
    // Always default to the full Bengaluru list
    const [place, setplace] = useState<any>(placesBengaluru);

    // Try to refine list based on user's GPS coordinates
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function (position) {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    // South Bengaluru approximate bounds: lat < 12.90
                    if (lat < 12.90 && lng > 77.55) {
                        setplace(placesMangalore);
                    } else {
                        setplace(placesBengaluru);
                    }
                },
                function () {
                    // Geolocation denied or unavailable — use full Bengaluru list
                    setplace(placesBengaluru);
                }
            );
        }
    }, []);

    let placeValueFromRedux = useSelector((state: any) => state && state.placeAuto && state.placeAuto.placeValue)

    const [placeName, setplaceName] = useState<any>(placeValueFromRedux || 'Koramangala');

    useEffect(() => {
        dispatch(setPlace(placeName));
    }, [placeName, dispatch])

    return (
        <>
            <Autocomplete
                disableClearable
                disablePortal
                id="location-select"
                options={place}
                sx={{
                    width: "100%",
                    bgcolor: "#FFF",
                    borderRadius: "10px",
                    boxShadow: "0 2px 10px 0 rgba(0,0,0,0.1)",
                    outline: "none",
                    border: "none"
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        label=""
                        placeholder="Select your area in Bengaluru"
                    />
                )}
                value={placeName}
                onChange={(event: any, newValue: any) => setplaceName(newValue)}
            />
        </>
    )
}

export default SearchBarForPlace;
