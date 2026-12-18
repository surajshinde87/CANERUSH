export default function Bottle({ small = false }: { small?: boolean }) {
  return <div className={"bottle" + (small ? " bottle-small" : "")} aria-label="CANERUSH premium sugarcane juice bottle">
    <div className="bottle-cap"/><div className="bottle-neck"/><div className="bottle-body">
      <div className="bottle-liquid"/><div className="bottle-glint"/>
      <div className="bottle-label"><span className="label-leaf">✳</span><strong>CANE<br/>RUSH</strong><small>FRESH SUGARCANE</small><i>THE ORIGINAL · 250 ML</i></div>
    </div>
    <div className="bottle-base"/>
  </div>;
}