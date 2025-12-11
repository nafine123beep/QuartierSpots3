import { Spot } from './types';

export const INITIAL_SPOTS: Spot[] = [
  {
    id: '1',
    description: "Spielzeug & Bücher",
    address: "Rüsternweg 50, Nürnberg",
    lat: 49.417652,
    lng: 11.055152,
    name: "Max Mustermann",
    contact: "max@test.de",
    consent: true
  },
  {
    id: '2',
    description: "Vintage Kleidung",
    address: "Heisterstraße 60, Nürnberg",
    lat: 49.423576,
    lng: 11.062553,
    name: "Anna Schmidt",
    contact: "0170-1234567",
    consent: true
  },
  {
    id: '3',
    description: "Omas Geschirr",
    address: "Mustergasse 12, Nürnberg",
    lat: 49.4200,
    lng: 11.0600,
    name: "",
    contact: "",
    consent: true
  }
];

export const COLORS = {
  primary: '#003366',
  accent: '#FFCC00',
  danger: '#dc3545',
  success: '#28a745',
};

// Center of Werderau, Nürnberg for initial map view
export const MAP_CENTER: [number, number] = [49.42, 11.06];
