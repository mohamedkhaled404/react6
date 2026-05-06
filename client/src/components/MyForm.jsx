import { useDispatch, useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import {
  clearProductForm,
  saveProduct,
  setProductField,
} from "../features/products/productsSlice";

function MyForm() {
  const dispatch = useDispatch();
  const product = useSelector((state) => state.products.productForm);

  const handlesubmit = (e) => {
    e.preventDefault();
    dispatch(saveProduct(product));
  };

  const handlechange = (e) => {
    const { name, value, type, checked } = e.target;

    dispatch(
      setProductField({
        name,
        value: type === "checkbox" ? checked : value,
      }),
    );
  };

  const cancelEdit = () => {
    dispatch(clearProductForm());
  };

  return (
    <Form className="m-auto w-50" onSubmit={handlesubmit}>
      <Form.Group className="mb-3" controlId="formBasicName">
        <Form.Label>Product Name:</Form.Label>
        <Form.Control
          type="text"
          name="name"
          value={product.name}
          onChange={handlechange}
          placeholder="Enter product name"
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPrice">
        <Form.Label>Product Price:</Form.Label>
        <Form.Control
          type="number"
          name="price"
          value={product.price}
          onChange={handlechange}
          placeholder="Enter product price"
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicQuantity">
        <Form.Label>Product Quantity:</Form.Label>
        <Form.Control
          type="number"
          name="quantity"
          value={product.quantity}
          onChange={handlechange}
          placeholder="Enter product quantity"
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicCategory">
        <Form.Label>Product Category:</Form.Label>
        <Form.Control
          type="text"
          name="category"
          value={product.category}
          onChange={handlechange}
          placeholder="Enter product category"
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicCheckbox">
        <Form.Check
          type="checkbox"
          name="freeShipping"
          checked={product.freeShipping}
          onChange={handlechange}
          label="Free Shipping"
        />
      </Form.Group>

      <div className="d-flex gap-2">
        <Button
          variant={product.id ? "warning" : "primary"}
          type="submit"
          className="flex-grow-1"
        >
          {product.id ? "Update Product" : "+ Add Product"}
        </Button>
        {product.id && (
          <Button variant="secondary" onClick={cancelEdit}>
            Cancel
          </Button>
        )}
      </div>
    </Form>
  );
}

export default MyForm;
