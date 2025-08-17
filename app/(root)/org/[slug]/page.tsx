"use client";

import React from "react";
import { Navbar } from "@/app/components/navbar";
import { useOrganization } from "@clerk/nextjs";
import { createBlog } from "./actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function OrgLandingPage() {
  const selectedOrg = useOrganization();

  const [blogTitle, setBlogTitle] = React.useState("");
  const [blogContent, setBlogContent] = React.useState("");

  const handleCreateBlog = async () => {
    if (!selectedOrg.organization?.id || !blogTitle || !blogContent) return;

    const response = await createBlog({
      title: blogTitle,
      body: blogContent,
      orgId: selectedOrg.organization.id,
    });
    console.log(response);
    setBlogTitle("");
    setBlogContent("");
  };

  return (
    <main>
      <Navbar />
      <div className="flex flex-col items-start gap-2 p-10">
        <Input
          placeholder="Title"
          value={blogTitle}
          onChange={(e) => setBlogTitle(e.target.value)}
        />
        <Textarea
          placeholder="Enter the blog content here"
          value={blogContent}
          onChange={(e) => setBlogContent(e.target.value)}
        />
        <Button onClick={handleCreateBlog}>Create Blog</Button>
      </div>
    </main>
  );
}
