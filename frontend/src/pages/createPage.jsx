import Button from "@mui/material/Button";
import React, { useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import useProductStore from "../store/product";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const createPage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const { createProduct } = useProductStore();

    // Snackbar state
  const [open, setOpen] = useState(false);
  const [toastInfo, setToastInfo] = useState({ message: "", severity: "success" });

  
  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const {success ,  message } = await createProduct(newProduct)
     setToastInfo({
      message,
      severity: success ? "success" : "error",
    });
    setOpen(true);

     if (success) {
      // reset form
      setNewProduct({ name: "", price: "", image: "" });
    }
    console.log("success" , success);
    console.log("message" , message);
  }
  return (
    <div className="container ">
      <h1 className="text-4xl text-white font-bold text-center mb-8 mt-8 ">
        Create New Product
      </h1>

     <div className="p-6">
       <form className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md ">
        <input
          className="border border-gray-300 p-2 w-full mb-4"
          type="text"
          placeholder="product name"
          name="name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
        />
        <input
          className="border border-gray-300 p-2 w-full mb-4"
          type="text"
          placeholder="price"
          name="price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />
        <input
          className="border border-gray-300 p-2 w-full mb-4"
          type="text"
          placeholder="image URL"
          name="image"
          value={newProduct.image}
          onChange={(e) =>
            setNewProduct({ ...newProduct, image: e.target.value })
          }
        />
        <div className="text-center w-full">
            <Button onClick={handleAddProduct} className="mt-4 w-full" variant="contained" color="primary" type="submit">
              Add Product
            </Button>
        </div>
      </form>
     </div>

       {/* Snackbar Notification */}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleClose} severity={toastInfo.severity} sx={{ width: "100%" }}>
          {toastInfo.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default createPage;
