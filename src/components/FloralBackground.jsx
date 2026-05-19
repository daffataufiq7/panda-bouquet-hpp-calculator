export default function FloralBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Subtle floral elements */}
      <svg
        className="absolute top-0 right-0 w-64 h-64 opacity-5"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="100" cy="100" r="80" fill="none" stroke="#FBC0D6" strokeWidth="1" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="#FBC0D6" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="40" fill="none" stroke="#FBC0D6" strokeWidth="0.5" />
      </svg>

      <svg
        className="absolute bottom-0 left-0 w-80 h-80 opacity-4"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M100,20 Q150,50 150,100 Q150,150 100,180 Q50,150 50,100 Q50,50 100,20"
          fill="none"
          stroke="#FBC0D6"
          strokeWidth="1"
        />
        <circle cx="100" cy="100" r="20" fill="none" stroke="#FBC0D6" strokeWidth="0.5" />
      </svg>

      <svg
        className="absolute top-1/2 left-1/4 w-96 h-96 opacity-3"
        viewBox="0 0 300 300"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="150" cy="150" r="100" fill="none" stroke="#FBC0D6" strokeWidth="1" />
        <circle cx="150" cy="150" r="70" fill="none" stroke="#FBC0D6" strokeWidth="0.5" opacity="0.5" />
      </svg>

      {/* Panda accent - very minimal */}
      <svg
        className="absolute bottom-20 right-20 w-32 h-32 opacity-3"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="40" fill="none" stroke="#2D2D2D" strokeWidth="2" />
        <circle cx="35" cy="40" r="8" fill="#2D2D2D" />
        <circle cx="65" cy="40" r="8" fill="#2D2D2D" />
        <path d="M50,60 Q40,70 50,75 Q60,70 50,60" fill="#2D2D2D" />
      </svg>
    </div>
  )
}
