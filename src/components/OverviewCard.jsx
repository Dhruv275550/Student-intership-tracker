export default function OverviewCards({ internships }) {
  const applied = internships.filter(i => i.status === "applied").length;
  const accepted = internships.filter(i => i.status === "accepted").length;
  const rejected = internships.filter(i => i.status === "rejected").length;

  return (
    <section id="overview" className="section overview">
      <h2>Overview</h2>

      <div className="cards">
        <div className="card"><h3>Total Internships</h3><p>{internships.length}</p></div>
        <div className="card"><h3>Applied</h3><p>{applied}</p></div>
        <div className="card"><h3>Accepted</h3><p>{accepted}</p></div>
        <div className="card"><h3>Rejected</h3><p>{rejected}</p></div>
      </div>
    </section>
  );
}
