const toIso = (value: Date | string | number | undefined) => {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  return new Date(value).toISOString();
};

export const serializeUser = (user: any) => ({
  id: String(user._id),
  name: user.name || "",
  email: user.email,
  firebase_uid: user.firebase_uid,
  role: user.role,
  createdAt: toIso(user.createdAt),
});

export const serializeProject = (project: any) => ({
  id: String(project._id),
  title: project.title,
  description: project.description,
  status: project.status,
  images: Array.isArray(project.images) ? project.images : [],
  location: project.location || "",
  authorId: project.authorId || "",
  createdAt: toIso(project.createdAt),
  updatedAt: toIso(project.updatedAt),
});

export const serializeBlog = (blog: any) => ({
  id: String(blog._id),
  title: blog.title,
  content: blog.content,
  images: Array.isArray(blog.images) ? blog.images : [],
  coverImage: blog.coverImage || blog.images?.[0] || "",
  authorId: blog.authorId || "",
  createdAt: toIso(blog.createdAt),
  updatedAt: toIso(blog.updatedAt),
});
