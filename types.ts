export interface Spot {
  id: string;
  description: string;
  address: string;
  lat: number;
  lng: number;
  name: string;
  contact: string;
  consent: boolean;
}

export interface EventData {
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  link: string;
}

export enum ViewState {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  DASHBOARD = 'DASHBOARD',
  VISITOR = 'VISITOR',
}

export enum VisitorTab {
  LIST = 'LIST',
  MAP = 'MAP',
  ADD = 'ADD',
  DELETE = 'DELETE',
}
