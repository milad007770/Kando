
const categories = [
  {
    icon: "🛍️",
    title: "خرید هوشمند",
    description: "مقایسه قیمت و پیدا کردن بهترین خرید",
    link: "#shopping",
    color: "gold",
  },
  {
    icon: "🤖",
    title: "هوش مصنوعی",
    description: "ابزارهای هوشمند و کاربردی",
    link: "/ai",
    color: "purple",
  },
  {
    icon: "🔥",
    title: "ترندهای روز",
    description: "داغ‌ترین موضوعات و اتفاقات",
    link: "#trending",
    color: "orange",
  },
  {
    icon: "🎮",
    title: "سرگرمی و مسابقه",
    description: "چالش‌ها و آزمون‌های جذاب",
    link: "#fun",
    color: "blue",
  },
  {
    icon: "🧰",
    title: "جعبه ابزار",
    description: "ابزارهای رایگان و روزمره",
    link: "#tools",
    color: "green",
  },
  {
    icon: "💎",
    title: "پیشنهادهای ویژه",
    description: "فرصت‌های جذاب و منتخب",
    link: "#offers",
    color: "pink",
  },
];

export default function CategoryGrid() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <span>دنیای کندو</span>
        <h2>از کجا شروع کنیم؟</h2>
        <p>
          هر چیزی که نیاز داری، فقط چند کلیک با تو فاصله دارد.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <a
            href={category.link}
            className={`category-card ${category.color}`}
            key={category.title}
          >
            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.title}</h3>

            <p>{category.description}</p>

            <span className="category-arrow">
              ← مشاهده
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
