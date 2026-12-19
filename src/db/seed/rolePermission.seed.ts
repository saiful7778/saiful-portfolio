import type { DatabaseType } from "../clients/drizzle-client";
import type {
  PermissionDataModel,
  RoleDataModel,
  RolePermissionDataModel,
} from "../schemas";
import { RolePermissionTable } from "../schemas";
import type { RoleEnumType } from "../schemas/enums/zod-db-enums";
import type { PermissionType } from "./permission.seed";
import { insertChunked } from "./seed-utils";

/**
 * Regular user: manages their own account only. `self` permissions are scope
 * checked at evaluation time (the user must be the resource owner).
 */
const userPermissions: Array<PermissionType> = [
  { level: "self", resource: "user", action: "read" },
  { level: "self", resource: "user", action: "update" },
];

/**
 * Admin: runs the business. Full access to every business resource and report
 * (the `manage` action is a wildcard over create/read/list/update/delete/
 * export), plus staff read/update. Full user administration and role/permission
 * management are reserved for super admins.
 */
const adminPermissions: Array<PermissionType> = [
  // Own profile
  { level: "self", resource: "user", action: "read" },
  { level: "self", resource: "user", action: "update" },

  // Staff administration (view and edit; create/delete is super admin)
  { level: "system", resource: "user", action: "read" },
  { level: "system", resource: "user", action: "list" },
  { level: "system", resource: "user", action: "update" },

  // Full access to every business resource and report
  { level: "system", resource: "report", action: "manage" },

  // Contact submissions, including deletion — admins own the inbox outright
  { level: "system", resource: "contact_submission", action: "manage" },
];

export const rolesAndPermissionData: Array<{
  roleName: RoleEnumType;
  permissions: Array<PermissionType>;
}> = [
  {
    roleName: "USER",
    permissions: userPermissions,
  },
  {
    roleName: "ADMIN",
    permissions: adminPermissions,
  },
];

export async function seedRolePermission(
  db: DatabaseType,
  roles: Array<RoleDataModel>,
  permissions: Array<PermissionDataModel>
): Promise<Array<RolePermissionDataModel>> {
  console.log("🌱 Seeding role permissions...");

  const rolePermissionRows = rolesAndPermissionData.flatMap((r) => {
    const role = roles.find(({ roleName }) => roleName === r.roleName);

    if (!role) return [];

    const permissionsForRole = permissions
      .filter((permission) =>
        r.permissions.some(
          (rp) =>
            rp.level === permission.level &&
            rp.resource === permission.resource &&
            rp.action === permission.action
        )
      )
      .map(({ id }) => ({
        roleId: role.id,
        permissionId: id,
      }));

    console.log(
      `📝 Assigning ${permissionsForRole.length} permissions to ${r.roleName}`
    );

    return permissionsForRole;
  });

  await insertChunked(rolePermissionRows, (chunk) =>
    db.insert(RolePermissionTable).values(chunk).onConflictDoNothing()
  );

  const rolePermissions = await db.select().from(RolePermissionTable);

  console.log(`✅ ${rolePermissions.length} Role permissions ready`);
  return rolePermissions;
}
