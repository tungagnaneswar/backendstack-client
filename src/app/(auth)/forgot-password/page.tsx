import { RequestLink } from "@/features/auth/RequestLink";

export const metadata = { title: "Forgot password" };

export default function Page() {
  return <RequestLink mode="reset" />;
}
