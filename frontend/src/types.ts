import React from 'react';

export interface Dossier {
  id: string;
  title: string;
  summary: string;
  status: 'Verified' | 'Under Investigation' | 'Disputed';
  truthScore: number;
  date: string;
  image?: string;
}

export interface Metric {
  label: string;
  value: string | number;
  subtext?: string;
}

export const DOSSIERS: Dossier[] = [
  {
    id: 'GD-8902',
    title: 'The Silent Migration of Sovereign Wealth in Sub-Saharan Lithium Fields',
    summary: 'Financial footprints suggest a coordinated consolidation of mining rights by shell entities linked to maritime conglomerates. Data points indicate a 400% increase in regional satellite traffic.',
    status: 'Verified',
    truthScore: 94,
    date: '08.24.23',
    image: 'https://picsum.photos/seed/lithium/400/300'
  },
  {
    id: 'GD-1044',
    title: 'Algorithm Leak: Neural Network Bias in Predictive Policing Frameworks',
    summary: 'A whistleblower from the "Aegis Project" has leaked internal logs showing deliberate weighting factors assigned to specific socio-economic zones. Verification of source identity is ongoing.',
    status: 'Under Investigation',
    truthScore: 42,
    date: '09.12.23',
    image: 'https://picsum.photos/seed/chip/400/300'
  },
  {
    id: 'GD-0821',
    title: 'Satellite Imagery of Disused Alpine Bunkers Shows Fresh Thermal Activity',
    summary: 'Initial reports suggested high-level activity. However, local seismic data indicates geothermal venting rather than human occupation. The "Dossier" has downgraded this lead.',
    status: 'Disputed',
    truthScore: 12,
    date: '10.05.23',
    image: 'https://picsum.photos/seed/bunker/400/300'
  }
];
