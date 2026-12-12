import './shared.css'

// Renders the loose graphics for a page from a list in that page's data.js.
// Each item: { src, left, top, right, bottom, width, rotate, opacity, front, hideOnMobile, alt }
// Positions are any CSS length ('5%', '12rem', '-3rem'). Percentages are of the whole page.
export default function Decor({ items = [] }) {
  return items.map((d, i) => (
    <img
      key={i}
      className={`decor${d.front ? ' front' : ''}${d.hideOnMobile ? ' hide-mobile' : ''}`}
      src={d.src}
      alt={d.alt ?? ''}
      aria-hidden={d.alt ? undefined : true}
      draggable="false"
      style={{
        left: d.left,
        top: d.top,
        right: d.right,
        bottom: d.bottom,
        width: d.width,
        opacity: d.opacity,
        transform: d.rotate ? `rotate(${d.rotate}deg)` : undefined,
      }}
    />
  ))
}
