import { Outlet } from "react-router-dom";
import Container from "./Container";
import Header from "./Header";
import MainContainer from "./MainContainer";

import Sidebar from "./Sidebar";

Outlet;
const Layout = () => {
  return (
    <>
      <Container>
        <Sidebar></Sidebar>
        <MainContainer>
          <Header></Header>
          <Outlet></Outlet>
        </MainContainer>
      </Container>
    </>
  );
};

export default Layout;
