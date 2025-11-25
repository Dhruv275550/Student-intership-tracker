import { useState } from "react";
import "./style.css";
import useLocalStorage from "./hooks/useLocalStorage";


import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import OverviewCards from "./components/OverviewCard";
import ProfileForm from "./components/Profileform";
import InternshipForm from "./components/Internshipform";
import InternshipTable from "./components/IntrenshipTable";
import Recommendations from "./components/Recommendations";
import Toast from "./components/Toast";

export default function App() {
  const [profile, setProfile] = useLocalStorage("profile", {});
  const [internships, setInternships] = useLocalStorage("internships", []);
  const [toast, setToast] = useState("");

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  }

  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        <Topbar profile={profile} />

        <div className="content">
          <OverviewCards internships={internships} />

          <ProfileForm profile={profile} setProfile={setProfile} showToast={showToast} />

          <section id="internships" className="section">
            <h2>Internships</h2>
            <InternshipForm internships={internships} setInternships={setInternships} showToast={showToast} />
            <InternshipTable internships={internships} setInternships={setInternships} showToast={showToast} />
          </section>

          <Recommendations profile={profile} internships={internships} showToast={showToast} />
        </div>
      </div>

      <Toast message={toast} />
    </div>
  );
}
