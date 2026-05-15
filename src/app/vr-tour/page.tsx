import type { Metadata } from "next";
import VRTourClient from "./VRTourClient";

export const metadata: Metadata = {
  title: "VR Tour – Virtual Farm Experience",
  description:
    "Take immersive 360° virtual tours of Moldova Fruct member farms. Explore orchards and facilities across Moldova from your browser.",
};

export default function VRTourPage() {
  return <VRTourClient />;
}
