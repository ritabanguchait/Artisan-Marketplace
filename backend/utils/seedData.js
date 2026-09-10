import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

dotenv.config();

const categoriesData = [
  {
    name: 'Handmade Decor',
    slug: 'handmade-decor',
    description: 'Unique handcrafted decor items, wall art, and cozy rustic accents.',
    image: 'https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Jewelry',
    slug: 'jewelry',
    description: 'Artisanal sterling silver, beads, and precious natural stone jewelry.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Clothing',
    slug: 'clothing',
    description: 'Organic handloom textiles, natural dyes, and ethical sustainable apparel.',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Hand-stitched full-grain leather goods, scarves, and embroidered bags.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Stoneware ceramics, turned hardwood bowls, and ambient lighting.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Art & Crafts',
    slug: 'art-crafts',
    description: 'Woodblock prints, hand-woven tapestries, and artisan craft kits.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Gifts',
    slug: 'gifts',
    description: 'Thoughtful artisan gift bundles, soy candles, and handmade keepsakes.',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
  },
];

const usersData = [
  {
    name: 'Admin Artisan',
    email: 'admin@artisan.com',
    phone: '+1 555-0199',
    password: 'admin123',
    role: 'admin',
    addresses: [
      {
        fullName: 'Admin Artisan',
        phone: '+1 555-0199',
        address: '100 Studio Way',
        city: 'Portland',
        state: 'OR',
        postalCode: '97201',
        isDefault: true,
      },
    ],
  },
  {
    name: 'Ritam',
    email: 'ritam@example.com',
    phone: '+1 555-0142',
    password: 'password123',
    role: 'customer',
    addresses: [
      {
        fullName: 'Ritam Customer',
        phone: '+1 555-0142',
        address: '42 Pine Crest Avenue',
        city: 'Seattle',
        state: 'WA',
        postalCode: '98101',
        isDefault: true,
      },
    ],
  },
];

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🍃 Connected to MongoDB for seeding');

    // Clean existing records
    await Order.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();
    console.log('🧹 Cleared existing database records');

    // Create users (triggers bcrypt pre-save hook)
    const createdUsers = [];
    for (const user of usersData) {
      const u = new User(user);
      await u.save();
      createdUsers.push(u);
    }
    console.log(`👤 Created ${createdUsers.length} users (Admin & Customer)`);

    const adminUser = createdUsers.find((u) => u.role === 'admin');
    const customerUser = createdUsers.find((u) => u.role === 'customer');

    // Create categories
    const createdCategories = await Category.insertMany(categoriesData);
    console.log(`🏷️ Created ${createdCategories.length} categories`);

    // Helper map to quickly find category id by name
    const categoryMap = {};
    createdCategories.forEach((c) => {
      categoryMap[c.name] = c._id;
    });

    // Create Products matching reference design
    const productsData = [
      {
        name: 'Handcrafted Ceramic Vase',
        description:
          'Beautiful handcrafted ceramic vase made by skilled artisans. Perfect for your home decor or as a thoughtful gift. Each piece is unique and carries the charm of traditional craftsmanship.',
        price: 45.0,
        category: categoryMap['Home & Living'],
        stock: 12,
        rating: 4.8,
        numReviews: 124,
        images: [
          'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: 'Ceramic / Stoneware',
          dimensions: '20cm (H) x 15cm (W)',
          care: 'Wipe with a soft cloth',
        },
        featured: true,
        isBestSeller: true,
      },
      {
        name: 'Boho Macrame Wall Hanging',
        description:
          'Intricately knotted macrame wall art crafted from 100% natural, unbleached cotton cord mounted on a natural pine dowel. Adds texture, warmth, and bohemian elegance to any bedroom or living space.',
        price: 38.0,
        category: categoryMap['Handmade Decor'],
        stock: 15,
        rating: 4.7,
        numReviews: 89,
        images: [
          'https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: '100% Organic Cotton Cord, Pine Dowel',
          dimensions: '40cm (W) x 70cm (L)',
          care: 'Spot clean only, gently comb fringe',
        },
        featured: true,
        isBestSeller: false,
      },
      {
        name: 'Silver Pendant Necklace',
        description:
          'Handmade sterling silver pendant featuring delicate hammered textures and an artisan bezel setting. Shipped with a delicate 18-inch silver cable chain and secure lobster clasp.',
        price: 32.0,
        category: categoryMap['Jewelry'],
        stock: 25,
        rating: 4.9,
        numReviews: 156,
        images: [
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: '925 Sterling Silver',
          dimensions: '45cm chain, 2cm pendant',
          care: 'Store in airtight pouch, polish with soft cloth',
        },
        featured: true,
        isBestSeller: true,
      },
      {
        name: 'Cotton Handloom Shirt',
        description:
          'Breathable and comfortable casual shirt made from 100% organic cotton hand-spun and woven on wooden shuttle looms. Features natural coconut shell buttons and tailored cuffs.',
        price: 35.0,
        category: categoryMap['Clothing'],
        stock: 18,
        rating: 4.7,
        numReviews: 64,
        images: [
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: '100% Handloom Cotton',
          dimensions: 'Regular relaxed fit',
          care: 'Machine wash cold, gentle cycle, line dry',
        },
        featured: true,
        isBestSeller: false,
      },
      {
        name: 'Leather Wallet',
        description:
          'Classic bifold wallet meticulously hand-stitched with waxed linen thread. Cut from premium vegetable-tanned cowhide that develops a rich, personalized patina over years of use.',
        price: 42.0,
        category: categoryMap['Accessories'],
        stock: 15,
        rating: 4.5,
        numReviews: 48,
        images: [
          'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: 'Full Grain Vegetable Tanned Leather',
          dimensions: '11cm x 9cm x 1.5cm',
          care: 'Apply natural leather balm every 6 months',
        },
        featured: false,
        isBestSeller: false,
      },
      {
        name: 'Wooden Wall Art',
        description:
          'Stunning geometric mosaic wood panel handcrafted from salvaged teak, walnut, and oak wood scraps. Each piece is cut, sanded, and arranged by hand to create depth and contrast.',
        price: 52.0,
        category: categoryMap['Handmade Decor'],
        stock: 10,
        rating: 4.9,
        numReviews: 73,
        images: [
          'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: 'Reclaimed Teak and Walnut Wood',
          dimensions: '45cm x 45cm x 3cm',
          care: 'Dust with soft dry cloth',
        },
        featured: true,
        isBestSeller: true,
      },
      {
        name: 'Wooden Bowl',
        description:
          'Turned from a single solid block of responsibly sourced acacia wood. Finished with food-safe mineral oil and beeswax, making it ideal for salad, fresh fruits, or snacks.',
        price: 25.0,
        category: categoryMap['Home & Living'],
        stock: 20,
        rating: 4.6,
        numReviews: 32,
        images: [
          'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: 'Solid Acacia Wood',
          dimensions: '18cm diameter x 7cm height',
          care: 'Hand wash with mild soap, never soak or dishwasher',
        },
        featured: false,
        isBestSeller: false,
      },
      {
        name: 'Decorative Lamp',
        description:
          'Warm ambient table lamp featuring a lathe-turned beech wood base and a pleated natural linen shade. Casts a relaxing, soothing golden glow across any bedside table or desk.',
        price: 65.0,
        category: categoryMap['Home & Living'],
        stock: 8,
        rating: 4.9,
        numReviews: 51,
        images: [
          'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: 'Beech Wood Base, Linen Shade, Brass Hardware',
          dimensions: '38cm (H) x 20cm (W)',
          care: 'Dust shade gently with vacuum brush attachment',
        },
        featured: false,
        isBestSeller: false,
      },
      {
        name: 'Plant Pot',
        description:
          'Hand-thrown ceramic planter pot finished in a two-tone speckled matte glaze. Includes a bottom drainage hole and matching saucer to maintain healthy root aeration.',
        price: 22.0,
        category: categoryMap['Home & Living'],
        stock: 30,
        rating: 4.5,
        numReviews: 40,
        images: [
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
        ],
        specifications: {
          material: 'Glazed Ceramic Terracotta',
          dimensions: '14cm diameter x 13cm height',
          care: 'Rinse with warm water',
        },
        featured: false,
        isBestSeller: false,
      },
    ];

    const createdProducts = await Product.insertMany(productsData);
    console.log(`📦 Created ${createdProducts.length} artisan products`);

    // Helper map for products
    const productMap = {};
    createdProducts.forEach((p) => {
      productMap[p.name] = p;
    });

    // Sample Orders for Ritam matching Screen 8
    const ordersData = [
      {
        orderNumber: 'ORD001',
        user: customerUser._id,
        orderItems: [
          {
            product: productMap['Handcrafted Ceramic Vase']._id,
            name: 'Handcrafted Ceramic Vase',
            image: productMap['Handcrafted Ceramic Vase'].images[0],
            price: 45.0,
            quantity: 1,
          },
          {
            product: productMap['Silver Pendant Necklace']._id,
            name: 'Silver Pendant Necklace',
            image: productMap['Silver Pendant Necklace'].images[0],
            price: 32.0,
            quantity: 1,
          },
          {
            product: productMap['Cotton Handloom Shirt']._id,
            name: 'Cotton Handloom Shirt',
            image: productMap['Cotton Handloom Shirt'].images[0],
            price: 35.0,
            quantity: 1,
          },
        ],
        shippingAddress: {
          fullName: 'Ritam Customer',
          email: 'ritam@example.com',
          phone: '+1 555-0142',
          address: '42 Pine Crest Avenue',
          city: 'Seattle',
          state: 'WA',
          postalCode: '98101',
        },
        paymentMethod: 'Demo Payment',
        itemsPrice: 112.0,
        shippingPrice: 18.0,
        totalPrice: 130.0,
        isPaid: true,
        paidAt: new Date('2025-04-25T10:30:00Z'),
        status: 'Delivered',
        deliveredAt: new Date('2025-04-28T15:00:00Z'),
        createdAt: new Date('2025-04-25T10:30:00Z'),
      },
      {
        orderNumber: 'ORD002',
        user: customerUser._id,
        orderItems: [
          {
            product: productMap['Boho Macrame Wall Hanging']._id,
            name: 'Boho Macrame Wall Hanging',
            image: productMap['Boho Macrame Wall Hanging'].images[0],
            price: 38.0,
            quantity: 1,
          },
          {
            product: productMap['Silver Pendant Necklace']._id,
            name: 'Silver Pendant Necklace',
            image: productMap['Silver Pendant Necklace'].images[0],
            price: 32.0,
            quantity: 1,
          },
        ],
        shippingAddress: {
          fullName: 'Ritam Customer',
          email: 'ritam@example.com',
          phone: '+1 555-0142',
          address: '42 Pine Crest Avenue',
          city: 'Seattle',
          state: 'WA',
          postalCode: '98101',
        },
        paymentMethod: 'Demo Payment',
        itemsPrice: 70.0,
        shippingPrice: 6.0,
        totalPrice: 76.0,
        isPaid: true,
        paidAt: new Date('2025-04-18T14:15:00Z'),
        status: 'Processing',
        createdAt: new Date('2025-04-18T14:15:00Z'),
      },
      {
        orderNumber: 'ORD004',
        user: customerUser._id,
        orderItems: [
          {
            product: productMap['Leather Wallet']._id,
            name: 'Leather Wallet',
            image: productMap['Leather Wallet'].images[0],
            price: 42.0,
            quantity: 1,
          },
        ],
        shippingAddress: {
          fullName: 'Ritam Customer',
          email: 'ritam@example.com',
          phone: '+1 555-0142',
          address: '42 Pine Crest Avenue',
          city: 'Seattle',
          state: 'WA',
          postalCode: '98101',
        },
        paymentMethod: 'Demo Payment',
        itemsPrice: 42.0,
        shippingPrice: 7.0,
        totalPrice: 49.0,
        isPaid: false,
        status: 'Cancelled',
        createdAt: new Date('2025-04-05T09:00:00Z'),
      },
      {
        orderNumber: 'ORD005',
        user: customerUser._id,
        orderItems: [
          {
            product: productMap['Wooden Bowl']._id,
            name: 'Wooden Bowl',
            image: productMap['Wooden Bowl'].images[0],
            price: 25.0,
            quantity: 1,
          },
          {
            product: productMap['Plant Pot']._id,
            name: 'Plant Pot',
            image: productMap['Plant Pot'].images[0],
            price: 22.0,
            quantity: 1,
          },
        ],
        shippingAddress: {
          fullName: 'Ritam Customer',
          email: 'ritam@example.com',
          phone: '+1 555-0142',
          address: '42 Pine Crest Avenue',
          city: 'Seattle',
          state: 'WA',
          postalCode: '98101',
        },
        paymentMethod: 'Demo Payment',
        itemsPrice: 47.0,
        shippingPrice: 4.0,
        totalPrice: 51.0,
        isPaid: true,
        paidAt: new Date('2025-03-28T16:45:00Z'),
        status: 'Pending',
        createdAt: new Date('2025-03-28T16:45:00Z'),
      },
    ];

    await Order.insertMany(ordersData);
    console.log(`📑 Created ${ordersData.length} sample orders matching Screen 8`);

    console.log('=========================================');
    console.log('🎉 SEEDING COMPLETED SUCCESSFULLY!');
    console.log('Admin Account:    admin@artisan.com / admin123');
    console.log('Customer Account: ritam@example.com / password123');
    console.log('=========================================');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding Failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
