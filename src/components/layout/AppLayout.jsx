// src/components/layout/AppLayout.jsx

import Navbar from "./Mnavbar";

const AppLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "70px" }}>
        {children}
      </main>
    </>
  );
};

export default AppLayout;