
"use client";
export const dynamic = "force-dynamic";
import { useEffect, useState } from "react";

import { personalData } from "@/utils/data/personal-data";
import ClientSections from "./ClientSections";

export default function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    async function getData() {
      const res = await fetch(`https://dev.to/api/articles?username=${personalData.devUsername}`);
      if (!res.ok) return;
      const data = await res.json();
      const filtered = data.filter((item) => item?.cover_image).sort(() => Math.random() - 0.5);
      setBlogs(filtered);
    }
    getData();
  }, []);

  return (
    <div suppressHydrationWarning>
      <ClientSections />
    </div>
  );
}