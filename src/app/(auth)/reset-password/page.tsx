import { EmailAction } from "@/features/auth/EmailAction";

export const metadata = { title: "Reset your password" };

export default function Page() {
  return <EmailAction mode="reset" />;
}
