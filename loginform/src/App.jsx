import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import LoginMERN from "./components/LoginMERN";
import FormMERN from "./components/FormMERN";
import FormDataMERN from "./components/FormDataMERN";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginMERN />} />
          <Route path="/Register" element={<FormMERN />} />
          <Route path="/GetReg" element={<FormDataMERN />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
