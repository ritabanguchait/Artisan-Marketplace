import dotenv from 'dotenv';
dotenv.config();

// Import server app
import app from '../server.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

const PORT = process.env.PORT || 5000;
const BASE_URL = `http://127.0.0.1:${PORT}/api`;

// ANSI Colors for readable console output
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const CYAN = '\x1b[36m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

let testsPassed = 0;
let testsFailed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ${GREEN}✓${RESET} ${message}`);
    testsPassed++;
  } else {
    console.error(`  ${RED}✗ FAIL:${RESET} ${message}`);
    testsFailed++;
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runTests() {
  console.log(`\n${CYAN}====================================================${RESET}`);
  console.log(`${CYAN}   Artisan Marketplace — Phase 15 E2E Test Suite    ${RESET}`);
  console.log(`${CYAN}====================================================${RESET}\n`);

  // Wait 1.5 seconds for DB connection to establish
  await new Promise((r) => setTimeout(r, 1500));

  let customerToken = '';
  let adminToken = '';
  let customerUser = null;
  let testOrderId = '';
  let targetProduct = null;
  let originalStock = 0;
  let createdProductId = '';
  const testEmail = `tester_${Date.now()}@example.com`;

  try {
    // -------------------------------------------------------------
    // SUITE 1: System Health & Base Routes
    // -------------------------------------------------------------
    console.log(`${YELLOW}▶ Suite 1: Base Diagnostics & Error Handling${RESET}`);
    {
      const resHealth = await fetch(`${BASE_URL}/health`);
      const dataHealth = await resHealth.json();
      assert(resHealth.status === 200, 'GET /api/health responds with status 200');
      assert(dataHealth.status === 'healthy', 'Health check returns status "healthy"');

      const res404 = await fetch(`${BASE_URL}/nonexistent-route-for-testing`);
      const data404 = await res404.json();
      assert(res404.status === 404, 'Unhandled routes return HTTP 404');
      assert(data404.success === false, '404 returns { success: false }');
    }

    // -------------------------------------------------------------
    // SUITE 2: Authentication & Security Controls
    // -------------------------------------------------------------
    console.log(`\n${YELLOW}▶ Suite 2: Authentication & Access Control${RESET}`);
    {
      // 1. Customer Login
      const resCust = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'ritam@example.com', password: 'password123' }),
      });
      const dataCust = await resCust.json();
      assert(resCust.status === 200, 'Customer login succeeds with 200 OK');
      assert(Boolean(dataCust.user?.token), 'Customer login returns valid JWT token');
      assert(dataCust.user.role === 'customer', 'User role is correctly set to "customer"');
      customerToken = dataCust.user.token;
      customerUser = dataCust.user;

      // 2. Admin Login
      const resAdmin = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@artisan.com', password: 'admin123' }),
      });
      const dataAdmin = await resAdmin.json();
      assert(resAdmin.status === 200, 'Admin login succeeds with 200 OK');
      assert(dataAdmin.user.role === 'admin', 'Admin user role is verified as "admin"');
      adminToken = dataAdmin.user.token;

      // 3. Reject Wrong Password
      const resBad = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'ritam@example.com', password: 'wrongpassword' }),
      });
      assert(resBad.status === 401, 'Invalid password correctly rejected with 401 Unauthorized');

      // 4. Register New User
      const resReg = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'EndToEnd Tester',
          email: testEmail,
          password: 'Password@123',
        }),
      });
      const dataReg = await resReg.json();
      assert(resReg.status === 201, 'New user registration succeeds with 201 Created');
      assert(Boolean(dataReg.user?.token), 'Registration returns JWT token');

      // 5. Reject Duplicate Registration
      const resDup = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'EndToEnd Tester',
          email: testEmail,
          password: 'Password@123',
        }),
      });
      assert(resDup.status === 400, 'Duplicate registration rejected with 400 Bad Request');
    }

    // -------------------------------------------------------------
    // SUITE 3: Catalog, Search & Product Endpoints
    // -------------------------------------------------------------
    console.log(`\n${YELLOW}▶ Suite 3: Catalog, Filtering & Mongoose Error Handling${RESET}`);
    {
      // 1. Categories List
      const resCat = await fetch(`${BASE_URL}/categories`);
      const dataCat = await resCat.json();
      assert(resCat.status === 200, 'GET /api/categories returns 200 OK');
      assert(Array.isArray(dataCat.categories) && dataCat.categories.length > 0, 'Categories array is populated');

      // 2. Products List
      const resProd = await fetch(`${BASE_URL}/products?limit=6`);
      const dataProd = await resProd.json();
      assert(resProd.status === 200, 'GET /api/products returns 200 OK');
      assert(dataProd.products.length > 0, 'Catalog returns seeded products');
      targetProduct = dataProd.products[0];
      originalStock = targetProduct.stock;

      // 3. Search Filter
      const resSearch = await fetch(`${BASE_URL}/products?search=ceramic`);
      const dataSearch = await resSearch.json();
      assert(resSearch.status === 200, 'Search query (?search=ceramic) succeeds');
      assert(dataSearch.products.length > 0, 'Search returns matching items');

      // 4. Single Product by Valid ID
      const resSingle = await fetch(`${BASE_URL}/products/${targetProduct._id}`);
      const dataSingle = await resSingle.json();
      assert(resSingle.status === 200, 'GET /api/products/:id retrieves single product');
      assert(dataSingle.product.name === targetProduct.name, 'Retrieved product name matches');

      // 5. CastError on Invalid MongoDB ID
      const resCast = await fetch(`${BASE_URL}/products/invalid-id-xyz-12345`);
      const dataCast = await resCast.json();
      assert(resCast.status === 404, 'Invalid ID format returns 404 (CastError handled)');
      assert(dataCast.success === false, 'Error message is structured in JSON');
    }

    // -------------------------------------------------------------
    // SUITE 4: Cart, Orders & Inventory Decrement Safety
    // -------------------------------------------------------------
    console.log(`\n${YELLOW}▶ Suite 4: Order Creation & Inventory Integrity${RESET}`);
    {
      // 1. Create Customer Order (2 units)
      const orderPayload = {
        orderItems: [
          {
            product: targetProduct._id,
            name: targetProduct.name,
            image: targetProduct.images[0],
            price: targetProduct.price,
            quantity: 2,
          },
        ],
        shippingAddress: {
          fullName: customerUser.name,
          email: customerUser.email,
          address: '42 Artisan Lane',
          city: 'Craftsville',
          postalCode: '90210',
        },
        paymentMethod: 'Demo Payment',
      };

      const resOrder = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${customerToken}`,
        },
        body: JSON.stringify(orderPayload),
      });
      const dataOrder = await resOrder.json();
      assert(resOrder.status === 201, 'POST /api/orders places order with 201 Created');
      assert(dataOrder.order.status === 'Pending', 'Initial order status is "Pending"');
      assert(/^ORD\d+$/.test(dataOrder.order.orderNumber), `Order number format is valid: ${dataOrder.order.orderNumber}`);
      testOrderId = dataOrder.order._id;

      // 2. Verify Stock Decremented by exactly 2
      const updatedProduct = await Product.findById(targetProduct._id);
      assert(
        updatedProduct.stock === originalStock - 2,
        `Inventory stock decreased atomically from ${originalStock} to ${originalStock - 2}`
      );

      // 3. Out of Stock Prevention
      const excessivePayload = {
        orderItems: [
          {
            product: targetProduct._id,
            name: targetProduct.name,
            image: targetProduct.images[0],
            price: targetProduct.price,
            quantity: updatedProduct.stock + 50, // Exceeds stock
          },
        ],
        shippingAddress: {
          fullName: 'Greedy Buyer',
          address: '100 Void Street',
          city: 'Nowhere',
          postalCode: '00000',
        },
      };
      const resExcess = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${customerToken}`,
        },
        body: JSON.stringify(excessivePayload),
      });
      assert(resExcess.status === 400, 'Orders exceeding stock are rejected with 400 Bad Request');

      // 4. Customer Access to Their Orders
      const resMyOrders = await fetch(`${BASE_URL}/orders/my-orders`, {
        headers: { Authorization: `Bearer ${customerToken}` },
      });
      const dataMyOrders = await resMyOrders.json();
      assert(resMyOrders.status === 200, 'GET /api/orders/my-orders returns customer orders');
      const foundInOrders = dataMyOrders.orders.some((o) => o._id === testOrderId);
      assert(foundInOrders, 'Newly placed order is present in customer order history');

      // 5. Customer Forbidden from Admin Dashboard
      const resForbidden = await fetch(`${BASE_URL}/dashboard/stats`, {
        headers: { Authorization: `Bearer ${customerToken}` },
      });
      assert(resForbidden.status === 403, 'Customer token blocked from admin dashboard with 403 Forbidden');
    }

    // -------------------------------------------------------------
    // SUITE 5: Admin Operations, Status Transitions & Stock Restoration
    // -------------------------------------------------------------
    console.log(`\n${YELLOW}▶ Suite 5: Admin Dashboard & Order Lifecycle (Restoration)${RESET}`);
    {
      // 1. Admin KPI Stats
      const resStats = await fetch(`${BASE_URL}/dashboard/stats`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const dataStats = await resStats.json();
      assert(resStats.status === 200, 'Admin successfully accesses GET /api/dashboard/stats');
      assert(typeof dataStats.stats.totalProducts === 'number', 'KPI returns totalProducts count');
      assert(typeof dataStats.stats.totalRevenue === 'number', 'KPI returns totalRevenue number');
      assert(Array.isArray(dataStats.salesOverview), 'KPI includes monthly salesOverview trend');

      // 2. Admin Create Product (CRUD)
      const categories = await fetch(`${BASE_URL}/categories`).then((r) => r.json());
      const catId = categories.categories[0]._id;

      const newProductPayload = {
        name: 'E2E Hand-Carved Wooden Spoon',
        description: 'Test artisan carved walnut spoon for verification.',
        price: 28.5,
        category: catId,
        stock: 15,
        featured: true,
      };

      const resCreate = await fetch(`${BASE_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(newProductPayload),
      });
      const dataCreate = await resCreate.json();
      assert(resCreate.status === 201, 'Admin creates product with 201 Created');
      createdProductId = dataCreate.product._id;

      // 3. Admin Update Order Status to "Cancelled" & Verify Stock Restoration
      const resCancel = await fetch(`${BASE_URL}/orders/${testOrderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: 'Cancelled' }),
      });
      const dataCancel = await resCancel.json();
      assert(resCancel.status === 200, 'Admin updates order status to "Cancelled"');
      assert(dataCancel.order.status === 'Cancelled', 'Order status is now "Cancelled"');

      // 4. Verify Stock Restored
      const restoredProduct = await Product.findById(targetProduct._id);
      assert(
        restoredProduct.stock === originalStock,
        `Cancelled order restored stock back to initial level: ${restoredProduct.stock} units`
      );

      // 5. Admin Delete Test Product
      const resDel = await fetch(`${BASE_URL}/products/${createdProductId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      assert(resDel.status === 200, 'Admin deletes product with 200 OK');
    }

    // -------------------------------------------------------------
    // CLEANUP
    // -------------------------------------------------------------
    console.log(`\n${CYAN}▶ Cleaning up temporary test records...${RESET}`);
    await User.deleteOne({ email: testEmail });
    await Order.findByIdAndDelete(testOrderId);
    console.log(`  ${GREEN}✓${RESET} Test records purged successfully.`);

    // -------------------------------------------------------------
    // SUMMARY
    // -------------------------------------------------------------
    console.log(`\n${CYAN}====================================================${RESET}`);
    console.log(`${GREEN}✔ All ${testsPassed} End-to-End Tests Passed Successfully!${RESET}`);
    if (testsFailed > 0) {
      console.log(`${RED}✖ Failed Tests: ${testsFailed}${RESET}`);
    }
    console.log(`${CYAN}====================================================${RESET}\n`);

    process.exit(0);
  } catch (error) {
    console.error(`\n${RED}Test execution failed with error:${RESET}`, error);
    process.exit(1);
  }
}

runTests();
