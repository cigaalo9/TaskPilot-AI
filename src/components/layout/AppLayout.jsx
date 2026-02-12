import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-dark-50">
      <Sidebar />
      <Navbar />
      
      <main className="ml-64 pt-16">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
