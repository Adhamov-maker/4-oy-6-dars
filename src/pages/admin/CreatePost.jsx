import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const API_BASE = "https://blogify-oquvchi.vercel.app/api";

function CreatePost() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    status: "Published",
    image: "",
    excerpt: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await fetch(`${API_BASE}/categories`);
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.categories || [];
        const names = list.map((c) => (typeof c === "string" ? c : c.name));
        if (names.length > 0) {
          setCategories(names);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    if (!isEditMode) return;

    const loadPost = async () => {
      setFetching(true);
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE}/posts/${id}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!res.ok) {
          throw new Error("Post ma'lumotlarini yuklab bo'lmadi");
        }
        const data = await res.json();
        const post = data.post || data;
        setFormData({
          title: post.title || "",
          category: post.category || "Technology",
          status: post.status || "Published",
          image: post.image || "",
          excerpt: post.excerpt || "",
          content: post.content || "",
        });
      } catch (error) {
        toast.error(error.message);
        navigate("/admin");
      } finally {
        setFetching(false);
      }
    };

    loadPost();
  }, [id, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error("Post title va content kiritilishi shart");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth", { replace: true });
      return;
    }

    const selectedCategory =
      formData.category || categories[0] || "Technology";
    const autoExcerpt =
      formData.excerpt.trim() ||
      formData.content.replace(/#+/g, "").trim().slice(0, 140);

    setLoading(true);
    try {
      const url = isEditMode ? `${API_BASE}/posts/${id}` : `${API_BASE}/posts`;
      const method = isEditMode ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          category: selectedCategory,
          status: formData.status,
          excerpt: autoExcerpt,
          content: formData.content,
          image:
            formData.image.trim() ||
            "https://picsum.photos/seed/blogify-new/1200/700",
        }),
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        toast.error("Sessiya tugagan, qayta kiring");
        navigate("/auth", { replace: true });
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Saqlashda xatolik yuz berdi");
      }

      toast.success(
        isEditMode
          ? "Post muvaffaqiyatli yangilandi"
          : "Yangi post muvaffaqiyatli yaratildi"
      );
      navigate("/admin");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="admin-page">
        <div className="admin-empty">Loading post...</div>
      </div>
    );
  }

  const categoryOptions =
    categories.length > 0
      ? categories
      : ["Technology", "Productivity", "Design"];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>{isEditMode ? "Edit Post" : "Create New Post"}</h1>
          <p>
            {isEditMode
              ? "Update the details of your blog post"
              : "Fill in the details to create a new blog post"}
          </p>
        </div>
      </div>

      <form className="create-post-grid" onSubmit={handleSubmit}>
        <div className="create-post-main-card">
          <div className="form-group">
            <label htmlFor="title">Post Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Enter post title..."
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="excerpt">Short Excerpt</label>
            <input
              id="excerpt"
              name="excerpt"
              type="text"
              placeholder="Brief summary (optional)..."
              value={formData.excerpt}
              onChange={handleChange}
            />
          </div>

          <div className="form-group create-content-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              rows="14"
              placeholder="Write your post content here..."
              value={formData.content}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="create-post-side">
          <div className="side-card">
            <h3>Post Settings</h3>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="side-card">
            <h3>Featured Image</h3>

            <div
              className="upload-dropzone"
              onClick={() => fileInputRef.current?.click()}
            >
              {formData.image ? (
                <img
                  src={formData.image}
                  alt="Featured preview"
                  className="upload-preview-img"
                />
              ) : (
                <>
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6b7280"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span className="upload-title">
                    Click to upload or drag and drop
                  </span>
                  <span className="upload-hint">PNG, JPG or WEBP</span>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                hidden
              />
            </div>

            <div className="form-group">
              <input
                name="image"
                type="url"
                placeholder="Or paste image URL..."
                value={formData.image.startsWith("data:") ? "" : formData.image}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="create-post-actions">
            <button
              type="submit"
              className="publish-btn"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : isEditMode
                  ? "Update Post"
                  : "Publish Post"}
            </button>
            <Link to="/admin" className="cancel-btn">
              Cancel
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreatePost;
