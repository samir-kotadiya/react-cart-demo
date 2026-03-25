import { Outlet, useNavigation } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { getUserById } from "../api/userApi";

// root loader
export const rootLoader = () => {
  const token = localStorage.getItem("user") || "null";
  const user = token ? getUserById(Number(token)) : null;
  return { user };
};

export default function RootLayout() {

  const navigation = useNavigation();

  return (
    <div className="flex flex-col min-h-screen">

      {/* Header */}
      <Header />

      {/* Body */}
      <>
        {navigation.state === "loading" && (
          <div className="fixed top-0 left-0 w-full  text-white text-center py-1">
            Loading...
          </div>
        )}

        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </>


      {/* Footer */}
      <Footer />
    </div>
  );
}