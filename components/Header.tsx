
export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="/" className="logo">
          <span className="logo-icon">🍯</span>
          <span>کندو</span>
        </a>

        <nav className="nav-links">
          <a href="/">خانه</a>
          <a href="#shopping">خرید هوشمند</a>
          <a href="#ai">هوش مصنوعی</a>
          <a href="#trending">ترندهای روز</a>
          <a href="#fun">سرگرمی</a>
        </nav>

        <a href="#search" className="header-button">
          شروع کشف
        </a>
      </div>
    </header>
  );
}
