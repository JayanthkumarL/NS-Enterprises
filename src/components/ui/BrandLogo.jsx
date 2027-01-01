export function BrandLogo({
  className = '',
  imageClassName = '',
  src = '/ns-horizontal.png',
}) {
  return (
    <span className={`inline-flex items-center overflow-hidden ${className}`}>
      <img
        src={src}
        alt="N.S. Enterprises"
        className={`block max-w-full object-contain object-center ${imageClassName || 'h-auto w-full'}`}
        loading="eager"
        decoding="sync"
        draggable="false"
      />
    </span>
  )
}
