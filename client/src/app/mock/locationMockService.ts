import { HttpRequest, HttpResponse } from "@angular/common/http";
import { MockService } from "./mockInterceptor";
import { Country } from "../models/country";
import { State } from "../models/state";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root',
})
export class LocationMockService implements MockService{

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
        }
    ];

    handle(req: HttpRequest<any>): HttpResponse<any> {
        let match;
        if(req.url === 'api/locations/countries' && req.method === 'GET')
            return this.getCountries();
        if((match = req.url.match(/api\/locations\/countries\/([A-Z,a-z]{2})\/states/)?.[1]) && req.method === 'GET')
            return this.getStates(match);

        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        });
    }

    private getCountries() : HttpResponse<Country[]>{
        return new HttpResponse({
            status: 200,
            body: this._countries
        });
    }

    private getStates(countryId: string): HttpResponse<State[]>{
        const country = this._countries.find(c => c.id === countryId);
        if(!country){
            return new HttpResponse({
                status: 404
            });
        }

        const states = this._states.filter(s => s.countryId === countryId);

        if(states){
            return new HttpResponse({
                status: 200,
                body: states
            });
        }

        return new HttpResponse({
            status: 404
        });
    }

}