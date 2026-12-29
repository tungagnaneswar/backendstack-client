import { AccountForm } from "@/features/auth/AccountForm";

export const metadata = { title: "Sign in" };

export default function Page() {
  return <AccountForm mode="login" />;
}
