import { images } from './images'

export const FILTER_CATEGORIES = ['All', 'Rent', 'Build-to-Suit', 'Joint Venture', 'Sale']

export const properties = [
  {
    slug: 'shivarapatna-gate-joint-venture',
    title: 'Shivarapatna Gate 0.75-Acre Land Opportunity',
    category: 'Joint Venture',
    categories: ['Joint Venture'],
    propertyType: 'Joint Venture / Land Parcel',
    location: 'Shivarapatna',
    summary:
      'A 0.75-acre joint venture land opportunity at Shivarapatna Gate, measuring 30 guntas or 32,670 sq. ft.',
    keyMetricLabel: 'Land Area',
    keyMetricValue: '0.75 Acre | 30 Guntas',
    bentoSpan: 'lg:col-span-6',
    bentoVariant: 'horizontal',
    gallery: images.properties['shivarapatna-gate-joint-venture'],
    specs: [
      { label: 'Category', value: 'Joint Venture' },
      { label: 'Property Type', value: 'Joint Venture / Land Parcel' },
      { label: 'Location', value: 'Shivarapatna Gate, Bangalore' },
      { label: 'Land Area', value: '0.75 Acre | 30 Guntas | 32,670 sq. ft.' },
      { label: 'Local Unit', value: '30 Guntas (75 Cents)' },
      { label: 'Joint Venture Terms', value: 'On request' },
      { label: 'Development Scope', value: 'On request' },
      { label: 'Possession', value: 'On request' },
    ],
    highlights: [
      '0.75 Acre land parcel at Shivarapatna Gate',
      'Equivalent to 30 guntas or 32,670 sq. ft.',
      'Joint venture opportunity with terms discussed directly',
      'Suitable for buyers searching by standard acreage and square-foot units',
    ],
    locationAdvantages: [
      'Located at Shivarapatna Gate in Bangalore',
      'Direct enquiries and site visits coordinated by N.S. Enterprises',
    ],
  },
  {
    slug: 'hoodi-commercial-warehouse',
    title: '600 sq. ft. Godown for Rent, Hoodi Circle',
    category: 'Rent',
    categories: ['Rent'],
    propertyType: 'Commercial Godown',
    location: 'Hoodi Circle',
    summary:
      'A 600 sq. ft. commercial godown available for rent at Hoodi Circle, Bangalore. Contact us for rent, lease terms, and a site visit.',
    keyMetricLabel: 'Built-up Area',
    keyMetricValue: '600 sq. ft.',
    bentoSpan: 'lg:col-span-7',
    bentoVariant: 'horizontal',
    gallery: images.properties['hoodi-commercial-warehouse'],
    specs: [
      { label: 'Category', value: 'Rent' },
      { label: 'Property Type', value: 'Commercial Godown' },
      { label: 'Location', value: 'Hoodi Circle, Bangalore' },
      { label: 'Built-up Area', value: '600 sq. ft.' },
      { label: 'Monthly Rent', value: 'On request' },
      { label: 'Lease Terms', value: 'On request' },
      { label: 'Availability', value: 'On request' },
    ],
    highlights: [
      '600 sq. ft. commercial godown space',
      'Hoodi Circle location in East Bangalore',
      'Suitable for storage and small-scale commercial use',
      'Contact us to discuss rental terms or arrange a site visit',
    ],
    locationAdvantages: [
      'Located at Hoodi Circle, Bangalore',
      'Convenient East Bangalore location',
    ],
  },
  {
    slug: 'itpl-retail-rent',
    title: 'Retail Space for Rent near ITPL',
    category: 'Rent',
    categories: ['Rent'],
    propertyType: 'Retail / Commercial Space',
    location: 'ITPL',
    summary:
      'Retail rental opportunity in the ITPL area, with street-facing shopfronts shown in the gallery. Contact us to confirm the available unit, area, and rental terms.',
    keyMetricLabel: 'Monthly Rent',
    keyMetricValue: 'On request',
    bentoSpan: 'lg:col-span-5',
    bentoVariant: 'vertical',
    gallery: images.properties['itpl-retail-rent'],
    specs: [
      { label: 'Category', value: 'Rent' },
      { label: 'Property Type', value: 'Retail / Commercial Space' },
      { label: 'Location', value: 'ITPL area, Bangalore' },
      { label: 'Area', value: 'On request' },
      { label: 'Monthly Rent', value: 'On request' },
      { label: 'Lease Terms', value: 'On request' },
      { label: 'Availability', value: 'On request' },
    ],
    highlights: [
      'Street-facing retail shopfronts in the ITPL area',
      'Available unit, area, and rental terms confirmed on enquiry',
      'Contact N.S. Enterprises to arrange a site visit',
    ],
    locationAdvantages: [
      'Located in the ITPL area of Bangalore',
      'Contact us for details about the specific unit and its surroundings',
    ],
  },
  {
    slug: 'fitted-unisex-salon-hoodi',
    title: 'Fitted Unisex Salon for Sale, Hoodi',
    category: 'Sale',
    categories: ['Sale'],
    propertyType: 'Fitted Salon',
    location: 'Hoodi',
    summary:
      'Fitted unisex salon in Hoodi offered for sale. Contact us to confirm sale terms, inclusions, and site-visit availability.',
    keyMetricLabel: 'Sale Price',
    keyMetricValue: 'On request',
    bentoSpan: 'lg:col-span-5',
    bentoVariant: 'vertical',
    gallery: images.properties['fitted-unisex-salon-hoodi'],
    specs: [
      { label: 'Category', value: 'Sale' },
      { label: 'Property Type', value: 'Fitted Salon' },
      { label: 'Location', value: 'Hoodi, Bangalore' },
      { label: 'Carpet Area', value: 'On request' },
      { label: 'Sale Price', value: 'On request' },
      { label: 'Fit-out Inclusions', value: 'Confirm on enquiry' },
      { label: 'Parking & Frontage', value: 'On request' },
      { label: 'Availability', value: 'On request' },
    ],
    highlights: [
      'Fitted salon interior shown in the property photos',
      'Sale terms and included fixtures to be confirmed on enquiry',
      'Contact us to arrange a site visit',
    ],
    locationAdvantages: [
      'Located in Hoodi, Bangalore',
      'Contact us for verified access and frontage details',
    ],
  },
  {
    slug: 'hoodi-circle-pg-site',
    title: 'Hoodi Circle PG Site',
    category: 'Build-to-Suit',
    categories: ['Build-to-Suit'],
    propertyType: 'PG / Co-Living Site',
    location: 'Hoodi Circle',
    summary:
      'Customizable build-to-suit site near Hoodi Circle, planned for PG or co-living operator requirements.',
    // TODO: Confirm plot dimensions, FSI/floors, and lease structure
    keyMetricLabel: 'Plot & Scope',
    keyMetricValue: 'On request',
    bentoSpan: 'lg:col-span-4',
    bentoVariant: 'vertical',
    gallery: images.properties['hoodi-circle-pg-site'],
    specs: [
      { label: 'Category', value: 'Build-to-Suit' },
      { label: 'Property Type', value: 'PG / Co-Living Site' },
      { label: 'Location', value: 'Hoodi Circle, Bangalore' },
      { label: 'Site Area', value: 'On request' }, // TODO: Confirm site area
      { label: 'Planned Capacity', value: 'On request' }, // TODO: Confirm room/bed capacity
      { label: 'Development Model', value: 'Customizable Build-to-Suit' },
      { label: 'Lease Tenure', value: 'On request' }, // TODO: Confirm lease tenure
      { label: 'Timeline', value: 'On request' }, // TODO: Confirm construction timeline
    ],
    highlights: [
      'Customizable floor plan tailored to PG or co-living operator standards',
      'Positioned near Hoodi Circle in East Bangalore',
      'Direct coordination with N.S. Enterprises development team',
      // TODO: Add confirmed site dimensions and road width
    ],
    locationAdvantages: [
      'Hoodi Circle location serving the Whitefield and Mahadevapura workforce',
      'Strong connectivity across East Bangalore tech corridors',
      // TODO: Add verified distances to transit points
    ],
  },
  {
    slug: 'hoodi-build-to-suit-site',
    title: 'Hoodi Build-to-Suit Site',
    category: 'Build-to-Suit',
    categories: ['Build-to-Suit'],
    propertyType: 'Commercial / Custom Site',
    location: 'Hoodi',
    summary:
      'Build-to-suit site in Hoodi available for custom commercial or institutional development to tenant specifications.',
    // TODO: Confirm plot size, permissible use, and commercial terms
    keyMetricLabel: 'Site Area',
    keyMetricValue: 'On request',
    bentoSpan: 'lg:col-span-4',
    bentoVariant: 'vertical',
    gallery: images.properties['hoodi-build-to-suit-site'],
    specs: [
      { label: 'Category', value: 'Build-to-Suit' },
      { label: 'Property Type', value: 'Commercial / Custom Site' },
      { label: 'Location', value: 'Hoodi, Bangalore' },
      { label: 'Site Area', value: 'On request' }, // TODO: Confirm site area
      { label: 'Facing & Frontage', value: 'On request' }, // TODO: Confirm facing & frontage
      { label: 'Development Model', value: 'Build-to-Suit' },
      { label: 'Lease / Commercials', value: 'On request' }, // TODO: Confirm commercial terms
      { label: 'Handover', value: 'On request' }, // TODO: Confirm handover schedule
    ],
    highlights: [
      'Built to your operational layout, floor loading, and utility needs',
      'Located in Hoodi near Whitefield Road',
      'Single-point accountability from site design to handover',
      // TODO: Add confirmed zoning and road access specs
    ],
    locationAdvantages: [
      'Established commercial and residential catchment in Hoodi',
      'Direct access to East Bangalore arterial roads',
      // TODO: Add verified transit distances
    ],
  },
  {
    slug: 'hosakote-build-to-suit-land',
    title: 'Hosakote Build-to-Suit Land',
    category: 'Build-to-Suit',
    categories: ['Build-to-Suit'],
    propertyType: 'Industrial / Commercial Land',
    location: 'Hosakote',
    summary:
      'Land parcel in Hosakote offered on a build-to-suit basis for warehousing, logistics, or industrial setups.',
    // TODO: Confirm land extent, zoning, and build-to-suit terms
    keyMetricLabel: 'Land Extent',
    keyMetricValue: 'On request',
    bentoSpan: 'lg:col-span-4',
    bentoVariant: 'vertical',
    gallery: images.properties['hosakote-build-to-suit-land'],
    specs: [
      { label: 'Category', value: 'Build-to-Suit' },
      { label: 'Property Type', value: 'Industrial / Commercial Land' },
      { label: 'Location', value: 'Hosakote, Bangalore East' },
      { label: 'Land Extent', value: 'On request' }, // TODO: Confirm total land area
      { label: 'Road Access', value: 'On request' }, // TODO: Confirm road width
      { label: 'Development Model', value: 'Build-to-Suit' },
      { label: 'Commercials', value: 'On request' }, // TODO: Confirm lease/build terms
      { label: 'Timeline', value: 'On request' }, // TODO: Confirm delivery schedule
    ],
    highlights: [
      'Suited for custom warehousing, industrial sheds, or commercial yards',
      'Positioned along the Hosakote growth corridor',
      'Site visits and requirement discussions arranged directly',
      // TODO: Add confirmed zoning and utility details
    ],
    locationAdvantages: [
      'Hosakote belt serving East Bangalore logistics and industrial demand',
      'Connected toward Whitefield, KR Puram, and highway routes',
      // TODO: Add verified highway distances
    ],
  },
  {
    slug: 'devanagundhi-land-parcel',
    title: 'Devanagundhi Land Parcel',
    category: 'Sale and Build-to-Suit',
    categories: ['Sale', 'Build-to-Suit'],
    propertyType: 'Land Parcel',
    location: 'Devanagundhi',
    summary:
      'Land parcel in Devanagundhi available for outright sale or build-to-suit development for long-term commercial or industrial use.',
    // TODO: Confirm total area, asking price, and build-to-suit options
    keyMetricLabel: 'Area & Price',
    keyMetricValue: 'On request',
    bentoSpan: 'lg:col-span-12',
    bentoVariant: 'spotlight',
    gallery: images.properties['devanagundhi-land-parcel'],
    specs: [
      { label: 'Category', value: 'Sale and Build-to-Suit' },
      { label: 'Property Type', value: 'Land Parcel' },
      { label: 'Location', value: 'Devanagundhi, Bangalore East' },
      { label: 'Total Land Area', value: 'On request' }, // TODO: Confirm land extent
      { label: 'Price / Terms', value: 'On request' }, // TODO: Confirm sale price or BTS terms
      { label: 'Transaction Options', value: 'Outright Sale or Build-to-Suit' },
      { label: 'Approach Road', value: 'On request' }, // TODO: Confirm approach road width
      { label: 'Possession', value: 'On request' }, // TODO: Confirm possession details
    ],
    highlights: [
      'Dual flexibility: available for outright sale or custom build-to-suit',
      'Located in the Devanagundhi corridor of East Bangalore',
      'Direct discussions and site inspection with N.S. Enterprises',
      // TODO: Add confirmed land survey and frontage details
    ],
    locationAdvantages: [
      'Devanagundhi area with access to East Bangalore industrial and logistics hubs',
      'Accessible from Hosakote and Whitefield corridors',
      // TODO: Add verified distance metrics
    ],
  },
]

export function getPropertyBySlug(slug) {
  return properties.find((property) => property.slug === slug)
}
