import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Country } from '../models/country';
import { State } from '../models/state';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
 
  constructor(
    private httpClient: HttpClient
  ) {}

  getCountries(){
    return this.httpClient.get<Country[]>('api/locations/countries');
  }

  getStates(countryId: string){
    return this.httpClient.get<State[]>(`api/locations/countries/${countryId}/states`);
  }
}
