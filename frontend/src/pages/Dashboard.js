import { useEffect, useState } from "react";
import "./Dashboard.css";
import collegeImg from "../assests/college.png";

function Dashboard() {
  const [buildingCount, setBuildingCount] = useState(0);
  const [eventCount, setEventCount] = useState(0);

  // Temporary static counts (can later connect DB)
  const studentCount = 320;
  const facultyCount = 45;
  const achievementCount = 12;

  // Fetch counts from backend
  useEffect(() => {
    // Buildings count
    fetch("http://127.0.0.1:3001/buildings")
      .then(res => res.json())
      .then(data => setBuildingCount(data.length))
      .catch(err => console.log(err));

    // Events count
    fetch("http://127.0.0.1:3001/events")
      .then(res => res.json())
      .then(data => setEventCount(data.length))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="hero-section"
        style={{ backgroundImage: `url(${collegeImg})` }}
      >
        <div className="hero-overlay">
          <h1>🏫 Campus Guide</h1>
          <p>Welcome to our College Digital Campus Management System</p>
        </div>
      </div>

      {/* COLLEGE INFORMATION */}
      <div className="container mt-5">
        <h3>About Our College</h3>
        <p>
          Our institution is dedicated to academic excellence, innovation,
          and holistic student development. With modern infrastructure,
          experienced faculty, and vibrant campus activities, we aim to
          create an environment that supports learning and growth.
          The Campus Guide helps students explore buildings, events,
          faculty information, and achievements easily.
        </p>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="container mt-4 mb-5">
        <div className="row g-4">

          {/* Buildings */}
          <div className="col-md-3">
            <div className="card dashboard-card text-center p-4">
              <h4>🏢 Buildings</h4>
              <h2 className="text-primary">{buildingCount}</h2>
              <p>Total campus buildings</p>
            </div>
          </div>

          {/* Events */}
          <div className="col-md-3">
            <div className="card dashboard-card text-center p-4">
              <h4>📅 Events</h4>
              <h2 className="text-success">{eventCount}</h2>
              <p>College activities & programs</p>
            </div>
          </div>

          {/* Students */}
          <div className="col-md-3">
            <div className="card dashboard-card text-center p-4">
              <h4>🎓 Students</h4>
              <h2 className="text-warning">{studentCount}</h2>
              <p>Registered students</p>
            </div>
          </div>

          {/* Faculty */}
          <div className="col-md-3">
            <div className="card dashboard-card text-center p-4">
              <h4>👩‍🏫 Faculty</h4>
              <h2 className="text-info">{facultyCount}</h2>
              <p>Teaching staff members</p>
            </div>
          </div>

          {/* Achievements */}
          <div className="col-md-12">
            <div className="card dashboard-card text-center p-4">
              <h4>🏆 Achievements</h4>
              <h2 className="text-danger">{achievementCount}</h2>
              <p>
                Awards, recognitions, and milestones achieved by our college.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
