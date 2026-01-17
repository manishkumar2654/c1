import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./crudpages/Home";
import Layout from "./Layout";
import Display from "./crudpages/Display";
import Edit from "./crudpages/Edit";
import Search from "./crudpages/Search";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="display" element={<Display/>} />
          <Route path="/edit/:id" element={<Edit/>}/>
          <Route path="/search" element={<Search/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
