import Footer from "./components/Footer";
import PasswordGenerator from "./components/PasswordGenerator";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <PasswordGenerator />
        </div>
      </main>
      <Footer />
    </div>
  );
}