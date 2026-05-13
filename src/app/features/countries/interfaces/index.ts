export interface ICountry {
  country: string;
  countryCode: string;
  phoneCode: string;
  // in case if libphonenumber-js don't know how to validate this country
  // use this field for additional validation
  validationCountryCode?: string;
}
