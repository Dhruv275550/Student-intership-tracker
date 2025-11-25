export default function InternshipTable({ internships, setInternships, showToast }) {
  function deleteInternship(index) {
    if (!window.confirm("Delete this internship?")) return;

    const updated = internships.filter((_, i) => i !== index);
    setInternships(updated);
    showToast("Internship Deleted!");
  }

  return (
    <table id="internship-table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Company</th>
          <th>Required Skills</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {internships.map((int, idx) => (
          <tr key={idx} className="fade-row">
            <td>{int.title}</td>
            <td>{int.company}</td>
            <td>{int.skills.join(", ")}</td>
            <td>{int.status}</td>
            <td>
              <button className="action-btn" onClick={() => deleteInternship(idx)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
