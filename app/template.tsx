export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div id="page-canvas" className="page-canvas">
      {children}
    </div>
  );
}
