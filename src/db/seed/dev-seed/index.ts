import { clearAll } from "../clearAll";
import { seedPermission } from "../permission.seed";
import { seedRolePermission } from "../rolePermission.seed";
import { seedRoles } from "../roles.seed";
import { seedDbClient } from "../seed-db.client";
import { seedContactSubmissions } from "./contact.seed";
import { seedUsers } from "./user.seed";

async function main() {
  console.log("🌱 Starting database seed...\n");

  const { db, dispose } = await seedDbClient();

  try {
    await clearAll(db);

    const roles = await seedRoles(db);
    const permissions = await seedPermission(db);
    const rolesAndPermissions = await seedRolePermission(
      db,
      roles,
      permissions
    );

    const users = await seedUsers(db, roles);
    const contacts = await seedContactSubmissions(db, users);

    console.log("\n📊 Seed Summary:");

    console.log(`Roles: ${roles.length}`);
    console.log(`Permissions: ${permissions.length}`);
    console.log(`Roles and Permissions: ${rolesAndPermissions.length}`);
    console.log(`Users: ${users.length}`);
    console.log(`Contact Submitters: ${contacts.submitters.length}`);
    console.log(`Contact Submissions: ${contacts.submissions}`);
    console.log(`Contact Replies: ${contacts.replies.length}`);

    console.log("\n🎉 Seed completed successfully!");
  } finally {
    await dispose();
  }
}

main()
  .then(() => {
    process.exit(0);
  })
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  });
