type HeaderProps = {
  title: string;
  onToggleSidebar: () => void;
};

export default function Header({ title, onToggleSidebar }: HeaderProps) {
  return (
    <header className="dashboard-header">
      <button
        type="button"
        className="sidebar-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <h1 className="dashboard-title">{title}</h1>
    </header>
  );
}