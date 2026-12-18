export default function CaneStalk({ className = "" }: { className?: string }) {
  return <svg className={"cane-stalk " + className} viewBox="0 0 100 500" fill="none" aria-hidden="true">
    <path d="M50 495C54 360 45 215 52 8" stroke="#B7C95A" strokeWidth="25" strokeLinecap="round"/>
    <path d="M50 495C54 360 45 215 52 8" stroke="#E1E98A" strokeWidth="2" strokeDasharray="6 35"/>
    <path d="M49 88C18 71 9 43 12 10c29 10 43 32 37 78ZM51 164c31-19 42-46 39-78-29 12-42 35-39 78ZM48 254c-31-15-43-41-42-73 30 9 44 31 42 73ZM51 340c30-20 41-47 37-78-29 12-42 35-37 78Z" fill="#668B32" stroke="#9DBD48" strokeWidth="3"/>
  </svg>;
}