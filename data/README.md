# KhetiSwag Database Seeding

This directory contains scripts for seeding and managing the database with dummy data.

## Scripts Available

### 1. Seed Database
Populates the database with dummy data including users, products, and orders.

```bash
npm run seed
```

**What it creates:**
- **5 Users** (1 admin + 4 regular users)
- **20+ Products** across multiple categories:
  - Laptops (Dell, HP)
  - Mobiles (Samsung, Redmi, Apple iPhone)
  - Smart Watches (Noise)
  - Fashion (Shirts, Jeans, Kurtas)
  - Appliances (AC, Refrigerator, Washing Machine)
  - Home & Furniture (Sofa Sets, Beds)
  - Electronics (TVs, Headphones, Cameras)
  - Kitchen Appliances (Mixer Grinder)
  - Footwear (Nike Shoes)
- **3 Sample Orders** with different statuses
- **Product Reviews** on selected products

### 2. Clear Database
Removes all data from the database.

```bash
npm run clear
```

### 3. Reset Database
Clears the database and then seeds it with fresh data.

```bash
npm run reset
```

## Default Credentials

After seeding, you can login with these credentials:

### Admin Account
- **Email:** admin@khetiswag.com
- **Password:** admin12345

### Regular User Accounts
1. **Email:** rajesh.kumar@example.com | **Password:** password123
2. **Email:** priya.sharma@example.com | **Password:** password123
3. **Email:** amit.patel@example.com | **Password:** password123
4. **Email:** sneha.singh@example.com | **Password:** password123

## Product Categories

The seed data includes products from the following categories:
- Electronics
- Mobiles
- Laptops
- Fashion
- Appliances
- Home

## Sample Orders

Three sample orders are created with different statuses:
1. **Processing** - Recently placed order
2. **Shipped** - Order in transit
3. **Delivered** - Completed order

## Image URLs

All product images use placeholder URLs from Flipkart CDN. You can replace these with your own Cloudinary URLs after uploading actual images.

## Customization

To modify the seed data:
1. Edit `seedData.js`
2. Update the `users`, `products`, or order generation logic
3. Run `npm run reset` to apply changes

## Important Notes

- Ensure `MONGO_URI` is properly configured in `config/config.env` before running seed scripts
- Seed script will clear existing data before inserting new data
- All passwords are hashed using bcrypt
- Product images should be replaced with actual images for production use
