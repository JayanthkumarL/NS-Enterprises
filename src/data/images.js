import founderImg from '../assets/images/founder.jpeg'
import warehouse1 from '../assets/images/hoodi-circle-godown-1.jpeg'
import warehouse2 from '../assets/images/hoodi-circle-godown-2.jpeg'
import warehouse3 from '../assets/images/hoodi-circle-godown-3.jpeg'

const propertyPhotoModules = import.meta.glob('../assets/images/properties/**/*.jpeg', {
  eager: true,
  import: 'default',
})

function photo(folder, number, alt) {
  const filename = `photo-${String(number).padStart(2, '0')}.jpeg`
  const path = `../assets/images/properties/${folder}/${filename}`
  const src = propertyPhotoModules[path]

  if (typeof src !== 'string') {
    throw new Error(`Missing property image: ${path}`)
  }

  return { src, alt }
}

function gallery(folder, descriptions) {
  return descriptions.map((description, index) => photo(folder, index + 1, description))
}

const office = gallery('office', [
  'N.S. Enterprises office sign and street frontage in Hoodi',
  'N.S. Enterprises office workspace',
  'N.S. Enterprises office consultation area',
])

export const images = {
  hero: {
    src: office[0].src,
    alt: office[0].alt,
  },
  founder: {
    src: founderImg,
    alt: 'Founder of N.S. Enterprises at the Hoodi office in Bangalore',
  },
  office,
  properties: {
    'shivarapatna-gate-joint-venture': [
      {
        src: propertyPhotoModules['../assets/images/properties/shivarapatna-gate/photo-01.jpeg'],
        alt: 'Shivarapatna Gate joint venture land parcel',
      },
      {
        src: propertyPhotoModules['../assets/images/properties/shivarapatna-gate/photo-02.jpeg'],
        alt: 'Shivarapatna Gate land parcel approach and surroundings',
      },
    ],
    'hoodi-commercial-warehouse': [
      { src: warehouse1, alt: '600 sq. ft. godown interior at Hoodi Circle' },
      { src: warehouse2, alt: 'Street-facing entrance of the Hoodi Circle godown' },
      { src: warehouse3, alt: 'Exterior view of the Hoodi Circle godown and approach' },
    ],
    'fitted-unisex-salon-hoodi': gallery('fitted-unisex-salon-hoodi', [
      'Fitted unisex salon frontage in Hoodi',
      'Fitted salon styling area and mirrors in Hoodi',
      'Fitted salon reception and seating area in Hoodi',
      'Fitted salon styling stations in Hoodi',
      'Fitted salon interior and styling area in Hoodi',
      'Fitted salon floor and workstations in Hoodi',
      'Fitted salon interior view in Hoodi',
      'Fitted salon mirror and styling area in Hoodi',
      'Fitted salon interior view in Hoodi',
    ]),
    'hoodi-circle-pg-site': gallery('hoodi-circle-pg-site', [
      'Hoodi Circle PG site and building frontage',
      'Hoodi Circle PG site entrance and street frontage',
      'Hoodi Circle PG site exterior and surrounding street',
    ]),
    'hoodi-build-to-suit-site': gallery('hoodi-build-to-suit-site', [
      'Hoodi build-to-suit site overview',
      'Hoodi build-to-suit site and boundary',
      'Hoodi build-to-suit site from an alternate angle',
    ]),
    'hosakote-build-to-suit-land': gallery('hosakote-build-to-suit-land', [
      'Hosakote build-to-suit land and surrounding property',
      'Hosakote build-to-suit land viewed from the road',
    ]),
    'devanagundhi-land-parcel': gallery('devanagundhi-land-parcel', [
      'Devanagundhi land parcel and boundary wall',
      'Devanagundhi land parcel approach road',
      'Devanagundhi land parcel and surrounding area',
      'Devanagundhi land parcel boundary and access',
      'Devanagundhi land parcel near surrounding buildings',
      'Devanagundhi land parcel open ground',
      'Devanagundhi land parcel and nearby homes',
      'Devanagundhi land parcel boundary wall',
      'Devanagundhi land parcel open ground',
      'Devanagundhi land parcel approach and boundary',
      'Devanagundhi land parcel and surrounding area',
    ]),
    'itpl-retail-rent': gallery('itpl-retail-rent', [
      'Street-facing retail storefront in the ITPL area',
      'Retail shop frontage in the ITPL area',
      'Street-facing commercial storefront in the ITPL area',
      'Commercial shop frontage in the ITPL area',
      'Covered retail frontage in the ITPL area',
      'Retail approach lane in the ITPL area',
      'Food retail storefront in the ITPL area',
      'Street-facing retail units in the ITPL area',
    ]),
  },
}
