export default function SculptureGallery() {
  const items = new Array(6).fill(0).map((_, i) => `/gallery-${i + 1}.svg`)
  return (
    <section className="py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((src, idx) => (
          <div key={idx} className="bg-gray-100 h-48 flex items-center justify-center">
            <span className="text-sm text-gray-500">{src}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
