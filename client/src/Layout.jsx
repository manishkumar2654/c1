import { Outlet } from "react-router-dom";
import Footer from "./Navfolder/Footer";
import Header from "./Navfolder/Header";


const Layout = () => {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    
    </>
  );
};

export default Layout;