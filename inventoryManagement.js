// Write your code here



// Export the necessary parts for testing
module.exports = {
  logFirstProduct: typeof logFirstProduct !== 'undefined' ? logFirstProduct : undefined,
  addProduct: typeof addProduct !== 'undefined' ? addProduct : undefined,
  updateProductName: typeof updateProductName !== 'undefined' ? updateProductName : undefined,
  removeLastProduct: typeof removeLastProduct !== 'undefined' ? removeLastProduct : undefined,
  products
};




products =["Laptop",
"Phone",
"Headphones",
"Monitor",]

function logFirstProduct() {
  console.log(products[0]);
}

function addProduct(product) {
  products.push(product);
}console.log(products("abu"));

function updateProductname(index,newname) {
  products[index] = newname;
}
console.log(products(1,"samsung"));

function removeLastProduct()
  {products.pop();
}