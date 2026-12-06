import type { Venture, TeamMember, VentureKind, Industry, Country, Market, VentureStatus, OwnershipType } from '../types/dashboard';
const shippingxLogo = '/social/shippingx-logo3-trimmed.png';
import codeEntropyLogo from '../assets/images/code-entropy-logo.webp';
const venturetokenMark = '/social/venturetoken-mark-line.svg';
import balderxLogo from '../assets/images/balderx-logo.png';
const aprikosMedicalLogo = '/social/aprikosmedical-logo-white.svg';

// =============================================================================
// VENTURES - Our Venture Structure
// =============================================================================

export const ventures: Venture[] = [
  // VENTURE: Mashwara AI
  {
    id: 'mashwara-ai',
    proof: '1,000+ doctors onboarded',
    regions: 'PK',
    name: 'Mashwara AI',
    tagline: 'AI-driven healthcare solutions for emerging markets',
    kind: 'venture',
    industry: 'healthtech',
    hqCountry: 'PK',
    markets: ['PK', 'MENA'],
    status: 'building',
    ownershipType: 'core',
    aprikosRole: 'Venture Builder',
    logo: '/social/mashwara-wordmark-trimmed.png',
    links: [
      { label: 'Website', url: 'https://mashwara.ai', type: 'website' }
    ],
    balderxUrl: 'https://balderx.com/projects/mashwara-ai',
    statusText: 'Live Beta',
    details: {
      highlights: ['AI/ML platform', 'Healthcare communication', 'Emerging markets']
    }
  },
  
  // VENTURE: ShippingX
  {
    id: 'shippingx',
    proof: 'BaFin tied agent via BMCP',
    regions: 'NO · EU',
    name: 'ShippingX',
    tagline: 'Tokenized maritime debt for professional investors',
    kind: 'venture',
    industry: 'fintech',
    hqCountry: 'DE',
    markets: ['EU', 'GLOBAL'],
    status: 'building',
    ownershipType: 'strategic',
    aprikosRole: 'Venture Builder',
    logo: shippingxLogo,
    links: [
      { label: 'Website', url: 'https://shippingx.io', type: 'website' }
    ],
    balderxUrl: 'https://balderx.com/projects/shippingx',
    statusText: 'First issuance Q4 2026',
    details: {
      highlights: ['Maritime finance', 'Tokenized notes', 'BaFin tied agent via BMCP']
    }
  },
  
  // VENTURE: Venturetoken
  {
    id: 'venturetoken',
    proof: 'Listed on NBX',
    regions: 'NO',
    name: 'Venturetoken',
    tagline: "Norway's first MiCA-notified utility token",
    kind: 'venture',
    industry: 'web3',
    hqCountry: 'NO',
    markets: ['EU', 'GLOBAL'],
    status: 'live',
    ownershipType: 'core',
    aprikosRole: 'Venture Builder · Operating Partner',
    logo: venturetokenMark,
    links: [
      { label: 'Website', url: 'https://venturetoken.io', type: 'website' }
    ],
    balderxUrl: 'https://balderx.com/projects/venturetoken',
    details: {
      highlights: ['MiCA-notified white paper', 'Listed on NBX', 'Proof-of-Engagement rewards']
    }
  },
  
  // VENTURE: BalderX
  {
    id: 'balderx',
    name: 'BalderX',
    tagline: 'Tokenized investment platform for alternative assets',
    kind: 'venture',
    industry: 'fintech',
    hqCountry: 'NO',
    markets: ['EU', 'GLOBAL'],
    status: 'live',
    ownershipType: 'majority',
    aprikosRole: 'Venture Builder · Operating Partner',
    logo: balderxLogo,
    links: [
      { label: 'Platform', url: 'https://balderx.com', type: 'website' }
    ],
    details: {
      highlights: ['Tokenized investments', 'Alternative assets', 'Regulated platform']
    }
  },
  
  // VENTURE: Nayapaisa
  {
    id: 'nayapaisa',
    regions: '',
    name: 'Nayapaisa',
    tagline: 'Digital asset exchange',
    kind: 'venture',
    industry: 'fintech',
    hqCountry: 'NO',
    markets: ['NO'],
    status: 'building',
    ownershipType: 'core',
    aprikosRole: 'Venture Builder',
    logo: '/social/nayapaisa-logo.svg',
    links: [
      { label: 'Website', url: 'https://nayapaisa.pk', type: 'website' }
    ],
    jvPartner: { name: 'NBX', url: 'https://nbx.com', logo: '/social/nbx-logo.svg' },
    statusText: 'JV signed',
    details: { highlights: ['50/50 joint venture with NBX', 'Joint venture agreement signed', 'NOC application filed, subject to regulatory approval'] },
  },

  // VENTURE: Mashwara MED
  {
    id: 'mashwara-med',
    proof: 'Licensed distributor, Punjab',
    regions: 'PK',
    name: 'Mashwara MED',
    tagline: 'Licensed health product distributor and online marketplace',
    kind: 'venture',
    industry: 'healthtech',
    hqCountry: 'PK',
    markets: ['PK'],
    status: 'live',
    ownershipType: 'core',
    aprikosRole: 'Venture Builder',
    logo: '/social/mashwaramed-logo.png',
    links: [
      { label: 'Website', url: 'https://mashwaramed.com', type: 'website' }
    ],
    details: {
      highlights: ['Licensed distributor', 'Online marketplace', 'Supplements and medical devices']
    }
  },

  // VENTURE: Aprikos Medical
  {
    id: 'aprikos-medical',
    regions: 'NO · Global',
    name: 'Aprikos Medical',
    tagline: 'MDR-certified Norwegian medical device manufacturer',
    kind: 'venture',
    industry: 'medtech',
    hqCountry: 'NO',
    markets: ['NO', 'EU', 'GLOBAL'],
    status: 'live',
    ownershipType: 'strategic',
    aprikosRole: 'Venture Builder · Strategic Stake',
    logo: aprikosMedicalLogo,
    links: [
      { label: 'Website', url: 'https://aprikosmedical.com', type: 'website' }
    ],
    details: {
      highlights: ['Medical devices', 'MDR certified', 'Global distribution']
    }
  },

  // VENTURE: Pharmesa
  {
    id: 'pharmesa',
    proof: 'Proponent in Norwegian pharmacies',
    regions: 'NO · PK',
    name: 'Pharmesa',
    tagline: 'Pharmaceutical launch platform MENA-SA',
    kind: 'venture',
    industry: 'medtech',
    hqCountry: 'NO',
    markets: ['NO', 'EU', 'MENA'],
    status: 'building',
    ownershipType: 'core',
    aprikosRole: 'Venture Builder',
    logo: '/social/pharmesa-logo-transparent.png',
    links: [],
    jvPartner: { name: 'Pharma Nordic', url: 'https://pharmanordic.no', logo: '/social/pharma-nordic-logo.png' },
    details: { highlights: ['Proponent nasal spray', 'JV with Pharma Nordic', 'Nordic launch, MENA-SA expansion'] },
  },

  // VENTURE: TomErik
  {
    id: 'tomerik',
    proof: 'Checks IFC models against TEK17',
    regions: 'NO',
    name: 'TomErik',
    tagline: 'AI property adviser for buying, building and selling in Norway',
    kind: 'venture',
    industry: 'proptech',
    hqCountry: 'NO',
    markets: ['NO'],
    status: 'live',
    ownershipType: 'majority',
    aprikosRole: 'Venture Builder',
    logo: '/social/tomerik-logo-light.svg',
    links: [
      { label: 'Website', url: 'https://tomerik.com', type: 'website' }
    ],
    details: {
      highlights: ['Agentic property adviser', 'IFC model checks against TEK17', 'Public data from Kartverket, SSB and PBE']
    }
  },

  // VENTURE: Kinetic
  {
    id: 'kinetic-energy',
    regions: 'PK',
    name: 'Kinetic',
    tagline: 'Performance drink',
    kind: 'venture' as VentureKind,
    industry: 'industry' as Industry,
    hqCountry: 'PK' as Country,
    markets: ['NO', 'GLOBAL'] as Market[],
    status: 'building' as VentureStatus,
    statusText: 'Pre-launch',
    ownershipType: 'core' as OwnershipType,
    aprikosRole: 'Venture Builder',
    logo: '/social/kinetic-logo-white.png',
    links: [
      { label: 'Website', url: 'https://kineticfoods.pk', type: 'website' as const }
    ],
    scriptTagline: 'on a lighter note',
    flavor: 'Kiwi · Lime',
    launchDate: 'H1 2027',
    details: { highlights: ['Performance drink', 'Consumer brand'] },
  },

  // HUB: Code Entropy
  {
    id: 'code-entropy',
    name: 'Code Entropy',
    tagline: 'Our production hub for AI and Web3 development',
    kind: 'hub',
    industry: 'software',
    hqCountry: 'PK',
    markets: ['GLOBAL'],
    status: 'live',
    ownershipType: 'in-house',
    aprikosRole: 'Venture Builder · Operating Partner',
    logo: codeEntropyLogo,
    links: [
      { label: 'Website', url: 'https://codentropy.io', type: 'website' }
    ],
    details: {
      highlights: ['Full-stack development', 'AI/ML capabilities', 'Web3 solutions']
    }
  },
];

// =============================================================================
// CORE TEAM (for "Core Functions" section)
// =============================================================================

export const coreTeam: TeamMember[] = [
  {
    id: 'robert',
    name: 'Robert Lyngmoe',
    role: 'Finance & Operations',
    department: 'core',
    country: 'NO',
  },
  {
    id: 'sara',
    name: 'Sara Rana',
    role: 'Marketing & Growth',
    department: 'core',
    country: 'NO',
  },
];

// =============================================================================
// HELPERS
// =============================================================================

export const getVenturesByCountry = (country: 'NO' | 'PK' | 'ALL') => {
  if (country === 'ALL') return ventures.filter(v => !v.parentId); // Top-level only
  return ventures.filter(v => v.hqCountry === country && !v.parentId);
};

export const getChildVentures = (parentId: string) => {
  return ventures.filter(v => v.parentId === parentId);
};

export const getTopLevelVentures = () => {
  return ventures.filter(v => !v.parentId);
};
