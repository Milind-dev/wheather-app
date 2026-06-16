// layout/MainLayout.jsx

import Header from "../components/Header";
import Footer from "../components/Footer";
function MainLayout({ children }) {
  return (
    <>
      <Header />
      <div style={{ display: "flex", minHeight: "80vh" }}>
        <main style={{ flex: 1, padding: "20px" }}>{children}</main>
      </div>

      <Footer />
    </>
  );
}

export default MainLayout;
