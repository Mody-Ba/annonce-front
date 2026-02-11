import { Country } from "./country";
import { State } from "./state";

export interface User{
    id: number,
    username: string,
    email: string,
    firstName: string,
    lastName: string,
    phoneNumber: string,
    addressLine: string,
    city: string,
    stateId: string,
    state?: State
    countryId: string,
    country?: Country
}