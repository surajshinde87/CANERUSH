export default function Bottle({ small = false, animated = false }: { small?: boolean; animated?: boolean }) {
  return <div className={["bottle", small ? "bottle-small" : "", animated ? "bottle-animated" : ""].filter(Boolean).join(" ")} role="img" aria-label="CANERUSH clear glass bottle containing fresh sugarcane juice">
    <div className={animated ? "bottle-cap stage-cap" : "bottle-cap"}/>
    <div className="bottle-neck"/>
    <div className="bottle-body">
      <div className={animated ? "bottle-liquid stage-liquid" : "bottle-liquid"}><span className="bottle-liquid-wave"/></div>
      <div className="bottle-glint"/>
      <div className="bottle-condensation" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <div className={animated ? "bottle-label stage-label" : "bottle-label"}><span className="label-leaf">✳</span><strong>CANE<br/>RUSH</strong><small>FRESH SUGARCANE</small><i>THE ORIGINAL · 250 ML</i></div>
    </div>
    <div className="bottle-base"/>
  </div>;
}
