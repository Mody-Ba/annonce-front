import { Country } from "./country";
import { State } from "./state";

export interface User{
    id: number,
    username: string,
    password: string,
    email: string,
    firstName: string,
    lastName: string,
    addressLine: string,
    phoneNumbers: string[],
    city: string,
    stateId: string,
    state? : State,
    countryId: string,
    country?: Country
}
