import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Container, Row, Col } from "react-bootstrap";

import Layout from "./routes/Layout";
import Home from "./components/ui/Home";
import Tripsdata from "./components/pages/Trips";
 import Tripdetail from "./components/pages/TripDetail";
 import TripsData from "./data/TripsData";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path:"trips",
          element: <TripsData  />

        },
        {
          path:"trips/:id",
          element: <TripDetail />
        }
        
      ],
    },
  ]);

  return (
    <>
      <Container fluid>
        <Row>
          <Col>
            <RouterProvider router={router}></RouterProvider>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default App;