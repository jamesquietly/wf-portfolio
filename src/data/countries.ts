import { EU_MEMBER_IDS } from './eu'

export type Project = {
  title: string
  role: string
  year: string
  summary: string
  tags: string[]
}

export type Stop = {
  id: string
  name: string
  /** ISO numeric ids (world-atlas) to highlight. */
  isoIds: readonly string[]
  /** Camera target and marker position, [lng, lat]. */
  center: [number, number]
  /** Zoom multiplier relative to the whole-globe view (1 = full globe). */
  zoom: number
  region: string
  projects: Project[]
}

// NOTE: Project content below is placeholder copy. Replace it with real engagements.
export const STOPS: Stop[] = [
  {
    id: 'canada',
    name: 'Canada',
    isoIds: ['124'],
    center: [-98, 57],
    zoom: 1.7,
    region: 'North America',
    projects: [
      {
        title: 'Output-based pricing compliance roadmap',
        role: 'Strategic advisor',
        year: '2024',
        summary:
          'Placeholder — Mapped facility obligations under federal and provincial carbon pricing systems and built a multi-year compliance cost model for an industrial client.',
        tags: ['Compliance markets', 'Cost modelling'],
      },
      {
        title: 'Offset protocol feasibility review',
        role: 'Project lead',
        year: '2023',
        summary:
          'Placeholder — Screened candidate project types against provincial offset protocols to identify credit generation opportunities.',
        tags: ['Offsets', 'Feasibility'],
      },
    ],
  },
  {
    id: 'usa',
    name: 'United States',
    isoIds: ['840'],
    center: [-98, 39],
    zoom: 1.9,
    region: 'North America',
    projects: [
      {
        title: 'California Cap-and-Trade market strategy',
        role: 'Manager',
        year: '2024',
        summary:
          'Placeholder — Developed allowance procurement and trading strategy for a covered entity navigating California and linked market dynamics.',
        tags: ['Cap-and-Trade', 'Trading strategy'],
      },
      {
        title: 'Low-carbon fuel standard go-to-market',
        role: 'Advisor',
        year: '2023',
        summary:
          'Placeholder — Built a go-to-market plan for a low-carbon fuel producer entering credit markets.',
        tags: ['Go-to-market', 'LCFS'],
      },
    ],
  },
  {
    id: 'mexico',
    name: 'Mexico',
    isoIds: ['484'],
    center: [-102, 23.5],
    zoom: 2.6,
    region: 'Latin America',
    projects: [
      {
        title: 'Emissions trading pilot readiness',
        role: 'Advisor',
        year: '2023',
        summary:
          'Placeholder — Assessed MRV readiness and regulatory exposure for manufacturing sites ahead of an emissions trading system.',
        tags: ['MRV', 'Regulatory risk'],
      },
    ],
  },
  {
    id: 'brazil',
    name: 'Brazil',
    isoIds: ['076'],
    center: [-53, -11],
    zoom: 1.9,
    region: 'Latin America',
    projects: [
      {
        title: 'Nature-based carbon portfolio review',
        role: 'Project lead',
        year: '2024',
        summary:
          'Placeholder — Evaluated quality, integrity and offtake potential of a forestry and land-use carbon project pipeline.',
        tags: ['Voluntary market', 'Nature-based'],
      },
      {
        title: 'Supply-chain insetting program',
        role: 'Advisor',
        year: '2022',
        summary:
          'Placeholder — Designed an insetting framework that ties agricultural practice change to corporate Scope 3 targets.',
        tags: ['Insets', 'Scope 3'],
      },
    ],
  },
  {
    id: 'eu',
    name: 'European Union',
    isoIds: EU_MEMBER_IDS,
    center: [12, 50],
    zoom: 2.3,
    region: 'Europe',
    projects: [
      {
        title: 'EU ETS and CBAM exposure assessment',
        role: 'Manager',
        year: '2024',
        summary:
          'Placeholder — Quantified EU ETS and Carbon Border Adjustment Mechanism exposure for exporters, and prioritized mitigation levers.',
        tags: ['EU ETS', 'CBAM'],
      },
      {
        title: 'CSRD-aligned transition plan',
        role: 'Advisor',
        year: '2023',
        summary:
          'Placeholder — Supported a climate transition plan and disclosures aligned with European sustainability reporting requirements.',
        tags: ['Transition planning', 'Disclosure'],
      },
    ],
  },
  {
    id: 'turkiye',
    name: 'Türkiye',
    isoIds: ['792'],
    center: [35, 39],
    zoom: 3.4,
    region: 'Europe & Middle East',
    projects: [
      {
        title: 'Heavy-industry decarbonization pathway',
        role: 'Strategic advisor',
        year: '2023',
        summary:
          'Placeholder — Built an abatement cost curve and phased decarbonization pathway for an energy-intensive producer.',
        tags: ['Decarbonization', 'Heavy industry'],
      },
    ],
  },
  {
    id: 'egypt',
    name: 'Egypt',
    isoIds: ['818'],
    center: [30, 26.5],
    zoom: 3.1,
    region: 'Middle East & Africa',
    projects: [
      {
        title: 'Carbon credit market entry strategy',
        role: 'Advisor',
        year: '2023',
        summary:
          'Placeholder — Advised on project origination and stakeholder engagement for emerging voluntary carbon market activity.',
        tags: ['Voluntary market', 'Stakeholder engagement'],
      },
    ],
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    isoIds: ['682'],
    center: [45, 24],
    zoom: 2.9,
    region: 'Middle East',
    projects: [
      {
        title: 'Regional carbon market positioning',
        role: 'Manager',
        year: '2024',
        summary:
          'Placeholder — Assessed regional carbon market developments and positioned a client for early participation.',
        tags: ['Market strategy', 'Policy'],
      },
    ],
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    isoIds: ['784'],
    center: [54.3, 24],
    zoom: 5.5,
    region: 'Middle East',
    projects: [
      {
        title: 'Net-zero strategy and stakeholder program',
        role: 'Advisor',
        year: '2023',
        summary:
          'Placeholder — Translated a net-zero ambition into an actionable roadmap and executive communication strategy.',
        tags: ['Net zero', 'Communications'],
      },
    ],
  },
  {
    id: 'thailand',
    name: 'Thailand',
    isoIds: ['764'],
    center: [101, 14.5],
    zoom: 3.6,
    region: 'Asia-Pacific',
    projects: [
      {
        title: 'GHG inventory and reduction targets',
        role: 'Project lead',
        year: '2022',
        summary:
          'Placeholder — Established a corporate GHG inventory and science-informed reduction targets across regional operations.',
        tags: ['GHG inventory', 'Target setting'],
      },
    ],
  },
  {
    id: 'hong-kong',
    name: 'Hong Kong',
    isoIds: ['344'],
    center: [114.15, 22.35],
    zoom: 14,
    region: 'Asia-Pacific',
    projects: [
      {
        title: 'Climate risk and scenario analysis',
        role: 'Advisor',
        year: '2023',
        summary:
          'Placeholder — Ran physical and transition climate risk scenarios to inform investment and disclosure decisions.',
        tags: ['Climate risk', 'Scenario analysis'],
      },
    ],
  },
  {
    id: 'japan',
    name: 'Japan',
    isoIds: ['392'],
    center: [137, 37],
    zoom: 3.2,
    region: 'Asia-Pacific',
    projects: [
      {
        title: 'Compliance and voluntary credit sourcing',
        role: 'Manager',
        year: '2024',
        summary:
          'Placeholder — Built a credit sourcing strategy that bridges domestic schemes and international voluntary markets.',
        tags: ['Credit sourcing', 'Policy'],
      },
    ],
  },
  {
    id: 'australia',
    name: 'Australia',
    isoIds: ['036'],
    center: [134, -26],
    zoom: 1.9,
    region: 'Asia-Pacific',
    projects: [
      {
        title: 'Safeguard Mechanism compliance planning',
        role: 'Strategic advisor',
        year: '2024',
        summary:
          'Placeholder — Modelled baseline obligations and credit strategy for a facility covered by emissions safeguard rules.',
        tags: ['Compliance markets', 'Risk assessment'],
      },
    ],
  },
]
