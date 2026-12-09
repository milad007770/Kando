
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">
          🍯 دنیایی از کشف‌های تازه
        </span>

        <h1>
          به دنیای <span>کندو</span> خوش آمدی!
        </h1>

        <p>
          خرید هوشمند، ابزارهای کاربردی،
          هوش مصنوعی و سرگرمی؛
          همه در یک جا.
        </p>

        <div className="search-box" id="search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="چی می‌خوای پیدا کنی؟"
          />
          <button type="button">جستجو</button>
        </div>

        <div className="hero-tags">
          <span>قیمت محصولات</span>
          <span>هوش مصنوعی</span>
          <span>تخفیف‌های امروز</span>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="honey-circle">
          🍯
        </div>
        <span className="floating-item item-one">✨</span>
        <span className="floating-item item-two">⭐</span>
        <span className="floating-item item-three">🐝</span>
      </div>
    </section>
  );
}
