/**
 * Page Template
 * Simple wrapper for page content - animations disabled for debugging
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="flex-1 flex flex-col">{children}</div>;
}
