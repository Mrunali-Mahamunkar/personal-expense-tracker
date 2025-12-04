import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const [form, setForm] = useState({
    description: "",
    amount: "",
    date: "",
    type: "income",
    category: "salary",
  });

  const [selectedMonth, setSelectedMonth] = useState("all");
  const [searchText, setSearchText] = useState("");

  const categories = [
    "travel",
    "clothes",
    "shopping",
    "grocery",
    "food",
    "salary",
    "other",
  ];

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));

    if (saved && Array.isArray(saved)) {
      setTransactions(saved);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem("transactions", JSON.stringify(transactions));
    }
  }, [transactions]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // FIXED handleSubmit with correct validation
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.description || !form.amount || !form.date) {
      alert("All fields are required!");
      return;
    }

    const formattedDate = new Date(form.date)
      .toISOString()
      .split("T")[0]; // yyyy-mm-dd

    const newData = { ...form, date: formattedDate };

    if (editingIndex !== null) {
      const updated = [...transactions];
      updated[editingIndex] = newData;
      setTransactions(updated);
      setEditingIndex(null);
    } else {
      setTransactions([...transactions, newData]);
    }

    setForm({
      description: "",
      amount: "",
      date: "",
      type: "income",
      category: "salary",
    });
  };

  const handleEdit = (index) => {
    const item = transactions[index];
    setForm({
      ...item,
      date: item.date, // ensure date loads properly
    });
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    const updated = transactions.filter((_, i) => i !== index);
    setTransactions(updated);

    localStorage.setItem("transactions", JSON.stringify(updated));
  };

  // Search + Month Filter
  const filteredTransactions = transactions.filter((t) => {
    if (selectedMonth !== "all") {
      const month = new Date(t.date).getMonth() + 1;
      if (String(month) !== selectedMonth) return false;
    }
    const q = searchText.toLowerCase();
    return (
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.type.toLowerCase().includes(q)
    );
  });

  // Totals
  const incomeTotal = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, cur) => sum + Number(cur.amount), 0);

  const expenseTotal = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, cur) => sum + Number(cur.amount), 0);

  const barData = [
    { name: "Income", value: incomeTotal },
    { name: "Expense", value: expenseTotal },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Personal Expense Tracker</h1>

      {/* ------------------ FORM ------------------ */}
      <div style={styles.formCard}>
        <h2 style={styles.cardHeading}>Add Transaction</h2>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            name="amount"
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            style={styles.input}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <button style={styles.button}>
            {editingIndex !== null ? "Update" : "Add"}
          </button>
        </form>
      </div>

      {/* ------------------ CHART ------------------ */}
      <div style={styles.chartCard}>
        <h2 style={styles.cardHeading}>Income vs Expense</h2>
        <BarChart width={400} height={250} data={barData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#2563EB" />
        </BarChart>
      </div>

      {/* ------------------ TABLE ------------------ */}
      <div style={styles.tableCard}>
        <h2 style={styles.cardHeading}>Transactions</h2>

        {/* Search + Month */}
        <div style={styles.filterRow}>
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={styles.searchInput}
          />
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            style={styles.monthSelect}
          >
            <option value="all">All Months</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(0, i).toLocaleString("default", { month: "long" })}
              </option>
            ))}
          </select>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t, i) => (
              <tr key={i} style={styles.tableRow}>
                <td style={styles.td}>{t.description}</td>
                <td style={styles.td}>₹{t.amount}</td>
                <td style={styles.td}>{t.date}</td>
                <td style={styles.td}>{t.type}</td>
                <td style={styles.td}>{t.category}</td>
                <td style={styles.td}>
                  <button style={styles.editBtn} onClick={() => handleEdit(i)}>
                    Edit
                  </button>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(i)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------------------- CSS-IN-JS STYLES -------------------- */
const styles = {
  container: {
    padding: "40px 20px",
    background: "#F3F4F6",
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#2563EB",
    fontSize: "2rem",
    fontWeight: "600",
    marginBottom: "30px",
  },
  formCard: {
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    maxWidth: "650px",
    margin: "0 auto 40px",
  },
  cardHeading: {
    color: "#2563EB",
    fontSize: "1.4rem",
    fontWeight: "500",
    marginBottom: "20px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "12px",
    border: "1px solid #D1D5DB",
    width: "200px",
    fontSize: "0.95rem",
    outline: "none",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
  },
  button: {
    padding: "12px 30px",
    background: "#2563EB",
    color: "white",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: "500",
  },
  chartCard: {
    background: "white",
    padding: "25px",
    borderRadius: "20px",
    textAlign: "center",
    maxWidth: "450px",
    margin: "0 auto 40px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },
  tableCard: {
    background: "white",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    maxWidth: "900px",
    margin: "0 auto 40px",
  },
  filterRow: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  searchInput: {
    padding: "12px 15px",
    borderRadius: "12px",
    border: "1px solid #D1D5DB",
    width: "250px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.06)",
  },
  monthSelect: {
    padding: "12px 15px",
    borderRadius: "12px",
    border: "1px solid #D1D5DB",
    width: "170px",
    background: "white",
    boxShadow: "0 3px 8px rgba(0,0,0,0.06)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    borderRadius: "15px",
    overflow: "hidden",
  },
  th: {
    background: "#2563EB",
    color: "white",
    padding: "12px 15px",
    fontWeight: "500",
  },
  td: {
    padding: "12px 15px",
    borderBottom: "1px solid #E5E7EB",
  },
  tableRow: {
    transition: "0.2s",
    cursor: "pointer",
  },
  editBtn: {
    padding: "6px 12px",
    background: "#3B82F6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    marginRight: 5,
  },
  deleteBtn: {
    padding: "6px 12px",
    background: "#EF4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },
};
