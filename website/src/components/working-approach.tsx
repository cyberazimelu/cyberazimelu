const steps = [
  ["Understand the need", "Discuss the desired outcome, users, environment and constraints."],
  ["Agree the work", "Set deliverables, access, boundaries and responsibilities before starting."],
  ["Deliver with care", "Carry out the agreed work and communicate useful next steps clearly."],
] as const;

export function WorkingApproach() {
  return (
    <section className="section approach-section" aria-labelledby="approach-title">
      <div className="container approach-layout">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> Working approach</p>
          <h2 id="approach-title">Clear goals.<br /><span>Agreed scope.</span></h2>
        </div>
        <ol>
          {steps.map(([title, description], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
