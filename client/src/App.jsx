import { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useDispatch } from "react-redux";
import "./App.css";
import MyProducts from "./components/MyProducts";
import MyForm from "./components/MyForm";
import { fetchProducts } from "./features/products/productsSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="bg-light min-vh-100 py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={10}>
            <div className="bg-white p-5 rounded shadow-lg border-top border-primary border-5">
              <header className="text-center mb-5">
                <h1 className="display-4 fw-bold text-primary">Product List</h1>
              </header>
              <MyForm />
              <hr className="my-5" />
              <MyProducts />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
