import { useEffect, useState } from "react";
import "./App.css";
import MainLayout from "./components/MainLayout";
import SplashScreen from "./components/splash/SplashScreen";
import Dashboard from "./pages/Dashboard";
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      return () => clearTimeout(timer);
    }, 3000);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <div className="App">
      <MainLayout>
        <Dashboard />
      </MainLayout>
    </div>
  );
}

export default App;
