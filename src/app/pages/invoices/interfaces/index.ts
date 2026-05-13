export interface Invoice {
  billingPeriod: {
    from: string;
    to: string;
  };
  documentName: string;
  downloadUrl: string;
  fileUploadDate: string;
}

export interface Invoices {
  continuationToken: string;
  list: Invoice[];
}
