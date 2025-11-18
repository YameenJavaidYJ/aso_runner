import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data (optional - comment out if you want to keep existing data)
  // await prisma.adminPermission.deleteMany();
  // await prisma.rolePermission.deleteMany();
  // await prisma.riderZone.deleteMany();
  // await prisma.document.deleteMany();
  // await prisma.vendorCategory.deleteMany();
  // await prisma.product.deleteMany();
  // await prisma.address.deleteMany();
  // await prisma.category.deleteMany();
  // await prisma.admin.deleteMany();
  // await prisma.rider.deleteMany();
  // await prisma.vendor.deleteMany();
  // await prisma.customer.deleteMany();
  // await prisma.permission.deleteMany();
  // await prisma.role.deleteMany();
  // await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Users
  console.log('👤 Creating users...');
  const users = await Promise.all([
    // Customers
    prisma.user.create({
      data: {
        email: 'customer1@example.com',
        phone: '+237612345678',
        password: hashedPassword,
        role: 'CUSTOMER',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'customer2@example.com',
        phone: '+237612345679',
        password: hashedPassword,
        role: 'CUSTOMER',
        status: 'ACTIVE',
        language: 'EN',
      },
    }),
    prisma.user.create({
      data: {
        email: 'customer3@example.com',
        phone: '+237612345680',
        password: hashedPassword,
        role: 'CUSTOMER',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'customer4@example.com',
        phone: '+237612345681',
        password: hashedPassword,
        role: 'CUSTOMER',
        status: 'ACTIVE',
        language: 'EN',
      },
    }),
    prisma.user.create({
      data: {
        email: 'customer5@example.com',
        phone: '+237612345682',
        password: hashedPassword,
        role: 'CUSTOMER',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    // Vendors
    prisma.user.create({
      data: {
        email: 'vendor1@example.com',
        phone: '+237612345683',
        password: hashedPassword,
        role: 'VENDOR',
        status: 'PENDING_VERIFICATION',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'vendor2@example.com',
        phone: '+237612345684',
        password: hashedPassword,
        role: 'VENDOR',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'vendor3@example.com',
        phone: '+237612345685',
        password: hashedPassword,
        role: 'VENDOR',
        status: 'ACTIVE',
        language: 'EN',
      },
    }),
    prisma.user.create({
      data: {
        email: 'vendor4@example.com',
        phone: '+237612345686',
        password: hashedPassword,
        role: 'VENDOR',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'vendor5@example.com',
        phone: '+237612345687',
        password: hashedPassword,
        role: 'VENDOR',
        status: 'PENDING_VERIFICATION',
        language: 'FR',
      },
    }),
    // Riders
    prisma.user.create({
      data: {
        email: 'rider1@example.com',
        phone: '+237612345688',
        password: hashedPassword,
        role: 'RIDER',
        status: 'PENDING_VERIFICATION',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'rider2@example.com',
        phone: '+237612345689',
        password: hashedPassword,
        role: 'RIDER',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'rider3@example.com',
        phone: '+237612345690',
        password: hashedPassword,
        role: 'RIDER',
        status: 'ACTIVE',
        language: 'EN',
      },
    }),
    prisma.user.create({
      data: {
        email: 'rider4@example.com',
        phone: '+237612345691',
        password: hashedPassword,
        role: 'RIDER',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'rider5@example.com',
        phone: '+237612345692',
        password: hashedPassword,
        role: 'RIDER',
        status: 'PENDING_VERIFICATION',
        language: 'FR',
      },
    }),
    // Admins
    prisma.user.create({
      data: {
        email: 'admin@example.com',
        phone: '+237612345693',
        password: hashedPassword,
        role: 'ADMIN',
        status: 'ACTIVE',
        language: 'EN',
      },
    }),
    prisma.user.create({
      data: {
        email: 'admin.support@example.com',
        phone: '+237612345694',
        password: hashedPassword,
        role: 'ADMIN',
        status: 'ACTIVE',
        language: 'FR',
      },
    }),
    prisma.user.create({
      data: {
        email: 'admin.finance@example.com',
        phone: '+237612345695',
        password: hashedPassword,
        role: 'ADMIN',
        status: 'ACTIVE',
        language: 'EN',
      },
    }),
  ]);

  // Create Customers
  console.log('🛒 Creating customers...');
  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        userId: users[0].id,
        firstName: 'Jean',
        lastName: 'Dupont',
        dateOfBirth: new Date('1990-05-15'),
      },
    }),
    prisma.customer.create({
      data: {
        userId: users[1].id,
        firstName: 'Marie',
        lastName: 'Martin',
        dateOfBirth: new Date('1985-08-20'),
      },
    }),
    prisma.customer.create({
      data: {
        userId: users[2].id,
        firstName: 'Pierre',
        lastName: 'Bernard',
        dateOfBirth: new Date('1992-11-10'),
      },
    }),
    prisma.customer.create({
      data: {
        userId: users[3].id,
        firstName: 'Sophie',
        lastName: 'Dubois',
        dateOfBirth: new Date('1988-03-25'),
      },
    }),
    prisma.customer.create({
      data: {
        userId: users[4].id,
        firstName: 'Paul',
        lastName: 'Lefebvre',
        dateOfBirth: new Date('1995-07-30'),
      },
    }),
  ]);

  // Create Vendors
  console.log('🏪 Creating vendors...');
  const vendors = await Promise.all([
    prisma.vendor.create({
      data: {
        userId: users[5].id,
        businessName: 'Marché Central Yaoundé',
        ownerName: 'Amadou Diallo',
        description: 'Fresh fruits and vegetables from local farms',
        verificationStatus: 'PENDING',
        accountStatus: 'OFFLINE',
      },
    }),
    prisma.vendor.create({
      data: {
        userId: users[6].id,
        businessName: 'Boucherie Moderne',
        ownerName: 'Fatou Ndiaye',
        description: 'Quality meat and poultry',
        verificationStatus: 'APPROVED',
        accountStatus: 'ACTIVE',
      },
    }),
    prisma.vendor.create({
      data: {
        userId: users[7].id,
        businessName: 'Épicerie du Quartier',
        ownerName: 'Ibrahim Sarr',
        description: 'Daily groceries and household items',
        verificationStatus: 'APPROVED',
        accountStatus: 'ACTIVE',
      },
    }),
    prisma.vendor.create({
      data: {
        userId: users[8].id,
        businessName: 'Poissonnerie Fresh',
        ownerName: 'Mariama Ba',
        description: 'Fresh fish and seafood',
        verificationStatus: 'APPROVED',
        accountStatus: 'ACTIVE',
      },
    }),
    prisma.vendor.create({
      data: {
        userId: users[9].id,
        businessName: 'Boulangerie Artisanale',
        ownerName: 'Ousmane Traoré',
        description: 'Fresh bread and pastries',
        verificationStatus: 'PENDING',
        accountStatus: 'OFFLINE',
      },
    }),
  ]);

  // Create Riders
  console.log('🏍️ Creating riders...');
  const riders = await Promise.all([
    prisma.rider.create({
      data: {
        userId: users[10].id,
        firstName: 'Mohamed',
        lastName: 'Camara',
        dateOfBirth: new Date('1990-01-15'),
        emergencyContact: '+237612345700',
        verificationStatus: 'PENDING',
        accountStatus: 'OFFLINE',
        vehicleType: 'Motorcycle',
        vehiclePlate: 'CE-1234-AB',
        vehicleColor: 'Red',
      },
    }),
    prisma.rider.create({
      data: {
        userId: users[11].id,
        firstName: 'Aissatou',
        lastName: 'Diallo',
        dateOfBirth: new Date('1988-06-20'),
        emergencyContact: '+237612345701',
        verificationStatus: 'APPROVED',
        accountStatus: 'ACTIVE',
        vehicleType: 'Motorcycle',
        vehiclePlate: 'CE-5678-CD',
        vehicleColor: 'Blue',
      },
    }),
    prisma.rider.create({
      data: {
        userId: users[12].id,
        firstName: 'Ibrahima',
        lastName: 'Sow',
        dateOfBirth: new Date('1992-03-10'),
        emergencyContact: '+237612345702',
        verificationStatus: 'APPROVED',
        accountStatus: 'ACTIVE',
        vehicleType: 'Bicycle',
        vehiclePlate: 'CE-9012-EF',
        vehicleColor: 'Green',
      },
    }),
    prisma.rider.create({
      data: {
        userId: users[13].id,
        firstName: 'Fatou',
        lastName: 'Ndiaye',
        dateOfBirth: new Date('1989-09-25'),
        emergencyContact: '+237612345703',
        verificationStatus: 'APPROVED',
        accountStatus: 'ACTIVE',
        vehicleType: 'Motorcycle',
        vehiclePlate: 'CE-3456-GH',
        vehicleColor: 'Black',
      },
    }),
    prisma.rider.create({
      data: {
        userId: users[14].id,
        firstName: 'Moussa',
        lastName: 'Traoré',
        dateOfBirth: new Date('1991-12-05'),
        emergencyContact: '+237612345704',
        verificationStatus: 'PENDING',
        accountStatus: 'OFFLINE',
        vehicleType: 'Motorcycle',
        vehiclePlate: 'CE-7890-IJ',
        vehicleColor: 'Yellow',
      },
    }),
  ]);

  // Create Admins
  console.log('👨‍💼 Creating admins...');
  const admins = await Promise.all([
    prisma.admin.create({
      data: {
        userId: users[15].id,
        firstName: 'Super',
        lastName: 'Admin',
        adminRole: 'FULL',
      },
    }),
    prisma.admin.create({
      data: {
        userId: users[16].id,
        firstName: 'Support',
        lastName: 'Admin',
        adminRole: 'SUPPORT',
      },
    }),
    prisma.admin.create({
      data: {
        userId: users[17].id,
        firstName: 'Finance',
        lastName: 'Admin',
        adminRole: 'FINANCE',
      },
    }),
  ]);

  // Create Categories
  console.log('📦 Creating categories...');
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        nameFr: 'Fruits',
        nameEn: 'Fruits',
        descriptionFr: 'Fruits frais de saison',
        descriptionEn: 'Fresh seasonal fruits',
        displayOrder: 1,
        isActive: true,
      },
    }),
    prisma.category.create({
      data: {
        nameFr: 'Légumes',
        nameEn: 'Vegetables',
        descriptionFr: 'Légumes frais et locaux',
        descriptionEn: 'Fresh local vegetables',
        displayOrder: 2,
        isActive: true,
      },
    }),
    prisma.category.create({
      data: {
        nameFr: 'Viande',
        nameEn: 'Meat',
        descriptionFr: 'Viande et volaille',
        descriptionEn: 'Meat and poultry',
        displayOrder: 3,
        isActive: true,
      },
    }),
    prisma.category.create({
      data: {
        nameFr: 'Poisson',
        nameEn: 'Fish',
        descriptionFr: 'Poisson et fruits de mer',
        descriptionEn: 'Fish and seafood',
        displayOrder: 4,
        isActive: true,
      },
    }),
    prisma.category.create({
      data: {
        nameFr: 'Épicerie',
        nameEn: 'Groceries',
        descriptionFr: 'Articles d\'épicerie',
        descriptionEn: 'Grocery items',
        displayOrder: 5,
        isActive: true,
      },
    }),
  ]);

  // Create Products
  console.log('🛍️ Creating products...');
  const products = await Promise.all([
    // Vendor 1 products (Fruits)
    prisma.product.create({
      data: {
        vendorId: vendors[0].id,
        categoryId: categories[0].id,
        name: 'Bananes',
        description: 'Bananes mûres et sucrées',
        price: 500,
        unit: 'kg',
        stockQuantity: 50,
        isAvailable: true,
        images: ['https://example.com/bananas.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[0].id,
        categoryId: categories[0].id,
        name: 'Mangues',
        description: 'Mangues fraîches',
        price: 800,
        unit: 'kg',
        stockQuantity: 30,
        isAvailable: true,
        images: ['https://example.com/mangoes.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[0].id,
        categoryId: categories[0].id,
        name: 'Oranges',
        description: 'Oranges juteuses',
        price: 600,
        unit: 'kg',
        stockQuantity: 40,
        isAvailable: true,
        images: ['https://example.com/oranges.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[0].id,
        categoryId: categories[0].id,
        name: 'Ananas',
        description: 'Ananas sucrés',
        price: 1000,
        unit: 'piece',
        stockQuantity: 20,
        isAvailable: true,
        images: ['https://example.com/pineapples.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[0].id,
        categoryId: categories[0].id,
        name: 'Avocats',
        description: 'Avocats mûrs',
        price: 700,
        unit: 'kg',
        stockQuantity: 25,
        isAvailable: true,
        images: ['https://example.com/avocados.jpg'],
      },
    }),
    // Vendor 2 products (Meat)
    prisma.product.create({
      data: {
        vendorId: vendors[1].id,
        categoryId: categories[2].id,
        name: 'Bœuf',
        description: 'Viande de bœuf fraîche',
        price: 3500,
        unit: 'kg',
        stockQuantity: 15,
        isAvailable: true,
        images: ['https://example.com/beef.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[1].id,
        categoryId: categories[2].id,
        name: 'Poulet',
        description: 'Poulet entier',
        price: 2500,
        unit: 'kg',
        stockQuantity: 20,
        isAvailable: true,
        images: ['https://example.com/chicken.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[1].id,
        categoryId: categories[2].id,
        name: 'Agneau',
        description: 'Viande d\'agneau',
        price: 4000,
        unit: 'kg',
        stockQuantity: 10,
        isAvailable: true,
        images: ['https://example.com/lamb.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[1].id,
        categoryId: categories[2].id,
        name: 'Porc',
        description: 'Viande de porc',
        price: 3000,
        unit: 'kg',
        stockQuantity: 12,
        isAvailable: true,
        images: ['https://example.com/pork.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[1].id,
        categoryId: categories[2].id,
        name: 'Saucisses',
        description: 'Saucisses fraîches',
        price: 2000,
        unit: 'kg',
        stockQuantity: 18,
        isAvailable: true,
        images: ['https://example.com/sausages.jpg'],
      },
    }),
    // Vendor 3 products (Groceries)
    prisma.product.create({
      data: {
        vendorId: vendors[2].id,
        categoryId: categories[4].id,
        name: 'Riz',
        description: 'Riz parfumé',
        price: 1200,
        unit: 'kg',
        stockQuantity: 100,
        isAvailable: true,
        images: ['https://example.com/rice.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[2].id,
        categoryId: categories[4].id,
        name: 'Huile',
        description: 'Huile de palme',
        price: 1500,
        unit: 'litre',
        stockQuantity: 50,
        isAvailable: true,
        images: ['https://example.com/oil.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[2].id,
        categoryId: categories[4].id,
        name: 'Sucre',
        description: 'Sucre blanc',
        price: 800,
        unit: 'kg',
        stockQuantity: 60,
        isAvailable: true,
        images: ['https://example.com/sugar.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[2].id,
        categoryId: categories[4].id,
        name: 'Sel',
        description: 'Sel de cuisine',
        price: 500,
        unit: 'kg',
        stockQuantity: 80,
        isAvailable: true,
        images: ['https://example.com/salt.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[2].id,
        categoryId: categories[4].id,
        name: 'Pâtes',
        description: 'Pâtes alimentaires',
        price: 1000,
        unit: 'kg',
        stockQuantity: 40,
        isAvailable: true,
        images: ['https://example.com/pasta.jpg'],
      },
    }),
    // Vendor 4 products (Fish)
    prisma.product.create({
      data: {
        vendorId: vendors[3].id,
        categoryId: categories[3].id,
        name: 'Tilapia',
        description: 'Tilapia frais',
        price: 2000,
        unit: 'kg',
        stockQuantity: 25,
        isAvailable: true,
        images: ['https://example.com/tilapia.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[3].id,
        categoryId: categories[3].id,
        name: 'Capitaine',
        description: 'Capitaine frais',
        price: 2500,
        unit: 'kg',
        stockQuantity: 20,
        isAvailable: true,
        images: ['https://example.com/capitaine.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[3].id,
        categoryId: categories[3].id,
        name: 'Crevettes',
        description: 'Crevettes fraîches',
        price: 4000,
        unit: 'kg',
        stockQuantity: 15,
        isAvailable: true,
        images: ['https://example.com/shrimp.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[3].id,
        categoryId: categories[3].id,
        name: 'Sardines',
        description: 'Sardines fraîches',
        price: 1500,
        unit: 'kg',
        stockQuantity: 30,
        isAvailable: true,
        images: ['https://example.com/sardines.jpg'],
      },
    }),
    prisma.product.create({
      data: {
        vendorId: vendors[3].id,
        categoryId: categories[3].id,
        name: 'Thon',
        description: 'Thon frais',
        price: 3000,
        unit: 'kg',
        stockQuantity: 18,
        isAvailable: true,
        images: ['https://example.com/tuna.jpg'],
      },
    }),
  ]);

  // Create Addresses
  console.log('📍 Creating addresses...');
  const addresses = await Promise.all([
    prisma.address.create({
      data: {
        customerId: customers[0].id,
        nickname: 'Home',
        streetAddress: '123 Rue de la Paix',
        city: 'Yaoundé',
        region: 'Centre',
        latitude: 3.8480,
        longitude: 11.5021,
        deliveryInstructions: 'Ring the bell twice',
        isDefault: true,
      },
    }),
    prisma.address.create({
      data: {
        customerId: customers[0].id,
        nickname: 'Work',
        streetAddress: '456 Avenue Kennedy',
        city: 'Yaoundé',
        region: 'Centre',
        latitude: 3.8600,
        longitude: 11.5100,
        isDefault: false,
      },
    }),
    prisma.address.create({
      data: {
        customerId: customers[1].id,
        nickname: 'Home',
        streetAddress: '789 Boulevard du 20 Mai',
        city: 'Yaoundé',
        region: 'Centre',
        latitude: 3.8700,
        longitude: 11.5200,
        isDefault: true,
      },
    }),
    prisma.address.create({
      data: {
        customerId: customers[2].id,
        nickname: 'Home',
        streetAddress: '321 Rue Nlongkak',
        city: 'Yaoundé',
        region: 'Centre',
        latitude: 3.8800,
        longitude: 11.5300,
        isDefault: true,
      },
    }),
    prisma.address.create({
      data: {
        customerId: customers[3].id,
        nickname: 'Home',
        streetAddress: '654 Avenue Mvog-Ada',
        city: 'Yaoundé',
        region: 'Centre',
        latitude: 3.8900,
        longitude: 11.5400,
        isDefault: true,
      },
    }),
  ]);

  // Create Vendor Categories
  console.log('🏷️ Creating vendor categories...');
  await Promise.all([
    prisma.vendorCategory.create({
      data: {
        vendorId: vendors[0].id,
        categoryId: categories[0].id, // Fruits
      },
    }),
    prisma.vendorCategory.create({
      data: {
        vendorId: vendors[0].id,
        categoryId: categories[1].id, // Vegetables
      },
    }),
    prisma.vendorCategory.create({
      data: {
        vendorId: vendors[1].id,
        categoryId: categories[2].id, // Meat
      },
    }),
    prisma.vendorCategory.create({
      data: {
        vendorId: vendors[2].id,
        categoryId: categories[4].id, // Groceries
      },
    }),
    prisma.vendorCategory.create({
      data: {
        vendorId: vendors[3].id,
        categoryId: categories[3].id, // Fish
      },
    }),
  ]);

  // Create Documents
  console.log('📄 Creating documents...');
  await Promise.all([
    prisma.document.create({
      data: {
        userId: vendors[0].userId,
        documentType: 'BUSINESS_LICENSE',
        fileName: 'business_license_vendor1.pdf',
        fileUrl: 'https://example.com/documents/business_license_vendor1.pdf',
        fileSize: 245760,
        mimeType: 'application/pdf',
        status: 'PENDING',
      },
    }),
    prisma.document.create({
      data: {
        userId: vendors[0].userId,
        documentType: 'NATIONAL_ID',
        fileName: 'national_id_vendor1.jpg',
        fileUrl: 'https://example.com/documents/national_id_vendor1.jpg',
        fileSize: 512000,
        mimeType: 'image/jpeg',
        status: 'APPROVED',
      },
    }),
    prisma.document.create({
      data: {
        userId: riders[0].userId,
        documentType: 'DRIVERS_LICENSE',
        fileName: 'drivers_license_rider1.pdf',
        fileUrl: 'https://example.com/documents/drivers_license_rider1.pdf',
        fileSize: 368640,
        mimeType: 'application/pdf',
        status: 'PENDING',
      },
    }),
    prisma.document.create({
      data: {
        userId: riders[0].userId,
        documentType: 'VEHICLE_REGISTRATION',
        fileName: 'vehicle_reg_rider1.pdf',
        fileUrl: 'https://example.com/documents/vehicle_reg_rider1.pdf',
        fileSize: 245760,
        mimeType: 'application/pdf',
        status: 'PENDING',
      },
    }),
    prisma.document.create({
      data: {
        userId: riders[1].userId,
        documentType: 'DRIVERS_LICENSE',
        fileName: 'drivers_license_rider2.pdf',
        fileUrl: 'https://example.com/documents/drivers_license_rider2.pdf',
        fileSize: 368640,
        mimeType: 'application/pdf',
        status: 'APPROVED',
      },
    }),
  ]);

  // Create Roles
  console.log('🔐 Creating roles...');
  const roles = await Promise.all([
    prisma.role.create({
      data: {
        name: 'Customer',
        description: 'Regular customer role',
      },
    }),
    prisma.role.create({
      data: {
        name: 'Vendor',
        description: 'Vendor role',
      },
    }),
    prisma.role.create({
      data: {
        name: 'Rider',
        description: 'Delivery rider role',
      },
    }),
    prisma.role.create({
      data: {
        name: 'Admin',
        description: 'Administrator role',
      },
    }),
    prisma.role.create({
      data: {
        name: 'Support Admin',
        description: 'Support administrator role',
      },
    }),
  ]);

  // Create Permissions
  console.log('🔑 Creating permissions...');
  const permissions = await Promise.all([
    prisma.permission.create({
      data: {
        name: 'users.read',
        resource: 'users',
        action: 'read',
        description: 'Read users',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'users.create',
        resource: 'users',
        action: 'create',
        description: 'Create users',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'users.update',
        resource: 'users',
        action: 'update',
        description: 'Update users',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'users.delete',
        resource: 'users',
        action: 'delete',
        description: 'Delete users',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'orders.read',
        resource: 'orders',
        action: 'read',
        description: 'Read orders',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'orders.update',
        resource: 'orders',
        action: 'update',
        description: 'Update orders',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'payments.read',
        resource: 'payments',
        action: 'read',
        description: 'Read payments',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'payments.process',
        resource: 'payments',
        action: 'process',
        description: 'Process payments',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'financial.reports',
        resource: 'financial',
        action: 'reports',
        description: 'View financial reports',
      },
    }),
    prisma.permission.create({
      data: {
        name: 'disputes.resolve',
        resource: 'disputes',
        action: 'resolve',
        description: 'Resolve disputes',
      },
    }),
  ]);

  // Create Role Permissions
  console.log('🔗 Creating role permissions...');
  await Promise.all([
    // Admin role gets all permissions
    prisma.rolePermission.create({
      data: {
        roleId: roles[3].id,
        permissionId: permissions[0].id,
      },
    }),
    prisma.rolePermission.create({
      data: {
        roleId: roles[3].id,
        permissionId: permissions[1].id,
      },
    }),
    prisma.rolePermission.create({
      data: {
        roleId: roles[3].id,
        permissionId: permissions[2].id,
      },
    }),
    prisma.rolePermission.create({
      data: {
        roleId: roles[3].id,
        permissionId: permissions[3].id,
      },
    }),
    // Support Admin gets user and order permissions
    prisma.rolePermission.create({
      data: {
        roleId: roles[4].id,
        permissionId: permissions[0].id,
      },
    }),
    prisma.rolePermission.create({
      data: {
        roleId: roles[4].id,
        permissionId: permissions[4].id,
      },
    }),
    prisma.rolePermission.create({
      data: {
        roleId: roles[4].id,
        permissionId: permissions[5].id,
      },
    }),
    prisma.rolePermission.create({
      data: {
        roleId: roles[4].id,
        permissionId: permissions[9].id,
      },
    }),
  ]);

  // Create Admin Permissions
  console.log('👨‍💼 Creating admin permissions...');
  await Promise.all([
    // Finance Admin gets financial permissions
    prisma.adminPermission.create({
      data: {
        adminId: admins[2].id,
        permissionId: permissions[6].id, // payments.read
      },
    }),
    prisma.adminPermission.create({
      data: {
        adminId: admins[2].id,
        permissionId: permissions[7].id, // payments.process
      },
    }),
    prisma.adminPermission.create({
      data: {
        adminId: admins[2].id,
        permissionId: permissions[8].id, // financial.reports
      },
    }),
  ]);

  console.log('✅ Seed completed successfully!');
  console.log(`   - ${users.length} users created`);
  console.log(`   - ${customers.length} customers created`);
  console.log(`   - ${vendors.length} vendors created`);
  console.log(`   - ${riders.length} riders created`);
  console.log(`   - ${admins.length} admins created`);
  console.log(`   - ${categories.length} categories created`);
  console.log(`   - ${products.length} products created`);
  console.log(`   - ${addresses.length} addresses created`);
  console.log(`   - ${roles.length} roles created`);
  console.log(`   - ${permissions.length} permissions created`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

