import mongoose from "mongoose";
import { getFirebaseAdminAuth } from "../config/firebaseAdmin";
import { connectMongo } from "../config/mongo";
import { optimizeCloudinaryUrl, uploadImageUrl } from "../config/cloudinary";
import { UserModel } from "../models/User";
import { ProjectModel } from "../models/Project";
import { BlogModel } from "../models/Blog";

const TEST_ADMIN_EMAIL = "urd.admin123@urdinfratech.com";
const TEST_ADMIN_PASSWORD = "urd@123";
const TEST_ADMIN_NAME = "URD Test Admin";

const uploadSeedImages = async (sources: string[]) => {
  const uploads = await Promise.all(
    sources.map(async (source) => {
      const url = await uploadImageUrl(source);
      return optimizeCloudinaryUrl(url);
    }),
  );

  return uploads.filter(Boolean);
};

const ensureFirebaseAdminUser = async () => {
  const auth = getFirebaseAdminAuth();

  try {
    const existing = await auth.getUserByEmail(TEST_ADMIN_EMAIL);
    return existing.uid;
  } catch (error) {
    const code = (error as { code?: string })?.code || "";
    if (code !== "auth/user-not-found") {
      throw error;
    }
  }

  const created = await getFirebaseAdminAuth().createUser({
    email: TEST_ADMIN_EMAIL,
    password: TEST_ADMIN_PASSWORD,
    displayName: TEST_ADMIN_NAME,
    emailVerified: true,
  });

  return created.uid;
};

const upsertMongoUsers = async (adminUid: string) => {
  await UserModel.findOneAndUpdate(
    { email: TEST_ADMIN_EMAIL },
    {
      $set: {
        name: TEST_ADMIN_NAME,
        email: TEST_ADMIN_EMAIL,
        firebase_uid: adminUid,
        role: "admin",
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true, new: true },
  );

  await UserModel.findOneAndUpdate(
    { email: "demo.user@urdinfratech.com" },
    {
      $set: {
        name: "Demo User",
        email: "demo.user@urdinfratech.com",
        firebase_uid: "demo-user-seed-uid",
        role: "user",
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true, new: true },
  );
};

const upsertSeedProjects = async (adminUid: string, images: string[]) => {
  await ProjectModel.findOneAndUpdate(
    { title: "Bakrour Villa Construction" },
    {
      $set: {
        description:
          "Premium residential construction with turnkey execution, structural quality checks, and on-time delivery milestones.",
        status: "completed",
        location: "Bakrour, Gaya, Bihar",
        images: images.slice(0, 2),
        authorId: adminUid,
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true, new: true },
  );

  await ProjectModel.findOneAndUpdate(
    { title: "Township Block Development" },
    {
      $set: {
        description:
          "Ongoing multi-unit construction project focused on quality materials, systematic site supervision, and client transparency.",
        status: "ongoing",
        location: "Gaya, Bihar",
        images: images.slice(1, 3),
        authorId: adminUid,
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true, new: true },
  );
};

const upsertSeedBlogs = async (adminUid: string, images: string[]) => {
  await BlogModel.findOneAndUpdate(
    { title: "How To Plan A Construction Budget In 2026" },
    {
      $set: {
        content: `
## Construction Budget Planning Essentials

Start with scope clarity, then map costs under labor, materials, and contingencies.

### Practical Tips
- Keep 10-15% contingency for cost volatility.
- Track weekly spend against milestone targets.
- Validate contractor deliverables before stage payments.
        `.trim(),
        images: images.slice(0, 2),
        coverImage: images[0] || "",
        authorId: adminUid,
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true, new: true },
  );

  await BlogModel.findOneAndUpdate(
    { title: "Choosing The Right Material Mix For Durable Homes" },
    {
      $set: {
        content: `
## Durable Home Construction Material Mix

Material choice directly affects long-term maintenance and safety.

### Recommendations
- Use certified steel and graded cement for structural work.
- Prefer moisture-resistant finishing in high-humidity zones.
- Keep procurement quality checks documented.
        `.trim(),
        images: images.slice(1, 3),
        coverImage: images[1] || "",
        authorId: adminUid,
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true, new: true },
  );
};

const main = async () => {
  await connectMongo();
  const adminUid = await ensureFirebaseAdminUser();

  const images = await uploadSeedImages([
    "https://picsum.photos/seed/urd-project-1/1600/1000",
    "https://picsum.photos/seed/urd-project-2/1600/1000",
    "https://picsum.photos/seed/urd-project-3/1600/1000",
  ]);

  if (!images.length) {
    throw new Error("Cloudinary seed upload failed. No images uploaded.");
  }

  await upsertMongoUsers(adminUid);
  await upsertSeedProjects(adminUid, images);
  await upsertSeedBlogs(adminUid, images);

  const [users, projects, blogs] = await Promise.all([
    UserModel.countDocuments(),
    ProjectModel.countDocuments(),
    BlogModel.countDocuments(),
  ]);

  console.log("Seed complete:");
  console.log(`- Firebase admin email: ${TEST_ADMIN_EMAIL}`);
  console.log(`- Mongo users: ${users}`);
  console.log(`- Mongo projects: ${projects}`);
  console.log(`- Mongo blogs: ${blogs}`);
  console.log(`- Cloudinary images uploaded: ${images.length}`);
};

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
