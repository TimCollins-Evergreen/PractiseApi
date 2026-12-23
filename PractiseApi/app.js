const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('TimCollins has started backend development already.')
});

const myProducts = [];

app.post('/api/myproducts', (req, res) => {
  const {name, price, description, size, color, quantity, brand, category, inStock, rating} = req.body
  
  if (!name || !price){
    return res.status(400).json({error: 'Name and price are required'});
  } else {
    const newMyProduct = {
      id: myProducts.length + 1, name, price, description, size, color, quantity, brand, category, inStock, rating
    };
    myProducts.push(newMyProduct);
    res.status(201).json(newMyProduct)
  }
})

app.get('/api/myproducts', (req, res)=>{
  return res.json(myProducts);
})

app.delete('/api/myproducts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = myProducts.findIndex(p => p.id === id);

  if (index === -1){
    return res.status(404).json({error: 'Product not found'});
  }
  const deletedProduct = myProducts.splice(index, 1)[0];
  res.json({message : 'Product deleted', myProducts: deletedProduct})
});

app.put('/api/myproducts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = myProducts.find(p => p.id === id);

  if (!product){
    return res.status(404).json({error: 'Product not found'});
  }
  const {name, price, description, size, color, quantity, brand, category, inStock, rating} = req.body

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description= description;
  if (size !== undefined) product.size = size;
  if (color !== undefined) product.color = color;
  if (quantity !== undefined) product.quantity= quantity;
  if (brand !== undefined) product.brand = brand;
  if (category !== undefined) product.category= category;
  if (inStock !== undefined) product.inStock = inStock;
  if (rating !== undefined) product.rating = rating;

  res.json(product);
})

const PORT = 8888;

app.listen(PORT, ()=>{
  console.log(`Server is running on the port ${PORT}`)
});