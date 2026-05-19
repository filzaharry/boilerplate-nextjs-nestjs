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

  // 1. Delete all existing RolePermissions and Permissions to prevent conflicts
  console.log('Clearing existing role permissions...');
  await prisma.rolePermission.deleteMany({});
  
  console.log('Clearing existing permissions...');
  await prisma.permission.deleteMany({});

  // 2. Roles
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

  // 3. Users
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

  // 4. Master Menus
  const masterMenusData = [
    { id: 1n, name: 'Dashboard', path: '/', icon: 'LayoutDashboard', type: 'item', parent_id: null, sort_order: 1n, status: 1n, permission_slug: null, group_name: 'ADMINISTRATION' },
    { id: 6n, name: 'Settings', path: '', icon: 'Settings', type: 'item', parent_id: null, sort_order: 21n, status: 1n, permission_slug: null, group_name: 'ADMINISTRATION' },
    { id: 2n, name: 'User Management', path: '/settings/users', icon: 'Users', type: 'item', parent_id: 6n, sort_order: 2n, status: 1n, permission_slug: 'user.view', group_name: 'ADMINISTRATION' },
    { id: 4n, name: 'Entries', path: '/entries', icon: 'CreditCard', type: 'item', parent_id: null, sort_order: 5n, status: 1n, permission_slug: 'entries.view', group_name: 'ADMINISTRATION' },
    { id: 5n, name: 'Gen Params', path: '/settings/genparams', icon: 'FileText', type: 'item', parent_id: 6n, sort_order: 20n, status: 1n, permission_slug: 'params.view', group_name: 'ADMINISTRATION' },
    { id: 7n, name: 'Role Management', path: '/settings/roles', icon: 'Shield', type: 'item', parent_id: 6n, sort_order: 3n, status: 1n, permission_slug: 'role.view', group_name: 'ADMINISTRATION' },
    { id: 8n, name: 'Regional', path: '/dashboard/reg', icon: 'Layout', type: 'item', parent_id: null, sort_order: 10n, status: 1n, permission_slug: 'regional.view', group_name: 'OPERATIONAL / POS' },
    { id: 9n, name: 'Prize', path: '/dashboard/prize', icon: 'Package', type: 'item', parent_id: null, sort_order: 11n, status: 1n, permission_slug: 'prize.view', group_name: 'OPERATIONAL / POS' },
    { id: 10n, name: 'FAQ', path: '/dashboard/faq', icon: 'BarChart', type: 'item', parent_id: null, sort_order: 12n, status: 1n, permission_slug: 'faq.view', group_name: 'OPERATIONAL / POS' },
    { id: 11n, name: 'Permissions', path: '/dashboard/permissions', icon: 'ShieldCheck', type: 'item', parent_id: null, sort_order: 4n, status: 1n, permission_slug: 'permission.view', group_name: 'ADMINISTRATION' },
  ];

  for (const m of masterMenusData) {
    await prisma.masterMenu.upsert({
      where: { id: m.id },
      update: {
        name: m.name,
        path: m.path,
        icon: m.icon,
        type: m.type,
        parent_id: m.parent_id,
        sort_order: m.sort_order,
        status: m.status,
        permission_slug: m.permission_slug,
        group_name: m.group_name,
        updated_at: new Date(),
      },
      create: {
        ...m,
        created_at: new Date(),
        updated_at: new Date(),
      },
    });
  }

  // 5. Complete CRUD + Export Permissions (71 items, linked strictly to menu_id)
  const permissionsData = [
    // 1. User Management (root: user, menu_id: 2n)
    { id: 1n, name: 'View Users', slug: 'user.view', group_name: 'User Management', menu_id: 2n },
    { id: 2n, name: 'Create User', slug: 'user.create', group_name: 'User Management', menu_id: 2n },
    { id: 3n, name: 'Edit User', slug: 'user.edit', group_name: 'User Management', menu_id: 2n },
    { id: 4n, name: 'Delete User', slug: 'user.delete', group_name: 'User Management', menu_id: 2n },
    { id: 5n, name: 'Export Users', slug: 'user.export', group_name: 'User Management', menu_id: 2n },
    { id: 6n, name: 'Update User', slug: 'user.update', group_name: 'User Management', menu_id: 2n },

    // 2. Entries (roots: entries, entry, subscription, menu_id: 4n)
    { id: 7n, name: 'View Entries', slug: 'entries.view', group_name: 'Entry Management', menu_id: 4n },
    { id: 8n, name: 'Create Entry (entry)', slug: 'entry.create', group_name: 'Entry Management', menu_id: 4n },
    { id: 9n, name: 'Update Entry (entry)', slug: 'entry.update', group_name: 'Entry Management', menu_id: 4n },
    { id: 10n, name: 'Delete Entry (entry)', slug: 'entry.delete', group_name: 'Entry Management', menu_id: 4n },
    { id: 11n, name: 'Export Entries (entry)', slug: 'entry.export', group_name: 'Entry Management', menu_id: 4n },
    { id: 43n, name: 'Create Entry (entries)', slug: 'entries.create', group_name: 'Entry Management', menu_id: 4n },
    { id: 44n, name: 'Update Entry (entries)', slug: 'entries.update', group_name: 'Entry Management', menu_id: 4n },
    { id: 45n, name: 'Delete Entry (entries)', slug: 'entries.delete', group_name: 'Entry Management', menu_id: 4n },
    { id: 46n, name: 'Export Entries (entries)', slug: 'entries.export', group_name: 'Entry Management', menu_id: 4n },
    { id: 47n, name: 'View Entries (sub)', slug: 'subscription.view', group_name: 'Entry Management', menu_id: 4n },
    { id: 48n, name: 'Create Entry (sub)', slug: 'subscription.create', group_name: 'Entry Management', menu_id: 4n },
    { id: 49n, name: 'Update Entry (sub)', slug: 'subscription.update', group_name: 'Entry Management', menu_id: 4n },
    { id: 50n, name: 'Delete Entry (sub)', slug: 'subscription.delete', group_name: 'Entry Management', menu_id: 4n },
    { id: 51n, name: 'Export Entries (sub)', slug: 'subscription.export', group_name: 'Entry Management', menu_id: 4n },

    // 3. Gen Params (roots: params, content, menu_id: 5n)
    { id: 12n, name: 'View Gen Params', slug: 'params.view', group_name: 'Content Management', menu_id: 5n },
    { id: 13n, name: 'Create Gen Param', slug: 'params.create', group_name: 'Content Management', menu_id: 5n },
    { id: 14n, name: 'Update Gen Param', slug: 'params.update', group_name: 'Content Management', menu_id: 5n },
    { id: 15n, name: 'Delete Gen Param', slug: 'params.delete', group_name: 'Content Management', menu_id: 5n },
    { id: 16n, name: 'Export Gen Params', slug: 'params.export', group_name: 'Content Management', menu_id: 5n },
    { id: 17n, name: 'Edit Content', slug: 'content.edit', group_name: 'Content Management', menu_id: 5n },
    { id: 52n, name: 'View Content', slug: 'content.view', group_name: 'Content Management', menu_id: 5n },
    { id: 53n, name: 'Create Content', slug: 'content.create', group_name: 'Content Management', menu_id: 5n },
    { id: 54n, name: 'Update Content', slug: 'content.update', group_name: 'Content Management', menu_id: 5n },
    { id: 55n, name: 'Delete Content', slug: 'content.delete', group_name: 'Content Management', menu_id: 5n },
    { id: 56n, name: 'Export Content', slug: 'content.export', group_name: 'Content Management', menu_id: 5n },

    // 4. Role Management (root: role, menu_id: 7n)
    { id: 18n, name: 'View Roles', slug: 'role.view', group_name: 'User Management', menu_id: 7n },
    { id: 19n, name: 'Create Role', slug: 'role.create', group_name: 'User Management', menu_id: 7n },
    { id: 20n, name: 'Update Role', slug: 'role.update', group_name: 'User Management', menu_id: 7n },
    { id: 21n, name: 'Delete Role', slug: 'role.delete', group_name: 'User Management', menu_id: 7n },
    { id: 22n, name: 'Export Roles', slug: 'role.export', group_name: 'User Management', menu_id: 7n },

    // 5. Regional (roots: regional, pos, menu_id: 8n)
    { id: 23n, name: 'View Regional', slug: 'regional.view', group_name: 'Regional Management', menu_id: 8n },
    { id: 24n, name: 'Create Regional', slug: 'regional.create', group_name: 'Regional Management', menu_id: 8n },
    { id: 25n, name: 'Update Regional', slug: 'regional.update', group_name: 'Regional Management', menu_id: 8n },
    { id: 26n, name: 'Delete Regional', slug: 'regional.delete', group_name: 'Regional Management', menu_id: 8n },
    { id: 27n, name: 'Export Regional', slug: 'regional.export', group_name: 'Regional Management', menu_id: 8n },
    { id: 57n, name: 'View POS', slug: 'pos.view', group_name: 'Regional Management', menu_id: 8n },
    { id: 58n, name: 'Create POS Order', slug: 'pos.create', group_name: 'Regional Management', menu_id: 8n },
    { id: 59n, name: 'Update POS Order', slug: 'pos.update', group_name: 'Regional Management', menu_id: 8n },
    { id: 60n, name: 'Delete POS Order', slug: 'pos.delete', group_name: 'Regional Management', menu_id: 8n },
    { id: 61n, name: 'Export POS Orders', slug: 'pos.export', group_name: 'Regional Management', menu_id: 8n },

    // 6. Prize (roots: prize, product, menu_id: 9n)
    { id: 28n, name: 'View Prizes', slug: 'prize.view', group_name: 'Prize Management', menu_id: 9n },
    { id: 29n, name: 'Create Prize', slug: 'prize.create', group_name: 'Prize Management', menu_id: 9n },
    { id: 30n, name: 'Update Prize', slug: 'prize.update', group_name: 'Prize Management', menu_id: 9n },
    { id: 31n, name: 'Delete Prize', slug: 'prize.delete', group_name: 'Prize Management', menu_id: 9n },
    { id: 32n, name: 'Export Prizes', slug: 'prize.export', group_name: 'Prize Management', menu_id: 9n },
    { id: 62n, name: 'View Products', slug: 'product.view', group_name: 'Prize Management', menu_id: 9n },
    { id: 63n, name: 'Create Product', slug: 'product.create', group_name: 'Prize Management', menu_id: 9n },
    { id: 64n, name: 'Update Product', slug: 'product.update', group_name: 'Prize Management', menu_id: 9n },
    { id: 65n, name: 'Delete Product', slug: 'product.delete', group_name: 'Prize Management', menu_id: 9n },
    { id: 66n, name: 'Export Products', slug: 'product.export', group_name: 'Prize Management', menu_id: 9n },

    // 7. FAQ (roots: faq, report, menu_id: 10n)
    { id: 33n, name: 'View FAQs', slug: 'faq.view', group_name: 'FAQ Management', menu_id: 10n },
    { id: 34n, name: 'Create FAQ', slug: 'faq.create', group_name: 'FAQ Management', menu_id: 10n },
    { id: 35n, name: 'Update FAQ', slug: 'faq.update', group_name: 'FAQ Management', menu_id: 10n },
    { id: 36n, name: 'Delete FAQ', slug: 'faq.delete', group_name: 'FAQ Management', menu_id: 10n },
    { id: 37n, name: 'Export FAQs', slug: 'faq.export', group_name: 'FAQ Management', menu_id: 10n },
    { id: 67n, name: 'View Reports', slug: 'report.view', group_name: 'FAQ Management', menu_id: 10n },
    { id: 68n, name: 'Create Report', slug: 'report.create', group_name: 'FAQ Management', menu_id: 10n },
    { id: 69n, name: 'Update Report', slug: 'report.update', group_name: 'FAQ Management', menu_id: 10n },
    { id: 70n, name: 'Delete Report', slug: 'report.delete', group_name: 'FAQ Management', menu_id: 10n },
    { id: 71n, name: 'Export Reports', slug: 'report.export', group_name: 'FAQ Management', menu_id: 10n },

    // 8. Permissions (root: permission, menu_id: 11n)
    { id: 38n, name: 'View Permissions', slug: 'permission.view', group_name: 'User Management', menu_id: 11n },
    { id: 39n, name: 'Create Permission', slug: 'permission.create', group_name: 'User Management', menu_id: 11n },
    { id: 40n, name: 'Update Permission', slug: 'permission.update', group_name: 'User Management', menu_id: 11n },
    { id: 41n, name: 'Delete Permission', slug: 'permission.delete', group_name: 'User Management', menu_id: 11n },
    { id: 42n, name: 'Export Permissions', slug: 'permission.export', group_name: 'User Management', menu_id: 11n },
  ];

  for (const p of permissionsData) {
    await prisma.permission.upsert({
      where: { id: p.id },
      update: {
        name: p.name,
        slug: p.slug,
        group_name: p.group_name,
        menu_id: p.menu_id,
      },
      create: p,
    });
  }

  // 6. Role Permissions mapping (All 71 permissions are mapped exclusively to Super Admin ROL-001)
  console.log('Mapping all 71 permissions to Super Admin ROL-001...');
  const rolePermissionsData = permissionsData.map((p) => ({
    role_id: 1n, // role_id for ROL-001
    permission_id: p.id,
  }));

  for (const rp of rolePermissionsData) {
    await prisma.rolePermission.upsert({
      where: { role_id_permission_id: { role_id: rp.role_id, permission_id: rp.permission_id } },
      update: {},
      create: rp,
    });
  }

  // 7. OTPs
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

  // 8. Master Params
  const masterParamsData = [
    { id: 1n, code: 'PRM-001', key: 'MAINTENANCE_MODE', value: 'false', description: 'Enable or disable maintenance mode', status: 1n },
    { id: 2n, code: 'PRM-002', key: 'DEFAULT_CURRENCY', value: 'IDR', description: 'Default system currency', status: 1n },
    { id: 3n, code: 'PRM-003', key: 'MAX_UPLOAD_SIZE', value: '5000', description: 'Max file upload size in KB', status: 1n },
    { id: 4n, code: 'PRM-004', key: 'LOGO_IMAGE_PATH', value: '/uploads/logo.png', description: 'Path to the project logo image', status: 1n },
    { id: 5n, code: 'PRM-005', key: 'PROJECT_TITLE', value: 'Blue Box', description: 'The project title', status: 1n },
    { id: 6n, code: 'PRM-006', key: 'PROJECT_SUBTITLE', value: 'Dashboard System', description: 'The project subtitle', status: 1n },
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
