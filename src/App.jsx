
import { useEffect, useState, useRef } from "react";
import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Main from "./Components/Main";
import Search from "./Components/Search";
import apiRequest from "./Api/apiRequest";

function App() {
  const APIURL = "https://todo-app-0hfq.onrender.com/items";

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [newItem, setNewItem] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const confettiShown = useRef(false);

  const blast = () => {
    const count = 200;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio, opts) {
      window.confetti(
        Object.assign({}, defaults, opts, {
          particleCount: Math.floor(count * particleRatio)
        })
      );
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(APIURL);

        if (!response.ok) {
          throw new Error("Todo-Error (Reload)");
        }

        const data = await response.json();

        setItems(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchData, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const total = items.length;
    const completed = items.filter(item => item.checked).length;

    if (total > 0 && total === completed && !confettiShown.current) {
      if (window.confetti) {
        blast();
      }

      confettiShown.current = true;
    }

    if (total === 0 || total !== completed) {
      confettiShown.current = false;
    }
  }, [items]);

  async function addItem(newItem) {
    if (!newItem.trim()) return;

    const id = Date.now();

    const addNewItem = {
      id,
      checked: false,
      desc: newItem
    };

    setItems(prev => [...prev, addNewItem]);

    const result = await apiRequest(APIURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addNewItem)
    });

    if (result) {
      setError(result);
    }
  }

  async function handlecheck(id) {
    const listitems = items.map(item =>
      item.id === id
        ? { ...item, checked: !item.checked }
        : item
    );

    setItems(listitems);

    const selectedItem = listitems.find(item => item.id === id);

    const result = await apiRequest(`${APIURL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        checked: selectedItem.checked
      })
    });

    if (result) {
      setError(result);
    }
  }

  async function handleDelete(id) {
    setItems(items.filter(item => item.id !== id));

    const result = await apiRequest(`${APIURL}/${id}`, {
      method: "DELETE"
    });

    if (result) {
      setError(result);
    }
  }

  async function handleEdit(id, newDesc) {
    setItems(items.map(item =>
      item.id === id
        ? { ...item, desc: newDesc }
        : item
    ));

    const result = await apiRequest(`${APIURL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        desc: newDesc
      })
    });

    if (result) {
      setError(result);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!newItem.trim()) return;

    addItem(newItem.trim());
    setNewItem("");
  }

  async function handleClearAll() {
    const itemsToDelete = [...items];

    setItems([]);

    for (let item of itemsToDelete) {
      const result = await apiRequest(`${APIURL}/${item.id}`, {
        method: "DELETE"
      });

      if (result) {
        setError(result);
      }
    }
  }

  const searchedItems = items.filter(item =>
    item.desc.toLowerCase().includes(search.toLowerCase())
  );

  const filteredItems = searchedItems.filter(item => {
    if (filter === "active") return !item.checked;
    if (filter === "completed") return item.checked;
    return true;
  });

  const total = items.length;
  const completed = items.filter(item => item.checked).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  const tabStyle = (tabName) => ({
    padding: "6px 14px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    background: filter === tabName ? "#2196F3" : "#e0e0e0",
    color: filter === tabName ? "#fff" : "#333"
  });

  return (
    <div className="app">
      <div className="todo" style={{ maxWidth: "550px", margin: "0 auto" }}>

        <Header title="Naveen Prasath" />

        <Search search={search} setSearch={setSearch} />

        <div style={{ margin: "15px 0" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "13px",
            marginBottom: "5px"
          }}>
            <span>Progress</span>
            <span>{completed}/{total} - {progress}%</span>
          </div>

          <div style={{
            width: "100%",
            height: "10px",
            background: "#e0e0e0",
            borderRadius: "10px",
            overflow: "hidden"
          }}>
            <div style={{
              width: `${progress}%`,
              height: "100%",
              background: progress === 100 ? "#4CAF50" : "#2196F3",
              transition: "width 0.3s ease"
            }}></div>
          </div>
        </div>

        <div style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          margin: "15px 0"
        }}>
          <button style={tabStyle("all")} onClick={() => setFilter("all")}>
            All ({items.length})
          </button>

          <button style={tabStyle("active")} onClick={() => setFilter("active")}>
            Active ({items.filter(item => !item.checked).length})
          </button>

          <button style={tabStyle("completed")} onClick={() => setFilter("completed")}>
            Completed ({completed})
          </button>
        </div>

        <div className="main">
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <Main
              items={filteredItems}
              handlecheck={handlecheck}
              handleDelete={handleDelete}
              handleEdit={handleEdit}
            />
          )}
        </div>

        <Footer
          handleSubmit={handleSubmit}
          newItem={newItem}
          setNewItem={setNewItem}
          handleClearAll={handleClearAll}
        />

      </div>
    </div>
  );
}

export default App;