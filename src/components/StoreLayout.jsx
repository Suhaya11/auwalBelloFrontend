// Shared content width and background for pages below the site header.
function StoreLayout({ children }) {
  return (
    <main className="min-h-[calc(100vh-150px)] bg-paper px-5 py-8 text-ink sm:px-8 sm:py-12">
      <div className="mx-auto max-w-7xl">
        {children}
      </div>
    </main>
  );
}

export default StoreLayout;
