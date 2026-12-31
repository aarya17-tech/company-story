import {
  Building2,
  LayoutDashboard,
  FileText,
  ShieldCheck
} from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container">

        <a href="#overview" className="brand">
          <div className="brand-icon">
            <Building2 size={25} />
          </div>

          <div>
            <h1>CompanyStory</h1>
            <span>Corporate Intelligence</span>
          </div>
        </a>

        <nav
          className="header-nav"
          aria-label="Main navigation"
        >
          <a href="#overview">
            <LayoutDashboard size={17} />
            Overview
          </a>

          <a href="#filings">
            <FileText size={17} />
            Filings
          </a>

          <a href="#data-quality">
            <ShieldCheck size={17} />
            Data Quality
          </a>
        </nav>

        <span className="demo-label">
          Demo Dataset
        </span>

      </div>
    </header>
  );
}