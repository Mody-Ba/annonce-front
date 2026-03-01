import { Country } from "./country";
import { Image } from "./image";
import { State } from "./state";
import { User } from "./user";

export interface Post{
    id: number,
    userId: number,
    title: string,
    shortDescription: string,
    longDescription: string,
    price: number,
    images: string[],
    availableDate: Date,
    isActive: boolean,
    views: number,
    addressLine: string,
    city: string,
    stateId: string,
    state?: State,
    countryId: string,
    country?: Country,
    user?: User,
}

export interface PostCreationDTO{
    title: string,
    shortDescription: string,
    longDescription: string,
    price: number,
    images: string[],
    availableDate: Date,
    addressLine: string,
    city: string,
    stateId: string,
    countryId: string,
    userId: number
}
