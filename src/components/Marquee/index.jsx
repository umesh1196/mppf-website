import './Marquee.css'

const ITEMS = [
  'Wedding Photography','Cinematic Films','Pre-Wedding Shoots',
  'Traditional Photography','Maternity Shoots','500+ Weddings','Pan-India Coverage',
]

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">{item}</span>
        ))}
      </div>
    </div>
  )
}
