import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export default function AppLayout({ children, title, subtitle }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F2ECE2]">
      <Sidebar />
      <div className="lg:ml-56 xl:ml-60 flex flex-col min-h-screen">
        <Topbar title={title} subtitle={subtitle} />
        <main className="flex-1 p-4 sm:p-6 relative">
          {/* Psi watermark */}
          <div
            className="fixed bottom-[-60px] right-[-30px] text-[320px] sm:text-[400px] font-[family-name:var(--font-playfair)] text-[#8AA9BC] opacity-[0.025] pointer-events-none select-none leading-none z-0"
            aria-hidden="true"
          >
            Ψ
          </div>
          <div className="relative z-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
