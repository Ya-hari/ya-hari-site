import type { Metadata } from "next";
import { KubernetesPage } from "@/components/kubernetes-page";

export const metadata: Metadata = {
  title: "Kubernetes",
  description: "Kubernetes への愛を語るページ。",
};

export default function Page() {
  return <KubernetesPage />;
}
