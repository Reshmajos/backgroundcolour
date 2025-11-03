import { useState } from "react";

import "./App.css";

function App() {
  const [colour, setColour] = useState("pink");
  const colorChange = (bgColour) =>{
    setColour(bgColour);
  };

  return (
    <div
      style={{ height: "100vh", backgroundColor: colour,}}
      className="d-flex flex-column align-items-center justify-content-center text-center">
      <h2 className="mb-4 text-light">Background Colour Changer</h2>
      <div className="container">
        <div className="row justify-content-center g-2">
          <div className="col-6 col-sm-4 col-md-3 col-lg-2">
            <button onClick={() => colorChange("pink")}className="btn btn-light w-100">PINK</button>
         </div>
        <div className="col-6 col-sm-4 col-md-3 col-lg-2">
         <button onClick={() => colorChange("red")} className="btn btn-danger w-100">RED</button>
          </div>
          <div className="col-6 col-sm-4 col-md-3 col-lg-2">
            <button onClick={() => colorChange("brown")}className="btn btn-warning w-100" > BROWN </button>
          </div>
          <div className="col-6 col-sm-4 col-md-3 col-lg-2">
            <button onClick={() => colorChange("blue")}className="btn btn-info w-100">BLUE</button>
          </div>
          <div className="col-6 col-sm-4 col-md-3 col-lg-2">
            <button onClick={() => colorChange("green")} className="btn btn-success w-100" >GREEN </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
