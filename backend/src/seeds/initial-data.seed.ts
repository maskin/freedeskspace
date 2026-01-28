import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

export async function seedInitialData(dataSource: DataSource) {
  // Run inside a transaction
  await dataSource.query('BEGIN');

  try {
    // Create roles
    const adminRole = await dataSource.query(
      `INSERT INTO roles (id, "name", description, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, NOW(), NOW())
       ON CONFLICT ("name") DO NOTHING
       RETURNING *`,
      ['admin-role-id', 'admin', 'Platform administrator'],
    );

    const userRole = await dataSource.query(
      `INSERT INTO roles (id, "name", description, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, NOW(), NOW())
       ON CONFLICT ("name") DO NOTHING
       RETURNING *`,
      ['user-role-id', 'user', 'Default user role'],
    );

    const businessRole = await dataSource.query(
      `INSERT INTO roles (id, "name", description, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, NOW(), NOW())
       ON CONFLICT ("name") DO NOTHING
       RETURNING *`,
      ['business-role-id', 'business', 'Business owner role'],
    );

    console.log('✅ Roles created');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await dataSource.query(
      `INSERT INTO users (id, email, "firstName", "lastName", password, "isActive", "isEmailVerified", "roleId", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
       ON CONFLICT (email) DO NOTHING`,
      [
        'admin-user-id',
        'admin@freedeskspace.com',
        'Admin',
        'User',
        hashedPassword,
        true,
        true,
        adminRole[0]?.id || adminRole.insertedId || 'admin-role-id',
      ],
    );

    console.log('✅ Admin user created (email: admin@freedeskspace.com, password: admin123)');

    // Create category tenants
    const deskTenant = await dataSource.query(
      `INSERT INTO tenants (id, slug, "name", description, type, "isActive", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       ON CONFLICT (slug) DO NOTHING
       RETURNING *`,
      [
        'desk-tenant-id',
        'desk',
        'Desk Reservation Portal',
        'Book desks and workspace by the hour',
        'category',
        true,
      ],
    );

    const parkingTenant = await dataSource.query(
      `INSERT INTO tenants (id, slug, "name", description, type, "isActive", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       ON CONFLICT (slug) DO NOTHING
       RETURNING *`,
      [
        'parking-tenant-id',
        'parking',
        'Parking Reservation Portal',
        'Reserve parking spaces in advance',
        'category',
        true,
      ],
    );

    const storageTenant = await dataSource.query(
      `INSERT INTO tenants (id, slug, "name", description, type, "isActive", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       ON CONFLICT (slug) DO NOTHING
       RETURNING *`,
      [
        'storage-tenant-id',
        'storage',
        'Storage Rental Portal',
        'Rent lockers and storage space',
        'category',
        true,
      ],
    );

    const kitchenTenant = await dataSource.query(
      `INSERT INTO tenants (id, slug, "name", description, type, "isActive", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       ON CONFLICT (slug) DO NOTHING
       RETURNING *`,
      [
        'kitchen-tenant-id',
        'kitchen',
        'Ghost Kitchen Portal',
        'Book professional kitchen space',
        'category',
        true,
      ],
    );

    console.log('✅ Category tenants created');

    // Create area portal (Shibuya)
    await dataSource.query(
      `INSERT INTO area_portals (id, slug, "name", description, categories, "geoDefinition", "isActive", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
       ON CONFLICT (slug) DO NOTHING`,
      [
        'shibuya-area-id',
        'shibuya',
        'Shibuya Area Portal',
        'Find and book assets in Shibuya area',
        JSON.stringify(['desk', 'parking', 'storage', 'kitchen']),
        JSON.stringify({
          type: 'admin_area',
          adminAreaCode: '13',
        }),
        true,
      ],
    );

    console.log('✅ Area portal created (Shibuya)');

    // Create categories
    await dataSource.query(
      `INSERT INTO categories (id, slug, "name", description, "supportedLocales", "createdAt", "updatedAt")
       VALUES
       ($1, $2, $3, $4, $5, NOW(), NOW()),
       ($6, $7, $8, $9, $10, NOW(), NOW()),
       ($11, $12, $13, $14, $15, NOW(), NOW()),
       ($16, $17, $18, $19, $20, NOW(), NOW())
       ON CONFLICT (slug) DO NOTHING`,
      [
        'desk-category-id',
        'desk',
        'Desk',
        'Workspace and desk rentals',
        JSON.stringify(['ja', 'en']),
        'parking-category-id',
        'parking',
        'Parking',
        'Parking space reservations',
        JSON.stringify(['ja', 'en']),
        'storage-category-id',
        'storage',
        'Storage',
        'Locker and storage rentals',
        JSON.stringify(['ja', 'en']),
        'kitchen-category-id',
        'kitchen',
        'Ghost Kitchen',
        'Professional kitchen space',
        JSON.stringify(['ja', 'en']),
      ],
    );

    console.log('✅ Categories created');

    await dataSource.query('COMMIT');
    console.log('🎉 Seed data completed successfully');
  } catch (error) {
    await dataSource.query('ROLLBACK');
    console.error('❌ Seed data failed:', error);
    throw error;
  }
}
