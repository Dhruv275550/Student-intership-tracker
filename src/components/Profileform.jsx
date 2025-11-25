import { useState } from "react";

export default function ProfileForm({ profile, setProfile, showToast }) {
  const [form, setForm] = useState(profile);

  function handleSubmit(e) {
    e.preventDefault();
    setProfile(form);
    showToast("Profile Saved!");
  }

  return (
    <section id="profile" className="section">
      <h2>My Profile</h2>

      <form onSubmit={handleSubmit} id="profile-form">
        <div>
          <label>Name</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>

        <div>
          <label>Email</label>
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>

        <div>
          <label>Skills (comma separated)</label>
          <input value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} />
        </div>

        <div>
          <label>Preferred Role</label>
          <input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} />
        </div>

        <button type="submit">Save Profile</button>
      </form>
    </section>
  );
}
