export type TQueryParams = {
  continuationToken?: string;
};

export type TParams = {
  websiteId: string;
};

export type TPatchStatusBody = {
  reason: string;
  status: string;
};
