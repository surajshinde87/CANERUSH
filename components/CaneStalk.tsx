/** Cane drawn in a 100 x 500 box. */
export function CaneArt() {
  return <g fill="none">
    <path d="M50 495C54 360 45 215 52 8" stroke="#a9bd4c" strokeWidth="25" strokeLinecap="round"/>
    <path d="M44 490C48 360 39 215 46 12" stroke="#dbe68a" strokeWidth="5" strokeLinecap="round"/>
    <path d="M39 90q12 6 24 0M37 168q12 6 25 0M37 256q12 6 25 0M39 342q12 6 25 0M39 424q12 6 25 0" stroke="#6f8a2e" strokeWidth="4" strokeLinecap="round"/>
    <path d="M49 88C18 71 9 43 12 10c29 10 43 32 37 78ZM51 164c31-19 42-46 39-78-29 12-42 35-39 78ZM48 254c-31-15-43-41-42-73 30 9 44 31 42 73ZM51 340c30-20 41-47 37-78-29 12-42 35-37 78Z" fill="#668B32" stroke="#8fb041" strokeWidth="3"/>
  </g>;
}

export default function CaneStalk({ className = "" }: { className?: string }) {
  return <svg className={"cane-stalk " + className} viewBox="0 0 100 500" aria-hidden="true"><CaneArt/></svg>;
}
