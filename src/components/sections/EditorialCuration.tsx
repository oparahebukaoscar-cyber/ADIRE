export default function EditorialCuration() {
  return (
    <section className="py-12">
      <h3 className="text-2xl">Editorial Curation</h3>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map(n=>(
          <article key={n} className="p-4 border">
            <h4 className="font-semibold">Item {n}</h4>
            <p className="text-sm text-gray-600">Placeholder description.</p>
          </article>
        ))}
      </div>
    </section>
  )
}
