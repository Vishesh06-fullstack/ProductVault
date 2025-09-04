import React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import useProductStore from "../store/product";
import Snackbar from "@mui/material/Snackbar";
import { useState } from "react";
import MuiAlert from "@mui/material/Alert";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const ProductCard = ({ product }) => {

  const { deleteProduct, updateProduct } = useProductStore();
   const [open, setOpen] = useState(false);
  const [toastInfo, setToastInfo] = useState({
    message: "",
    severity: "success",
  });

   const [openModal, setOpenModal] = useState(false);
  const [editProduct, setEditProduct] = useState(product);

  const handleDeleteButton = async (pid) => {
    const { success, message } = await deleteProduct(pid);
      setToastInfo({
      message,
      severity: success ? "success" : "error",
    });
    setOpen(true);
  };
    // Snackbar state

 

   const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };


   const handleEditButton = () => {
    setEditProduct(product); // prefill modal inputs
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleInputChange = (e) => {
    setEditProduct({
      ...editProduct,
      [e.target.name]: e.target.value,
    });
  };


  const handleUpdateProduct = async (e) => {
  e.preventDefault();
   console.log("Update clicked:", editProduct); 
  const { success, message } = await updateProduct(editProduct._id, editProduct);
  setToastInfo({
    message,
    severity: success ? "success" : "error",
  });
  setOpen(true);
  if (success) {
    setOpenModal(false); // close modal only if update successful
  }
};
  
  return (
    <div className="container">
      <Card sx={{ maxWidth: 345 }} className=" mb-4 shadow-md"> 
        <CardMedia 
          sx={{ height: 140 }}
          image={product.image}
          title={product.name}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {product.name}
          </Typography>
          <Typography
            className="text-3xl text-bold text-black"
            sx={{ color: "text.secondary" }}
          >
            &#8377;{product.price}
          </Typography>
        </CardContent>

        <CardActions className="flex justify-around px-4 mb-2">
          <Button
            onClick={() => handleDeleteButton(product._id)}
            variant="outlined"
            className="w-10 h-10 flex justify-center items-center"
          >
            <MdDelete className="text-xl text-red-500" />
          </Button>
          <Button
            onClick={handleEditButton}
            variant="contained"
            className="w-10 h-10 flex justify-center items-center"
          >
            <CiEdit className="text-xl  text-black" />
          </Button>
        </CardActions>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity={toastInfo.severity}
          sx={{ width: "100%" }}
        >
          {toastInfo.message}
        </Alert>
      </Snackbar>


       <Modal open={openModal} onClose={handleCloseModal}>
        <Box
          sx={{
            maxWidth: 300,
            bgcolor: "background.paper",
            p: 4,
            mx: "auto",
            my: "20vh",
            borderRadius: 6,
            boxShadow: 24,
          }}
        >
          <Typography variant="h6" mb={2} textAlign="center">
            Update Product
          </Typography>

          <form onSubmit={handleUpdateProduct}>
            <TextField
              label="Product Name"
              name="name"
              value={editProduct.name}
              onChange={handleInputChange}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Price"
              name="price"
              value={editProduct.price}
              onChange={handleInputChange}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Image URL"
              name="image"
              value={editProduct.image}
              onChange={handleInputChange}
              fullWidth
              margin="normal"
            />

            <Box mt={3} display="flex" justifyContent="space-between">
              <Button
                onClick={handleCloseModal}
                variant="outlined"
                color="secondary"
              >
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary">
                Update
              </Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </div>
  );
};

export default ProductCard;
