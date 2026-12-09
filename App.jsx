import { useState } from "react";
import { products } from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("none");
  const [showCart, setShowCart] = useState(false);

  const filtered = products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  const addToCart = (p) => setCart([...cart, p]);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <header style={{ background: "#1a237e", color: "white", padding: "20px", textAlign: "center" }}>
        <h1 style={{ color: "white" }}>🛒 ShopKart - Best Online Shopping</h1>
        <p>Free Delivery | Best Price | Easy Return</p>
        <button onClick={() => setShowCart(!showCart)} style={{ background: "orange", padding: "10px 20px", border: "none", borderRadius: "20px", fontWeight: "bold" }}>
          My Cart ({cart.length}) - ₹{total}
        </button>
      </header>

      <div style={{ padding: "20px", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
        <input placeholder="Search product..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: "10px", width: "220px", borderRadius: "8px" }} />
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: "10px", borderRadius: "8px" }}>
          <option value="none">Sort By</option>
          <option value="low">Price: Kam se Zyada</option>
          <option value="high">Price: Zyada se Kam</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {["All", "Electronics", "Fashion", "Home"].map((c) => (
          <button key={c} onClick={() => setCategory(c)} style={{ padding: "8px 15px", borderRadius: "20px", background: category === c ? "#1a237e" : "white", color: category === c ? "white" : "black" }}>{c}</button>
        ))}
      </div>

      {showCart && (
        <div style={{ background: "#fff3e0", margin: "20px", padding: "15px", borderRadius: "10px" }}>
          <h2>My Cart</h2>
          {cart.length === 0 ? <p>Cart khali hai</p> : cart.map((item, i) => <p key={i}>{item.name} - ₹{item.price}</p>)}
          <h3>Total: ₹{total}</h3>
          <button onClick={() => { alert("Order Placed! Thank You!"); setCart([]); }} style={{ background: "green", color: "white", padding: "10px 20px", border: "none", borderRadius: "8px" }}>Checkout - Order Karo</button>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px", padding: "20px" }}>
        {filtered.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", borderRadius: "12px", padding: "15px", textAlign: "center", background: "white" }}>
            <img src={p.image} alt={p.name} style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "8px" }} />
            <h3>{p.name}</h3>
            <p>⭐ {p.rating} | {p.category}</p>
            <h3 style={{ color: "green" }}>₹{p.price}</h3>
            <button onClick={() => addToCart(p)} style={{ background: "#1a237e", color: "white", padding: "10px", width: "100%", border: "none", borderRadius: "8px" }}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
