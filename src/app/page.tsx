import { WeddingInvitation } from "@/components/WeddingInvitation";
import { wedding } from "@/config/wedding";

export default function Home() {
  return <WeddingInvitation config={wedding} />;
}
