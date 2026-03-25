import { Outlet } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <AuthProvider>
      <Header />
      <Outlet />
      <Footer />
    </AuthProvider>
  );
}

export default App;