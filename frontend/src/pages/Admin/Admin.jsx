import React, { useEffect, useState, useMemo } from "react";
import "./Admin.css";
import { FaUsers, FaPoll, FaTrash, FaBan, FaCheckCircle, FaUserShield, FaChartLine, FaVoteYea, FaArrowUp, FaArrowDown } from "react-icons/fa";
import api from "../../api/api";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import socket from "../../socket";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard | users | polls | settings

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // simple auth, role check
  const isAdmin = user?.role === "admin" && !!localStorage.getItem("token");

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  const fetchAdminData = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setUsers(res.data.users);
      setPolls(res.data.polls);
      setLoading(false);
    } catch (err) {
      console.log("Admin Fetch Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    fetchAdminData();

    // admin dashboard ke liye socket room join karenge
    socket.emit("joinAdmin");

    // jab bhi backend se adminDataChanged aaye, toh latest data fetch karenge
    const handleAdminUpdate = () => {
      fetchAdminData();
    };

    socket.on("adminDataChanged", handleAdminUpdate);

    return () => {
      socket.off("adminDataChanged", handleAdminUpdate);
    };
  }, [isAdmin]);

  // user block and unblock
  const toggleBlockUser = async (id) => {
    try {
      const res = await api.put(`/admin/user/${id}`);
      fetchAdminData();
    } catch (err) {
      console.log(err);
    }
  };

  // delete poll
  const deletePoll = async (id) => {
    try {
      await api.delete(`/admin/polls/${id}`);
      fetchAdminData();
    } catch (err) {
      console.log(err);
    }
  };

  // poll block/unblock
  const togglePoll = async (id) => {
    try {
      await api.patch(`/admin/polls/${id}/toggle`);
      fetchAdminData();
    } catch (err) {
      console.log(err);
    }
  };

  // calculate analytics 
  const analytics = useMemo(() => {
    const normalUsers = users.filter(u => u.role !== "admin");
    const activePolls = polls.filter(p => p.isActive);
    const totalVotes = polls.reduce((sum, poll) => sum + (poll.totalVotes || 0), 0);
    
    // latest 4 users show karenge
    const latestUsers = normalUsers
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 2);
    
    // latest 4 polls show karenge 
    const latestPolls = polls
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 2);

    // caalculate growth -> last 7 days ka
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentUsers = normalUsers.filter(u => new Date(u.createdAt) >= sevenDaysAgo).length;
    const recentPolls = polls.filter(p => new Date(p.createdAt) >= sevenDaysAgo).length;
    const recentVotes = polls
      .filter(p => new Date(p.createdAt) >= sevenDaysAgo)
      .reduce((sum, poll) => sum + (poll.totalVotes || 0), 0);

    return {
      totalUsers: normalUsers.length,
      totalPolls: polls.length,
      activePolls: activePolls.length,
      totalVotes,
      latestUsers,
      latestPolls,
      recentUsers,
      recentPolls,
      recentVotes,
    };
  }, [users, polls]);

  // non-admin ya not logged in users ke liye guard
  if (!isAdmin) {
    return (
      <main className="admin-page container">
        <div className="no-access-card">
          <h2>Admin access required</h2>
          <p>Access denied X</p>
          <div className="no-access-actions">
            <Link to="/auth" className="btn">
              Go to Login
            </Link>
            <Link to="/" className="btn secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (loading)
    return (
      <main className="admin-page container">
        <p>Loading admin dashboard...</p>
      </main>
    );

  return (
    <main className="admin-page">

  {/* admin sidebar */}
  <aside className="admin-sidebar">
    <h2 className="side-logo">PrimeAdmin</h2>

    <ul className="side-links">
      <li
        className={activeTab === "dashboard" ? "active" : ""}
        onClick={() => setActiveTab("dashboard")}
      >
        Dashboard
      </li>
      <li
        className={activeTab === "users" ? "active" : ""}
        onClick={() => setActiveTab("users")}
      >
        Users
      </li>
      <li
        className={activeTab === "polls" ? "active" : ""}
        onClick={() => setActiveTab("polls")}
      >
        Polls
      </li>
      
      <li className="logout" onClick={handleLogout}>
        Logout
      </li>
    </ul>
  </aside>

  {/* admin main content */}
  <div className="admin-main">

    {/* topbar */}
    <header className="admin-topbar">
      <h1>Admin Dashboard</h1>
      <div className="admin-profile">A</div>
    </header>

    {/* stats */}
    <div className="admin-stats2">
      <div className="stat-card2 users">
        <div className="stat-header">
          <FaUsers className="stat-icon" />
          <span className="stat-label">Total Users</span>
        </div>
        <h3>{analytics.totalUsers}</h3>
        <div className="stat-growth">
          <FaArrowUp className="growth-icon up" />
          <span>{analytics.recentUsers} new (7d)</span>
        </div>
      </div>

      <div className="stat-card2 polls">
        <div className="stat-header">
          <FaPoll className="stat-icon" />
          <span className="stat-label">Total Polls</span>
        </div>
        <h3>{analytics.totalPolls}</h3>
        <div className="stat-growth">
          <FaArrowUp className="growth-icon up" />
          <span>{analytics.recentPolls} new (7d)</span>
        </div>
      </div>

      <div className="stat-card2 active">
        <div className="stat-header">
          <FaCheckCircle className="stat-icon" />
          <span className="stat-label">Active Polls</span>
        </div>
        <h3>{analytics.activePolls}</h3>
        <p className="stat-subtext">{analytics.totalPolls - analytics.activePolls} inactive</p>
      </div>

      <div className="stat-card2 votes">
        <div className="stat-header">
          <FaVoteYea className="stat-icon" />
          <span className="stat-label">Total Votes</span>
        </div>
        <h3>{analytics.totalVotes}</h3>
        <div className="stat-growth">
          <FaArrowUp className="growth-icon up" />
          <span>{analytics.recentVotes} new (7d)</span>
        </div>
      </div>
    </div>

    <div className="grid-container">
      {(activeTab === "dashboard" || activeTab === "users") && (
        <section className="data-card">
          <div className="card-header">
            <h2>
              <FaUsers className="card-icon" />
              {activeTab === "dashboard" ? "Latest Users" : "All Users"}
            </h2>
            {activeTab === "dashboard" && (
              <Link to="#" onClick={(e) => { e.preventDefault(); setActiveTab("users"); }} className="view-all-link">
                View All →
              </Link>
            )}
          </div>

          <div className="list-wrapper">
            {(activeTab === "dashboard" ? analytics.latestUsers : users.filter(u => u.role !== "admin"))
              .map(u => (
                <div className="list-item" key={u._id}>
                  <div>
                    <h4>{u.name}</h4>
                    <p>{u.email}</p>
                    <p className="user-date">Joined: {new Date(u.createdAt).toLocaleDateString("en-IN")}</p>
                  </div>

                  <button
                    className={`status-btn ${u.isBlocked ? "blocked" : "active"}`}
                    onClick={() => toggleBlockUser(u._id)}
                  >
                    {u.isBlocked ? "Unblock" : "Block"}
                  </button>
                </div>
              ))}
            {activeTab === "dashboard" && analytics.latestUsers.length === 0 && (
              <p className="empty-state">No users yet</p>
            )}
          </div>
        </section>
      )}

      {(activeTab === "dashboard" || activeTab === "polls") && (
        <section className="data-card">
          <div className="card-header">
            <h2>
              <FaPoll className="card-icon" />
              {activeTab === "dashboard" ? "Latest Polls" : "All Polls"}
            </h2>
            {activeTab === "dashboard" && (
              <Link to="#" onClick={(e) => { e.preventDefault(); setActiveTab("polls"); }} className="view-all-link">
                View All →
              </Link>
            )}
          </div>

          <div className="list-wrapper">
            {(activeTab === "dashboard" ? analytics.latestPolls : polls)
              .map(p => (
                <div className="list-item" key={p._id}>
                  <div>
                    <h4>{p.question}</h4>
                    <p className="poll-stats">
                      <FaVoteYea className="vote-icon" />
                      {p.totalVotes} votes
                    </p>
                    <p className={`status-tag ${p.isActive ? "active" : "blocked"}`}>
                      {p.isActive ? "Active" : "Blocked"}
                    </p>
                    <p className="poll-date">Created: {new Date(p.createdAt).toLocaleDateString("en-IN")}</p>
                  </div>

                  <div className="poll-actions">
                    <button
                      className={`status-btn ${p.isActive ? "blocked" : "active"}`}
                      onClick={() => togglePoll(p._id)}
                    >
                      {p.isActive ? "Block" : "Unblock"}
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => deletePoll(p._id)}
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              ))}
            {activeTab === "dashboard" && analytics.latestPolls.length === 0 && (
              <p className="empty-state">No polls yet</p>
            )}
          </div>
        </section>
      )}
    </div>
  </div>
</main>

  );
};

export default Admin;
