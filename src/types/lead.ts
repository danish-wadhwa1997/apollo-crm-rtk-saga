
export enum ILeadStatus {
  NEW = "new",
  CONTACTED = "contacted",
  CONVERTED = "converted",
  LOST = "lost",
}

export interface ILead {
  id: string;
  name: string;
  email: string;
  status: ILeadStatus;
  createdAt: string;
  notes: string;
}


export interface FetchError {
  status: boolean;
  errorInfo: string;
}