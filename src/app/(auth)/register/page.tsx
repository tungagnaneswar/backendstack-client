import { AccountForm } from "@/features/auth/AccountForm";

export const metadata = { title: "Create an account" };

export default function Page() {
  return <AccountForm mode="register" />;
}
