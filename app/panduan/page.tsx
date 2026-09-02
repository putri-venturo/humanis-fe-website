import { redirect } from "next/navigation";
import { PANDUAN_FLAT } from "@/lib/panduan/nav";

export default function PanduanIndexPage() {
  redirect(`/panduan/${PANDUAN_FLAT[0].slug}`);
}
