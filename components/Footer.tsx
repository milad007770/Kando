
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>🍯 کندو</h2>
          <p>
            دنیایی برای کشف فرصت‌های تازه،
            خرید هوشمند و تجربه‌های جذاب.
          </p>
        </div>

        <div className="footer-links">
          <h3>دسترسی سریع</h3>
          <a href="/">صفحه اصلی</a>
          <a href="#shopping">خرید هوشمند</a>
          <a href="#ai">هوش مصنوعی</a>
          <a href="#trending">ترندهای روز</a>
        </div>

        <div className="footer-links">
          <h3>درباره کندو</h3>
          <a href="#about">درباره ما</a>
          <a href="#contact">تماس با ما</a>
          <a href="#privacy">حریم خصوصی</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} کندو؛
          تمامی حقوق محفوظ است.
        </p>
        <span>ساخته شده با ❤️ برای کاربران فارسی‌زبان</span>
      </div>
    </footer>
  );
}
