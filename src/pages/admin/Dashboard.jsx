import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const API_BASE = "https://blogify-oquvchi.vercel.app/api";

function formatIsoDate(dateStr) {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toISOString().slice(0, 10);
}

function formatCompactNumber(num) {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return String(num);
}

function Dashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    published: 0,
    drafts: 0,
    totalViews: 0,
  });
  const [categoriesCount, setCategoriesCount] = useState(0);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  const fetchDashboardData = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth", { replace: true });
      return;
    }

    setLoading(true);
    try {
      const [statsRes, postsRes, catsRes] = await Promise.all([
        fetch(`${API_BASE}/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_BASE}/posts?limit=100`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_BASE}/categories`),
      ]);

      if (statsRes.status === 401 || postsRes.status === 401) {
        localStorage.removeItem("token");
        toast.error("Sessiya tugagan, qayta kiring");
        navigate("/auth", { replace: true });
        return;
      }

      if (!statsRes.ok || !postsRes.ok) {
        throw new Error("Ma'lumotlarni yuklashda xatolik yuz berdi");
      }

      const statsData = await statsRes.json();
      const postsData = await postsRes.json();

      if (catsRes.ok) {
        const catsData = await catsRes.json();
        const catList = Array.isArray(catsData)
          ? catsData
          : catsData.categories || [];
        setCategoriesCount(catList.length);
      }

      setStats({
        totalPosts: statsData.totalPosts ?? 0,
        published: statsData.published ?? 0,
        drafts: statsData.drafts ?? 0,
        totalViews: statsData.totalViews ?? 0,
      });
      setPosts(postsData.posts || statsData.recentPosts || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(
      `"${title}" postini o'chirishni tasdiqlaysizmi?`
    );
    if (!confirmed) return;

    const token = localStorage.getItem("token");
    setDeletingId(id);
    try {
      const res = await fetch(`${API_BASE}/posts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        navigate("/auth", { replace: true });
        return;
      }

      if (!res.ok) {
        throw new Error("Postni o'chirishda xatolik yuz berdi");
      }

      toast.success("Post muvaffaqiyatli o'chirildi");
      fetchDashboardData();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here&apos;s an overview of your blog.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-icon stat-icon-indigo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </span>
            <span className="stat-delta">+12%</span>
          </div>
          <div className="stat-value">{stats.totalPosts}</div>
          <div className="stat-label">Total Posts</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-icon stat-icon-purple">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </span>
            <span className="stat-delta">+{categoriesCount}</span>
          </div>
          <div className="stat-value">{categoriesCount}</div>
          <div className="stat-label">Categories</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-icon stat-icon-green">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
            </span>
            <span className="stat-delta">+23%</span>
          </div>
          <div className="stat-value">
            {formatCompactNumber(stats.totalViews)}
          </div>
          <div className="stat-label">Total Views</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-icon stat-icon-blue">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <span className="stat-delta">{stats.drafts} drafts</span>
          </div>
          <div className="stat-value">{stats.published}</div>
          <div className="stat-label">Published</div>
        </div>
      </div>

      <div className="admin-table-card">
        <div className="admin-table-header">
          <div>
            <h2>Recent Posts</h2>
            <p>Manage and monitor your latest content</p>
          </div>
        </div>

        {loading ? (
          <div className="admin-empty">Loading posts...</div>
        ) : posts.length === 0 ? (
          <div className="admin-empty">No posts found.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th className="th-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <Link
                        to={`/posts/${post.id}`}
                        className="table-title-link"
                      >
                        {post.title}
                      </Link>
                    </td>
                    <td>
                      <span className="table-category-pill">
                        {post.category}
                      </span>
                    </td>
                    <td className="table-date">
                      {formatIsoDate(post.updatedAt || post.createdAt)}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${
                          post.status === "Draft"
                            ? "status-draft"
                            : "status-published"
                        }`}
                      >
                        {post.status || "Published"}
                      </span>
                    </td>
                    <td className="td-right">
                      <div className="table-actions">
                        <Link
                          to={`/admin/edit/${post.id}`}
                          className="action-text action-edit-text"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="action-text action-delete-text"
                          disabled={deletingId === post.id}
                          onClick={() => handleDelete(post.id, post.title)}
                        >
                          {deletingId === post.id ? "..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
