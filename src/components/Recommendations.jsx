import React from "react";
export default function Recommendations({ profile, internships, showToast }) {
  const [recs, setRecs] = React.useState([]);

  function generate() {
    if (!profile.skills) return;

    const profSkills = profile.skills.split(",").map(s => s.trim());

    const matches = internships
      .map(i => {
        const match = i.skills.filter(s => profSkills.includes(s));
        return { ...i, match, score: match.length };
      })
      .filter(i => i.score > 0)
      .sort((a, b) => b.score - a.score);

    setRecs(matches);
    showToast("Recommendations Updated!");
  }

  return (
    <section id="recommendations" className="section">
      <h2>Recommendations</h2>

      <button onClick={generate}>Get Best Internships For Me</button>

      <div id="recommendation-list">
        {recs.length === 0 ? (
          <p>No matching internships found.</p>
        ) : (
          recs.map((r, i) => (
            <div className="recommendation-item fade-row" key={i}>
              <h3>{r.title} — {r.company}</h3>
              <p><b>Match:</b> {r.match.join(", ")}</p>
              <p><b>Score:</b> {r.score}</p>
              <a href={r.link} target="_blank">Open Link</a>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
