import { useState } from "react";

export default function InternshipForm({ internships, setInternships, showToast }) {
  const [form, setForm] = useState({
    title: "",
    company: "",
    skills: "",
    link: "",
    status: "saved",
  });

  function handleSubmit(e) {
    e.preventDefault();

    const newIntern = {
      ...form,
      skills: form.skills.split(",").map(s => s.trim())
    };

    setInternships([...internships, newIntern]);
    showToast("Internship Added!");

    setForm({ title: "", company: "", skills: "", link: "", status: "saved" });
  }

  return (
    <form id="internship-form" onSubmit={handleSubmit}>
      <div>
        <label>Title</label>
        <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      </div>

      <div>
        <label>Company</label>
        <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
      </div>

      <div>
        <label>Required Skills</label>
        <input value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} />
      </div>

      <div>
        <label>Application Link</label>
        <input value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} />
      </div>

      <div>
        <label>Status</label>
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          <option value="saved">Saved</option>
          <option value="applied">Applied</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <button>Add Internship</button>
    </form>
  );
}
