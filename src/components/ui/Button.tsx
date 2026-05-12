export default function Button({ children, onClick, className }: any) {
  return (
    <button onClick={onClick} className={`px-4 py-2 rounded ${className || 'bg-elu text-white'}`}>
      {children}
    </button>
  )
}
