/**
 * EVERYTHING CLIENT-SPECIFIC LIVES HERE.
 * To pitch a new builder: change this file only. Brand, colours, projects, contact.
 * The names and projects below are SAMPLES for the demo, not a real company.
 */
export type Kind = 'tower' | 'twin' | 'villas' | 'commercial' | 'oasis' | 'plots' | 'crescent';
export interface Project {
  id: string;
  name: string;
  kind: Kind;            // which 3D building to draw
  place: string;
  status: 'Ready to move' | 'Under construction' | 'Launching soon';
  line: string;
  facts: [string, string][];
  options: string[];     // what a buyer can ask for in the enquiry
  images?: string[];     // optional client photos: put files in /public/photos and list '/photos/x.jpg'
}

export const brand = {
  name: 'The Landmark Developers',
  city: '',
  headline: 'Landmarks you can live in',
  intro: 'Apartments, villas and plotted land, built to stand out on the street and to feel calm inside.',
  phone: '',
  whatsapp: '',
  email: '',
  address: '[Office address]',
  rera: '[MahaRERA registration numbers]',
  since: '',
  colors: { ink: '#25282B', moss: '#3A3F43', bone: '#F2F2EF', mist: '#C9CBC8', brass: '#E3B23C',
    sky: '#DCE2E4', ground: '#C3C7C2', pad: '#D4D7D1', context: '#C9CED0', glass: '#5C6B73' }
};

// The Landmark Oasis is their real project (from the site hoarding). The others are DUMMY projects for the demo.
export const projects: Project[] = [
  {
    id: 'oasis', name: 'The Landmark Oasis', kind: 'oasis', place: '[Site location]', status: 'Under construction',
    line: 'Curved balconies on every floor, a tall glass spine down the middle and shops along the street.',
    facts: [['Homes', '2 & 3 BHK'], ['Floors', 'Shops + 10 floors'], ['Ground floor', 'Retail'], ['Possession', 'Ask the office']],
    options: ['2 BHK', '3 BHK', 'Shop']
  },
  {
    id: 'heights', name: 'Landmark Heights', kind: 'tower', place: 'City centre', status: 'Launching soon',
    line: 'A 32-storey tower that turns slightly with every floor, so each home faces a new view.',
    facts: [['Homes', '3 & 4 BHK'], ['Floors', '32'], ['Carpet', '1,350 to 2,000 sq ft'], ['Launch', '2027']],
    options: ['3 BHK', '4 BHK']
  },
  {
    id: 'enclave', name: 'Landmark Enclave', kind: 'plots', place: 'Highway side', status: 'Ready to move',
    line: 'Sixteen marked plots with clear titles, internal roads and a gated entrance. Build your own home.',
    facts: [['Type', 'Residential plots'], ['Plots', '16'], ['Plot size', '1,500 to 2,400 sq ft'], ['Status', 'Registry ready']],
    options: ['Plot']
  },
  {
    id: 'greens', name: 'Landmark Greens', kind: 'villas', place: 'Lake road', status: 'Under construction',
    line: 'Sixteen villas on tree-lined lanes, each with a private garden and plunge pool.',
    facts: [['Homes', '4 BHK villas'], ['Villas', '16'], ['Plot', '2,400 to 3,000 sq ft'], ['Possession', '2028']],
    options: ['4 BHK villa']
  },
  {
    id: 'hub', name: 'Landmark Business Hub', kind: 'commercial', place: 'Ring road', status: 'Launching soon',
    line: 'Stepped office floors with a terrace on every level, over a street of shops.',
    facts: [['Use', 'Offices & shops'], ['Office tower', '12 floors'], ['Units', '350 to 5,000 sq ft'], ['Launch', '2027']],
    options: ['Office', 'Shop']
  },
  {
    id: 'crescent', name: 'Landmark Crescent', kind: 'crescent', place: 'Riverside', status: 'Launching soon',
    line: 'A curved block that wraps around a central garden, so every home looks onto green.',
    facts: [['Homes', '2 & 3 BHK'], ['Floors', '9'], ['Carpet', '720 to 1,180 sq ft'], ['Launch', 'Mar 2027']],
    options: ['2 BHK', '3 BHK']
  },
  {
    id: 'twins', name: 'Landmark Twin Towers', kind: 'twin', place: 'Station road', status: 'Launching soon',
    line: 'Two 24-storey towers joined by a sky garden on the eighteenth floor.',
    facts: [['Homes', '2 & 3 BHK'], ['Towers', '2 × 24 floors'], ['Carpet', '760 to 1,250 sq ft'], ['Launch', 'Jun 2027']],
    options: ['2 BHK', '3 BHK']
  },
  {
    id: 'meadows', name: 'Landmark Meadows', kind: 'plots', place: 'Bypass road', status: 'Launching soon',
    line: 'A second plotted layout with wider internal roads and a park at the centre.',
    facts: [['Type', 'Residential plots'], ['Plots', '16'], ['Plot size', '1,200 to 3,000 sq ft'], ['Launch', 'Sep 2027']],
    options: ['Plot']
  }
];

/** About the company. Leave a field empty to hide it. SAMPLE copy for the demo. */
export const about = {
  title: 'We build the kind of building people give directions by',
  text: [
    'The Landmark Developers plans, builds and hands over homes, plots and shops. One team handles the land, the design, the construction and the paperwork, so buyers deal with the same people from booking to keys.',
    'Every project starts with clear land titles and approvals in place, and every buyer gets monthly photos from site.'
  ],
  founded: '',      // e.g. '2012'
  founder: '',      // e.g. 'Mr. A. B. Sharma'
  values: [['Clear titles', 'Land and approvals sorted before we sell a single home.'], ['Open pricing', 'One price sheet for everyone, with every charge written down.'], ['Site you can visit', 'Come any day; someone will walk you through the floors.']] as [string, string][]
};

/** New launches: what is done so far before launch. SAMPLE figures. */
export const launches: { id: string; date: string; stages: [string, number][] }[] = [
  { id: 'crescent', date: 'March 2027', stages: [['Land purchased', 100], ['Plans approved', 100], ['RERA registration', 70], ['Pre-launch bookings', 30]] },
  { id: 'twins', date: 'June 2027', stages: [['Land purchased', 100], ['Plans approved', 60], ['RERA registration', 10], ['Pre-launch bookings', 0]] },
  { id: 'heights', date: '2027', stages: [['Land purchased', 100], ['Plans approved', 85], ['RERA registration', 40], ['Pre-launch bookings', 15]] },
  { id: 'meadows', date: 'September 2027', stages: [['Land purchased', 100], ['Layout approved', 40], ['RERA registration', 0], ['Pre-launch bookings', 0]] }
];

export const process = [
  ['Land', 'We buy the land outright and finish the title and approvals before we announce.'],
  ['Design', 'Plans are drawn around light, air and how a family actually moves through a home.'],
  ['Build', 'Monthly site photos and a progress tracker for every buyer.'],
  ['Handover', 'Keys, documents and a society that is ready to run on day one.']
];

/** Construction tracker for the project being built. SAMPLE figures. */
export const progress = {
  project: 'The Landmark Oasis', updated: '[Month Year]', photo: true,
  stages: [['Foundation', 100], ['RCC structure', 85], ['Brickwork', 55], ['Plumbing & electrical', 15], ['Finishes & facade', 0]] as [string, number][]
};

export const amenities = ['Clubhouse', 'Infinity pool', 'Gym', 'Co-working lounge', 'Kids play area', 'Jogging track', 'Indoor games', 'Rooftop garden', 'EV charging', 'Rainwater harvesting', 'Solar common areas', '24×7 security'];

/** Places near the main project. angle = direction on the map in degrees (0 = north). */
export const landmarks: { name: string; minutes: number; angle: number }[] = [
  { name: 'Metro station', minutes: 6, angle: 40 }, { name: 'IT park', minutes: 12, angle: 120 },
  { name: 'International school', minutes: 8, angle: 210 }, { name: 'Hospital', minutes: 10, angle: 300 },
  { name: 'Airport', minutes: 35, angle: 75 }
];
