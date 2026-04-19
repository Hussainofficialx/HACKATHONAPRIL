import React from "react";
import MYRoutees from "./utils/routees";
import {BrowserRouter}from  "react-router-dom"
const App = () => {
  return (
    <BrowserRouter>
      <MYRoutees />
    </BrowserRouter>
  )
}
export default App;