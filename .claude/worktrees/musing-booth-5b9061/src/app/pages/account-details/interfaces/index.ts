export interface IContactInformation {
  countryCode: string;
  name: string;
  phoneNumber: string;
  telegram: string;
  workEmail: string;
  physicalBusinessAddress: string;
}

export interface ICompanyInformation {
  countryOfIncorporation: string;
  dateOfIncorporation: string;
  legalName: string;
  registrationNumber: string;
}

export interface IAccountDetails {
  companyInformation: ICompanyInformation;
  contactInformation: IContactInformation;
}
