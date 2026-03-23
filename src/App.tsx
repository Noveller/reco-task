import './App.css'
import {BrowserRouter, Route, Routes} from "react-router";
import {RecoLayout} from "./layouts/reco-layout.tsx";
import {Discovery} from "./pages/discovery.tsx";
import {Inventory} from "./pages/inventory.tsx";

function App() {
  return (
      <BrowserRouter>
          <Routes>
              <Route element={<RecoLayout />}>
                  <Route index element={<Discovery />} />
                  <Route path="inventory" element={<Inventory />} />
                  <Route path="settings" element={<Inventory />} />
              </Route>
          </Routes>
      </BrowserRouter>
  )
}

export default App
