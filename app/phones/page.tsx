
"use client";

import { useMemo, useState } from "react";

const phones = [
  {
    id: 1,
    brand: "Apple",
    name: "iPhone 17 Pro Max",
    storage: "256GB",
    price: 185000000,
    ram: "12GB",
    camera: "48MP",
    battery: "5088mAh",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
  },
  {
    id: 2,
    brand: "Samsung",
    name: "Galaxy S25 Ultra",
    storage: "256GB",
    price: 165000000,
    ram: "12GB",
    camera: "200MP",
    battery: "5000mAh",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
  },
  {
    id: 3,
    brand: "Xiaomi",
    name: "Xiaomi 15 Ultra",
    storage: "512GB",
    price: 125000000,
    ram: "16GB",
    camera: "50MP",
    battery: "5410mAh",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
  },
  {
    id: 4,
    brand: "Apple",
    name: "iPhone 16 Pro",
    storage: "256GB",
    price: 145000000,
    ram: "8GB",
    camera: "48MP",
    battery: "3582mAh",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
  },
  {
    id: 5,
    brand: "Samsung",
    name: "Galaxy S24 Ultra",
    storage: "256GB",
    price: 115000000,
    ram: "12GB",
    camera: "200MP",
    battery: "5000mAh",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
  },
];

const money = (price: number) =>
  price.toLocaleString("fa-IR") + " تومان";

export default function PhonesPage() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("همه");
  const [sort, setSort] = useState("cheap");
  const [selected, setSelected] = useState<number[]>([]);

  const filtered = useMemo(() => {
    return phones
      .filter((phone) => {
        const matchesSearch =
          phone.name.toLowerCase().includes(search.toLowerCase());

        const matchesBrand =
          brand === "همه" || phone.brand === brand;

        return matchesSearch && matchesBrand;
      })
      .sort((a, b) =>
        sort === "cheap"
          ? a.price - b.price
          : b.price - a.price
      );
  }, [search, brand, sort]);

  function toggleCompare(id: number) {
    setSelected((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : old.length < 2
          ? [...old, id]
          : old
    );
  }

  const comparison = phones.filter((phone) =>
    selected.includes(phone.id)
  );

  return (
    <main
      dir="rtl"
      style={{
        minHeight: "100vh",
        background: "#fffaf0",
        padding: "30px 16px",
        color: "#29251e",
      }}
    >
      <div style={{ maxWidth: 1050, margin: "auto" }}>
        <a href="/" style={{ color: "#a87513" }}>
          ← بازگشت به کندو
        </a>

        <header style={{ textAlign: "center", padding: "35px 0" }}>
          <div style={{ fontSize: 45 }}>🍯</div>
          <h1 style={{ fontSize: 30, color: "#a87513" }}>
            مقایسه قیمت گوشی
          </h1>
          <p>بهترین گوشی رو با بهترین قیمت پیدا کن!</p>
        </header>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 نام گوشی رو جستجو کن..."
          style={inputStyle}
        />

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          margin: "18px 0",
        }}>
          {["همه", "Apple", "Samsung", "Xiaomi"].map((item) => (
            <button
              key={item}
              onClick={() => setBrand(item)}
              style={{
                ...buttonStyle,
                background: brand === item ? "#d99b24" : "#fff",
                color: brand === item ? "#fff" : "#333",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{ marginBottom: 20 }}>
          <label>مرتب‌سازی: </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={selectStyle}
          >
            <option value="cheap">ارزان‌ترین</option>
            <option value="expensive">گران‌ترین</option>
          </select>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
          gap: 16,
        }}>
          {filtered.map((phone) => (
            <article key={phone.id} style={cardStyle}>

              <div style={{
                height: 190,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 12,
                background: "#fff",
                borderRadius: 12,
                marginBottom: 15,
              }}>
                <img
                  src={phone.image}
                  alt={phone.name}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>

              <span style={{ color: "#a87513" }}>
                {phone.brand}
              </span>

              <h3>{phone.name}</h3>
              <p>{phone.storage}</p>

              <h3 style={{ color: "#16834b" }}>
                {money(phone.price)}
              </h3>

              <p>رم: {phone.ram}</p>
              <p>دوربین: {phone.camera}</p>
              <p>باتری: {phone.battery}</p>

              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
                marginTop: 15,
                marginBottom: 12,
              }}>
                <a
                  href={`https://torob.com/search/?query=${encodeURIComponent(
                    phone.name + " " + phone.storage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#fff1e8",
                    color: "#e76b25",
                    padding: 12,
                    borderRadius: 10,
                    textAlign: "center",
                    textDecoration: "none",
                    fontWeight: "bold",
                  }}
                >
                  🔎 ترب
                </a>

                <a
                  href={`https://www.digikala.com/search/?q=${encodeURIComponent(
                    phone.name + " " + phone.storage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#fff0f0",
                    color: "#d92d42",
                    padding: 12,
                    borderRadius: 10,
                    textAlign: "center",
                    textDecoration: "none",
                    fontWeight: "bold",
                  }}
                >
                  🛍️ دیجی‌کالا
                </a>
              </div>

              <button
                onClick={() => toggleCompare(phone.id)}
                style={{
                  ...buttonStyle,
                  width: "100%",
                  background: selected.includes(phone.id)
                    ? "#16834b"
                    : "#d99b24",
                  color: "white",
                }}
              >
                {selected.includes(phone.id)
                  ? "✓ انتخاب شد"
                  : "افزودن به مقایسه"}
              </button>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ textAlign: "center", padding: 30 }}>
            گوشی موردنظر پیدا نشد.
          </p>
        )}

        {comparison.length > 0 && (
          <section style={{
            marginTop: 35,
            padding: 20,
            background: "#fff",
            borderRadius: 16,
          }}>
            <h2>⚖️ مقایسه گوشی‌ها</h2>

            {comparison.map((phone) => (
              <div key={phone.id} style={{
                padding: 12,
                borderBottom: "1px solid #eee",
              }}>
                <strong>{phone.name}</strong>
                <p>قیمت: {money(phone.price)}</p>
                <p>رم: {phone.ram}</p>
                <p>دوربین: {phone.camera}</p>
                <p>باتری: {phone.battery}</p>
              </div>
            ))}
          </section>
        )}

        <p style={{
          textAlign: "center",
          color: "#a87513",
          marginTop: 40,
        }}>
          🍯 کندو؛ انتخاب هوشمندانه‌تر
        </p>

        <p style={{
          textAlign: "center",
          fontSize: 12,
          color: "#999",
        }}>
          قیمت‌ها آزمایشی هستند و قیمت فروشگاه‌های واقعی نیستند.
        </p>
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: 15,
  border: "1px solid #e8d8b7",
  borderRadius: 12,
  fontSize: 16,
  boxSizing: "border-box" as const,
};

const buttonStyle = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
};

const selectStyle = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ddd",
};

const cardStyle = {
  background: "#fff",
  padding: 18,
  borderRadius: 16,
  border: "1px solid #f0e5d1",
  boxShadow: "0 4px 15px rgba(0,0,0,0.04)",
};
