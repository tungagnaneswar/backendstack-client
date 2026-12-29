import { EmailAction } from "@/features/auth/EmailAction";

export const metadata = { title: "Verify email" };

export default function Page() {
  return <EmailAction mode="verify" />;
}
