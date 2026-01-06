import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import FormControl from "@mui/material/FormControl";
import InputAdornment from "@mui/material/InputAdornment";
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import { useState } from "react";


function NewProduct() {
  const [newProduct,setNewProduct]=useState({
      "product_id": 13,
      "name": "",
      "description": "",
      "price": 0,
      "unit": "Piece",
      "image": "https://avstore.in/cdn/shop/files/1.AVStore-Sonos-Ace-Front-Angled-View-Hero-Black.jpg?v=1725620870&width=2048",
      "discount": 0,
      "availability": true,
      "brand": "SoundMasters",
      "category": "Electronics",
      "rating": 4.8,
      "reviews": [
        {
          "user_id": 5,
          "rating": 5,
          "comment": "Top-notch sound quality and comfort."
        },
        {
          "user_id": 6,
          "rating": 4,
          "comment": "Impressive noise-cancellation, but a bit pricey."
        }
      ]
    })
  return (
    <Paper className="paper" elevation={20}>
      <Typography variant="h5">Create new product</Typography>
      <div className="input-box">
        <TextField id="outlined-controlled" label="Title" name="name" value={newProduct.name}/>
        <FormControl>
          <InputLabel htmlFor="outlined-adornment-amount">Amount</InputLabel>
          <OutlinedInput
            id="outlined-adornment-amount"
            startAdornment={<InputAdornment position="start">$</InputAdornment>}
            label="Amount"
            name="price"
            value={newProduct.price}
          />
        </FormControl>
      </div>
      <center className="description-box">
        <TextField id="outlined-controlled" label="Description"  name="description" value={newProduct.description} />
      </center>
      <section className="stock-discount">
        <TextField id="outlined-controlled" label="Stock"  />
        <TextField
          id="outlined-controlled"
          label="Discount %"
          value={newProduct.discount}
          name="discount"
        />
      </section>
      <section className="add-delete">
      <Button variant="outlined" startIcon={<DeleteIcon />}>
  Clear
</Button>
<Button variant="contained" endIcon={<SendIcon />}>
  Add
</Button>
</section>
    </Paper>
  );
}
export default NewProduct;
