import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import 'dotenv/config';

const url = `postgresql://${process.env.DATABASE_USER}:${process.env.DATABASE_PASSWORD}@${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT}/${process.env.DATABASE_NAME}?schema=public`;
const pool = new Pool({ connectionString: url });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding data...');

  // Permissions
  const permissionsData = [
    { id: 1n, name: 'View Users', slug: 'user.view', group_name: 'User Management' },
    { id: 2n, name: 'Create User', slug: 'user.create', group_name: 'User Management' },
    { id: 3n, name: 'Edit User', slug: 'user.edit', group_name: 'User Management' },
    { id: 4n, name: 'Delete User', slug: 'user.delete', group_name: 'User Management' },
    { id: 5n, name: 'View Permissions', slug: 'permission.view', group_name: 'User Management' },
    { id: 6n, name: 'Edit Permissions', slug: 'permission.edit', group_name: 'User Management' },
    { id: 7n, name: 'View Subscriptions', slug: 'subscription.view', group_name: 'Subscription Management' },
    { id: 8n, name: 'Approve Subscription', slug: 'subscription.approve', group_name: 'Subscription Management' },
    { id: 9n, name: 'Edit Content', slug: 'content.edit', group_name: 'Content Management' },
    { id: 10n, name: 'View Roles', slug: 'role.view', group_name: 'User Management' },
    { id: 11n, name: 'View POS', slug: 'pos.view', group_name: 'POS Operations' },
    { id: 12n, name: 'Create Order', slug: 'pos.order', group_name: 'POS Operations' },
    { id: 13n, name: 'View Products', slug: 'product.view', group_name: 'Inventory' },
    { id: 14n, name: 'View Categories', slug: 'category.view', group_name: 'Inventory' },
    { id: 15n, name: 'View Reports', slug: 'report.view', group_name: 'Analytics' },
  ];

  for (const p of permissionsData) {
    await prisma.permission.upsert({
      where: { id: p.id },
      update: {},
      create: p,
    });
  }

  // Roles
  const rolesData = [
    { id: 1n, code: 'ROL-001', name: 'Super Admin', description: 'Full system access', is_active: 1n },
    { id: 2n, code: 'ROL-002', name: 'Admin Tenant', description: 'Tenant level access', is_active: 1n },
    { id: 3n, code: 'ROL-003', name: 'Staff', description: 'Basic staff access', is_active: 1n },
    { id: 4n, code: 'ROL-004', name: 'Kitchen', description: 'testing kitchen', is_active: 1n },
  ];

  for (const r of rolesData) {
    await prisma.role.upsert({
      where: { id: r.id },
      update: {},
      create: r,
    });
  }

  // Role Permissions
  const rolePermissionsData = [
    { role_id: 1n, permission_id: 1n }, { role_id: 1n, permission_id: 2n }, { role_id: 1n, permission_id: 3n },
    { role_id: 1n, permission_id: 4n }, { role_id: 1n, permission_id: 5n }, { role_id: 1n, permission_id: 6n },
    { role_id: 1n, permission_id: 7n }, { role_id: 1n, permission_id: 8n }, { role_id: 1n, permission_id: 9n },
    { role_id: 1n, permission_id: 10n }, { role_id: 1n, permission_id: 11n }, { role_id: 1n, permission_id: 12n },
    { role_id: 1n, permission_id: 13n }, { role_id: 1n, permission_id: 14n }, { role_id: 1n, permission_id: 15n },
    { role_id: 2n, permission_id: 1n }, { role_id: 2n, permission_id: 2n }, { role_id: 2n, permission_id: 3n },
    { role_id: 2n, permission_id: 4n }, { role_id: 2n, permission_id: 5n }, { role_id: 2n, permission_id: 6n },
    { role_id: 2n, permission_id: 9n }, { role_id: 2n, permission_id: 10n }, { role_id: 2n, permission_id: 11n },
    { role_id: 2n, permission_id: 12n }, { role_id: 2n, permission_id: 13n }, { role_id: 2n, permission_id: 14n },
    { role_id: 2n, permission_id: 15n }, { role_id: 3n, permission_id: 11n }, { role_id: 3n, permission_id: 12n },
    { role_id: 3n, permission_id: 13n },
  ];

  for (const rp of rolePermissionsData) {
    await prisma.rolePermission.upsert({
      where: { role_id_permission_id: { role_id: rp.role_id, permission_id: rp.permission_id } },
      update: {},
      create: rp,
    });
  }

  // Users
  const usersData = [
    { id: 1n, name: 'Harry Filza', code: 'USR-202405-001', username: 'harry', email: 'harryfilza@gmail.com', password: '$2a$10$3nXqePlRpZkTOcpocgqqg.i2uXfIQONXGm6WU2Ilwq3mZD3KARLoG', role_id: 1n, phone: '081234567890' },
    { id: 2n, name: 'Admin Tenant', code: 'USR-202405-002', username: 'admin', email: 'admin@tenant.com', password: '$2a$10$KCfV1fl76hy7AJDTpQHWC.2E2euVErd56/OHbFWMUMvvm.R1r68XS', role_id: 2n, phone: '081234567891' },
    { id: 3n, name: 'Staff Member', code: 'USR-202405-003', username: 'staff', email: 'staff@tenant.com', password: '$2a$10$KCfV1fl76hy7AJDTpQHWC.2E2euVErd56/OHbFWMUMvvm.R1r68XS', role_id: 3n, phone: '081234567892' },
    { id: 10n, name: 'Kitchen', code: 'USR-202405-010', username: 'kitchen', email: 'harryfilza123@gmail.com', password: '$2a$10$0RBGTj29ADpxP507xNQPee3od1Ep2IT2DnoZD/Ue8SPVvgMuMWTTm', role_id: 2n, phone: '08923123222' },
    { id: 11n, name: 'Test Owner', code: 'USR-202405-011', username: 'test1', email: 'test_cafe_1777103779@company.com', password: '$2a$10$6IrumSb1b.xiaXf/AOMvh.E/DViP2UQ5c0Xt7KBf9HKHGzRQkGQLa', role_id: 2n, phone: '' },
    { id: 12n, name: 'Test Owner', code: 'USR-202405-012', username: 'test2', email: 'test_cafe_1777103802@company.com', password: '$2a$10$6IrumSb1b.xiaXf/AOMvh.E/DViP2UQ5c0Xt7KBf9HKHGzRQkGQLa', role_id: 2n, phone: '' },
    { id: 13n, name: 'Test Owner', code: 'USR-202405-013', username: 'test3', email: 'test_cafe_1777103925@company.com', password: '$2a$10$6IrumSb1b.xiaXf/AOMvh.E/DViP2UQ5c0Xt7KBf9HKHGzRQkGQLa', role_id: 2n, phone: '' },
  ];

  for (const u of usersData) {
    await prisma.user.upsert({
      where: { id: u.id },
      update: {},
      create: u,
    });
  }

  // Master Menus
  const masterMenusData = [
    { id: 1n, name: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard', type: 'item', parent_id: null, sort_order: 1n, status: 1n, permission_slug: null, group_name: 'ADMINISTRATION' },
    { id: 6n, name: 'Settings', path: '/dashboard/settings', icon: 'Settings', type: 'item', parent_id: null, sort_order: 21n, status: 1n, permission_slug: null, group_name: 'ADMINISTRATION' },
    { id: 2n, name: 'User Management', path: '/dashboard/users', icon: 'Users', type: 'item', parent_id: 6n, sort_order: 2n, status: 1n, permission_slug: 'user.view', group_name: 'ADMINISTRATION' },
    { id: 4n, name: 'Subscriptions', path: '/dashboard/subscriptions', icon: 'CreditCard', type: 'item', parent_id: null, sort_order: 5n, status: 1n, permission_slug: 'subscription.view', group_name: 'ADMINISTRATION' },
    { id: 5n, name: 'Content Management', path: '/dashboard/content', icon: 'FileText', type: 'item', parent_id: 6n, sort_order: 20n, status: 1n, permission_slug: 'content.edit', group_name: 'ADMINISTRATION' },
    { id: 7n, name: 'Role Management', path: '/dashboard/roles', icon: 'Shield', type: 'item', parent_id: 6n, sort_order: 3n, status: 1n, permission_slug: 'role.view', group_name: 'ADMINISTRATION' },
    { id: 8n, name: 'Point of Sale', path: '/dashboard/pos', icon: 'Layout', type: 'item', parent_id: null, sort_order: 10n, status: 1n, permission_slug: 'pos.view', group_name: 'OPERATIONAL / POS' },
    { id: 9n, name: 'Inventory / Products', path: '/dashboard/products', icon: 'Package', type: 'item', parent_id: null, sort_order: 11n, status: 1n, permission_slug: 'product.view', group_name: 'OPERATIONAL / POS' },
    { id: 10n, name: 'Sales Reports', path: '/dashboard/reports', icon: 'BarChart', type: 'item', parent_id: null, sort_order: 12n, status: 1n, permission_slug: 'report.view', group_name: 'OPERATIONAL / POS' },
    { id: 11n, name: 'Permissions', path: '/dashboard/permissions', icon: 'ShieldCheck', type: 'item', parent_id: null, sort_order: 4n, status: 0n, permission_slug: 'permission.view', group_name: 'ADMINISTRATION' },
  ];

  // First create parents (those with parent_id: null) or just upsert everything and handle dependencies
  // To avoid relation errors, we upsert them one by one in the order they appear (Settings is ID 6, used by others)
  for (const m of masterMenusData) {
    await prisma.masterMenu.upsert({
      where: { id: m.id },
      update: {},
      create: {
        ...m,
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
  }

  // OTPs
  const otpsData = [
    { id: 1n, email: 'harryfilza@gmail.com', code: '623759', expired_at: new Date('2026-04-18 14:20:05'), created_at: new Date('2026-04-18 14:10:05') },
    { id: 5n, email: 'test_cafe_1777103779@company.com', code: '278845', expired_at: new Date('2026-04-25 15:06:19'), created_at: new Date('2026-04-25 14:56:19') },
    { id: 18n, email: 'harryfilza@gmail.com', code: '530578', expired_at: new Date('2026-05-03 16:35:56'), created_at: new Date('2026-05-03 16:25:56') },
  ];

  for (const o of otpsData) {
    await prisma.otp.upsert({
      where: { id: o.id },
      update: {},
      create: o,
    });
  }

  // Master Params
  const masterParamsData = [
    { id: 1n, code: 'PRM-001', key: 'MAINTENANCE_MODE', value: 'false', description: 'Enable or disable maintenance mode', status: 1n },
    { id: 2n, code: 'PRM-002', key: 'DEFAULT_CURRENCY', value: 'IDR', description: 'Default system currency', status: 1n },
    { id: 3n, code: 'PRM-003', key: 'MAX_UPLOAD_SIZE', value: '5000', description: 'Max file upload size in KB', status: 1n },
  ];

  for (const p of masterParamsData) {
    await prisma.masterParam.upsert({
      where: { id: p.id },
      update: {},
      create: {
        ...p,
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
