import { AbstractControl, FormArray, ValidationErrors } from "@angular/forms";

export const minLenghtArray = (min: number) => (control: AbstractControl): ValidationErrors | null => {
    if (control instanceof FormArray) {
        return control.length >= min ? null : { minlength: { requiredLength: min, actualLength: control.length } };
    }
    return null;
}