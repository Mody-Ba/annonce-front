import { Injectable } from "@angular/core";
import { Country } from "../models/country";
import { State } from "../models/state";

@Injectable({
    providedIn: 'root'
})
export class LocationMockRepository{
    private _countries: Country[] = [
        {
            id: "CA",
            name: "Canada"
        },
        {
            id: "US",
            name: "United States"
        }
    ];

    private _states: State[] = [
        {
            id: "QC",
            countryId: "CA",
            name: "Quebec"
        },
        {
            id: "ON",
            countryId: "CA",
            name: "Ontario"
        },
        {
            id: "NY",
            countryId: "US",
            name: "New York"
        }
    ];

    getCountries(): Country[]{
        return this._countries;
    }

    getStates(): State[]{
        return this._states;
    }

    getCountry(id: string): Country | undefined{
        return this._countries.find(c => c.id === id);
    }

    getCountryStates(countryId: string) : State[]{
        return this._states.filter(s => s.countryId === countryId);
    }

    getState(countryId: string, stateId: string) : State | undefined{
        return this._states.find(s => s.id === stateId && s.countryId === countryId);
    } 
}
