import type { Metadata } from "next";
import { ArchiveView } from "@/components/ArchiveView";

export const metadata: Metadata = {
  title: "Private Project Archive | FADY AMIN Construction & Finishing",
  description:
    "Browse the complete archive of FADY AMIN's 15 executed residential, interior finishing, and subcontracting commissions across Egypt.",
};

export default function ArchivePage() {
  return <ArchiveView />;
}
