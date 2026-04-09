import { useEffect, useState } from "react";

const ARTICLE_API = "https://travel-project-bvtf.onrender.com/articles";
const DEST_API = "https://travel-project-bvtf.onrender.com/destinations";

export default function App() {
  const [activeTab, setActiveTab] = useState("articles");
  const [articles, setArticles] = useState([]);
  const [destinations, setDestinations] = useState([]);

  const [articleForm, setArticleForm] = useState({ title: "", date: "", description: "", image: "" });
  const [destForm, setDestForm] = useState({ name: "", subtitle: "", image: "" });

  const [editArticleId, setEditArticleId] = useState(null);
  const [editDestId, setEditDestId] = useState(null);

  const loadArticles = async () => {
    const res = await fetch(ARTICLE_API);
    setArticles(await res.json());
  };
  const loadDestinations = async () => {
    const res = await fetch(DEST_API);
    setDestinations(await res.json());
  };

  useEffect(() => { loadArticles(); loadDestinations(); }, []);

  const handleArticleChange = (e) => setArticleForm({ ...articleForm, [e.target.name]: e.target.value });
  const handleDestChange = (e) => setDestForm({ ...destForm, [e.target.name]: e.target.value });

  const submitArticle = async () => {
    if (editArticleId) {
      await fetch(`${ARTICLE_API}/${editArticleId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(articleForm) });
      setEditArticleId(null);
    } else {
      await fetch(ARTICLE_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(articleForm) });
    }
    setArticleForm({ title: "", date: "", description: "", image: "" });
    loadArticles();
  };

  const submitDest = async () => {
    if (editDestId) {
      await fetch(`${DEST_API}/${editDestId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(destForm) });
      setEditDestId(null);
    } else {
      await fetch(DEST_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(destForm) });
    }
    setDestForm({ name: "", subtitle: "", image: "" });
    loadDestinations();
  };

  const deleteArticle = async (id) => { if (window.confirm("Delete this article?")) { await fetch(`${ARTICLE_API}/${id}`, { method: "DELETE" }); loadArticles(); } };
  const deleteDest = async (id) => { if (window.confirm("Delete this destination?")) { await fetch(`${DEST_API}/${id}`, { method: "DELETE" }); loadDestinations(); } };

  const startEditArticle = (item) => { setArticleForm({ title: item.title, date: item.date, description: item.description, image: item.image }); setEditArticleId(item._id); };
  const startEditDest = (item) => { setDestForm({ name: item.name, subtitle: item.subtitle, image: item.image }); setEditDestId(item._id); };

  const cancelArticle = () => { setArticleForm({ title: "", date: "", description: "", image: "" }); setEditArticleId(null); };
  const cancelDest = () => { setDestForm({ name: "", subtitle: "", image: "" }); setEditDestId(null); };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.h1}>Travel Admin Dashboard</h1>
        <p style={styles.subtitle}>Manage your articles and destinations</p>
      </div>

      {/* Tabs */}
      <div style={styles.tabBar}>
        {["articles", "destinations"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}
          >
            {tab === "articles" ? "📝 Articles" : "📍 Destinations"}
          </button>
        ))}
      </div>

      {/* Articles Pane */}
      {activeTab === "articles" && (
        <div style={styles.pane}>
          {/* Form */}
          <div style={styles.formCard}>
            <h2 style={styles.formTitle}>{editArticleId ? "Edit Article" : "New Article"}</h2>
            {editArticleId && <div style={styles.editingBanner}>Editing existing article</div>}

            <Field label="Title">
              <input name="title" placeholder="Enter article title" value={articleForm.title} onChange={handleArticleChange} style={styles.input} />
            </Field>
            <Field label="Date">
              <input name="date" type="date" value={articleForm.date} onChange={handleArticleChange} style={styles.input} />
            </Field>
            <Field label="Description">
              <textarea name="description" placeholder="Write a short description..." value={articleForm.description} onChange={handleArticleChange} style={styles.textarea} />
            </Field>
            <Field label="Image URL">
              <input name="image" placeholder="https://..." value={articleForm.image} onChange={handleArticleChange} style={styles.input} />
            </Field>

            <div style={styles.btnRow}>
              <button onClick={submitArticle} style={styles.btnPrimary}>Save Article</button>
              {editArticleId && <button onClick={cancelArticle} style={styles.btnGhost}>Cancel</button>}
            </div>
          </div>

          {/* Cards */}
          <div style={styles.cardsArea}>
            <div style={styles.cardsHeader}>
              <strong style={styles.cardsTitle}>All Articles</strong>
              <span style={styles.cardsCount}>{articles.length} item{articles.length !== 1 ? "s" : ""}</span>
            </div>
            {articles.length === 0
              ? <div style={styles.empty}>No articles yet. Add your first one.</div>
              : <div style={styles.cardsGrid}>
                  {articles.map(item => (
                    <div key={item._id} style={styles.card}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={styles.cardImg}
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                      <div style={styles.cardBody}>
                        {item.date && <div style={styles.cardMeta}>{item.date}</div>}
                        <h3 style={styles.cardTitle}>{item.title}</h3>
                        <p style={styles.cardDesc}>{item.description}</p>
                      </div>
                      <div style={styles.cardActions}>
                        <button onClick={() => startEditArticle(item)} style={styles.btnEdit}>Edit</button>
                        <button onClick={() => deleteArticle(item._id)} style={styles.btnDelete}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
            }
          </div>
        </div>
      )}

      {/* Destinations Pane */}
      {activeTab === "destinations" && (
        <div style={styles.pane}>
          {/* Form */}
          <div style={styles.formCard}>
            <h2 style={styles.formTitle}>{editDestId ? "Edit Destination" : "New Destination"}</h2>
            {editDestId && <div style={styles.editingBanner}>Editing existing destination</div>}

            <Field label="Place Name">
              <input name="name" placeholder="e.g. Bali, Indonesia" value={destForm.name} onChange={handleDestChange} style={styles.input} />
            </Field>
            <Field label="Subtitle">
              <input name="subtitle" placeholder="A short tagline" value={destForm.subtitle} onChange={handleDestChange} style={styles.input} />
            </Field>
            <Field label="Image URL">
              <input name="image" placeholder="https://..." value={destForm.image} onChange={handleDestChange} style={styles.input} />
            </Field>

            <div style={styles.btnRow}>
              <button onClick={submitDest} style={styles.btnPrimary}>Save Destination</button>
              {editDestId && <button onClick={cancelDest} style={styles.btnGhost}>Cancel</button>}
            </div>
          </div>

          {/* Cards */}
          <div style={styles.cardsArea}>
            <div style={styles.cardsHeader}>
              <strong style={styles.cardsTitle}>All Destinations</strong>
              <span style={styles.cardsCount}>{destinations.length} item{destinations.length !== 1 ? "s" : ""}</span>
            </div>
            {destinations.length === 0
              ? <div style={styles.empty}>No destinations yet. Add your first one.</div>
              : <div style={styles.cardsGrid}>
                  {destinations.map(item => (
                    <div key={item._id} style={styles.card}>
                      <img
                        src={item.image}
                        alt={item.name}
                        style={styles.cardImg}
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                      <div style={styles.cardBody}>
                        <h3 style={styles.cardTitle}>{item.name}</h3>
                        <p style={styles.cardDesc}>{item.subtitle}</p>
                      </div>
                      <div style={styles.cardActions}>
                        <button onClick={() => startEditDest(item)} style={styles.btnEdit}>Edit</button>
                        <button onClick={() => deleteDest(item._id)} style={styles.btnDelete}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
            }
          </div>
        </div>
      )}
    </div>
  );
}

// Small helper for form fields
function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={styles.fieldLabel}>{label}</label>
      {children}
    </div>
  );
}

const styles = {
  page: { padding: "24px", fontFamily: "system-ui, sans-serif", background: "#f5f6fa", minHeight: "100vh" },
  header: { marginBottom: 20 },
  h1: { fontSize: 22, fontWeight: 600, color: "#111", margin: 0 },
  subtitle: { fontSize: 14, color: "#888", marginTop: 4 },

  tabBar: { display: "flex", gap: 4, borderBottom: "1px solid #e5e7eb", marginBottom: 24 },
  tab: { padding: "10px 20px", fontSize: 14, fontWeight: 500, color: "#888", border: "none", background: "transparent", cursor: "pointer", borderBottom: "2px solid transparent", marginBottom: -1 },
  tabActive: { color: "#111", borderBottom: "2px solid #111" },

  pane: { display: "grid", gridTemplateColumns: "320px 1fr", gap: 24, alignItems: "start" },

  formCard: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 20 },
  formTitle: { fontSize: 15, fontWeight: 600, color: "#111", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #f0f0f0" },
  editingBanner: { background: "#fffbeb", color: "#92400e", fontSize: 12, padding: "6px 12px", borderRadius: 8, marginBottom: 12, border: "1px solid #fde68a" },

  fieldLabel: { display: "block", fontSize: 11, fontWeight: 600, color: "#888", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.5px" },
  input: { width: "100%", padding: "9px 12px", border: "1px solid #e5e7eb", borderRadius: 8, background: "#fafafa", fontSize: 14, outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", padding: "9px 12px", border: "1px solid #e5e7eb", borderRadius: 8, background: "#fafafa", fontSize: 14, outline: "none", minHeight: 80, resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" },

  btnRow: { display: "flex", gap: 8, marginTop: 16 },
  btnPrimary: { flex: 1, padding: "9px 16px", background: "#111", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" },
  btnGhost: { padding: "9px 16px", background: "transparent", color: "#888", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" },

  cardsArea: {},
  cardsHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  cardsTitle: { fontSize: 15, fontWeight: 600, color: "#111" },
  cardsCount: { fontSize: 13, color: "#aaa" },

  cardsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 },
  card: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" },
  cardImg: { width: "100%", height: 130, objectFit: "cover", display: "block", background: "#f5f5f5" },
  cardBody: { padding: 12 },
  cardMeta: { fontSize: 11, color: "#aaa", marginBottom: 4 },
  cardTitle: { fontSize: 14, fontWeight: 600, color: "#111", marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  cardDesc: { fontSize: 12, color: "#888", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" },
  cardActions: { display: "flex", gap: 6, padding: "0 12px 12px" },

  btnEdit: { flex: 1, padding: 6, fontSize: 12, fontWeight: 500, background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe", borderRadius: 6, cursor: "pointer" },
  btnDelete: { flex: 1, padding: 6, fontSize: 12, fontWeight: 500, background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca", borderRadius: 6, cursor: "pointer" },

  empty: { padding: "40px 20px", textAlign: "center", color: "#aaa", fontSize: 14, background: "#fff", border: "1px dashed #e5e7eb", borderRadius: 12 },
};

