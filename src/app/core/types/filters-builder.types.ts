export type TFilterBuilder<FormData, Filter> = {
  build: (value: any) => Filter | Filter[] | null | undefined;
  get: (data: Partial<FormData>) => any;
};
