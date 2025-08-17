import { db } from "@/db";
import { blogsTable } from "@/db/schema";
import { clerkClient } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

type Params = {
  subdomain: string;
};

export default async function SubdomainPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { subdomain } = await params;
  const client = await clerkClient();
  const org = await client.organizations.getOrganization({ slug: subdomain });

  const orgID = org.id;
  const blogs = await db
    .select()
    .from(blogsTable)
    .where(eq(blogsTable.orgId, orgID));

  return (
    <div className="p-10">
      {blogs.map((blog) => (
        <div>
          <h3 className="text-2xl font-bold">{blog.title}</h3>
          <p>{blog.body}</p>
        </div>
      ))}
    </div>
  );
}
