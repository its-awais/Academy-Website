import { Outlet } from "react-router-dom";
import Navbar from "@/component/Navbar";

export default function PublicLayout() {
  return (
    <div className="min-h-full">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4"><Outlet /></main>
    </div>
  );
}
