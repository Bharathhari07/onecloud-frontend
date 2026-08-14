type HeaderProps = {
  title: string;
  onToggleSidebar: () => void;
};

export default function Header({ title, onToggleSidebar }: HeaderProps) {
  return (
    <header className="flex items-center gap-4 bg-white border-b border-atlas-border" style={{ padding: "16px 28px" }}>
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
        className="w-9 h-9 rounded-md border border-atlas-border bg-white text-base text-gray-700 hover:bg-atlas-grey-bg"
      >
        ☰
      </button>
      <h1 className="text-lg text-atlas-navy">{title}</h1>
    </header>
  );
}