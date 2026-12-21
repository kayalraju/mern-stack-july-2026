
const request = require("supertest");
const app = require("../src/app");

describe("Product CRUD API", () => {
  let productId;

  const productData = {
    name: "MacBook Pro M4",
    description: "Apple laptop",
    price: 180000,
    stock: 10,
    category: "Electronics"
  };

  // CREATE
  test("Should create a product", async () => {
    const response = await request(app)
      .post("/api/v1/product")
      .send(productData);

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);

    expect(response.body.data.name).toBe(productData.name);

    productId = response.body.data._id;
  });

  // GET ALL
  test("Should get all products", async () => {
    await request(app)
      .post("/api/v1/products")
      .send(productData);

    const response = await request(app)
      .get("/api/v1/products");

    expect(response.statusCode).toBe(200);
    expect(response.body.data.length).toBe(1);
  });

  // GET SINGLE
  test("Should get a single product", async () => {
    const created = await request(app)
      .post("/api/v1/product")
      .send(productData);

    productId = created.body.data._id;

    const response = await request(app)
      .get(`/api/v1/product/${productId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.data.name).toBe(productData.name);
  });

  // UPDATE
  test("Should update a product", async () => {
    const created = await request(app)
      .post("/api/v1/product")
      .send(productData);

    productId = created.body.data._id;

    const response = await request(app)
      .patch(`/api/v1/product/${productId}`)
      .send({
        price: 175000
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.data.price).toBe(175000);
  });

  // DELETE
  test("Should delete a product", async () => {
    const created = await request(app)
      .post("/api/v1/product")
      .send(productData);

    productId = created.body.data._id;

    const response = await request(app)
      .delete(`/api/v1/product/${productId}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);

    const deletedProduct = await request(app)
      .get(`/api/v1/products/${productId}`);

    expect(deletedProduct.statusCode).toBe(404);
  });

  // VALIDATION
  test("Should reject product without required fields", async () => {
    const response = await request(app)
      .post("/api/v1/product")
      .send({
        name: "AB"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  // INVALID ID
  test("Should reject invalid product ID", async () => {
    const response = await request(app)
      .get("/api/v1/products/invalid-id");

    expect(response.statusCode).toBe(400);
  });
});
