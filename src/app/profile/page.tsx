import { redirect } from "next/navigation";

export default function GlobalProfilePage() {
  redirect("/dashboard/settings");
}
