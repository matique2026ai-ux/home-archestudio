import { redirect } from "next/navigation";

// Root route: redirect to default locale
export default function RootPage() {
  redirect("/en");
}
