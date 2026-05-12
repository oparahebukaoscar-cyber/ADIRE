export default function Card({ title, children }: any) {
  return (
    <div className="p-4 border rounded">
      <h4 className="font-semibold">{title}</h4>
      <div className="mt-2">{children}</div>
    </div>
  )
}
