import React from "react";

import "./index.css";
import * as router from "react-router-dom";

function App() {
  // React.useEffect(() => {
  //   fetch("http://localhost:3002/i", { credentials: "include" })
  //     .then((res) => {
  //       if (!res.ok) throw new Error("mm");
  //       return res.json();
  //     })
  //     .then((data) => console.log(data))
  //     .catch((err) => console.log(err.message));
  // }, []);
  return (
    <>
      <section id="center" className="bg-gray-200 min-h-dvh">
        <router.BrowserRouter>
          {" "}
          <div>hhh</div>
          <router.Routes></router.Routes>
        </router.BrowserRouter>
      </section>{" "}
    </>
  );
}

export default App;
