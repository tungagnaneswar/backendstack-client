import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getSession } from "@/modules/auth/getSession";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSession();

  return (
    <>
      <Navbar user={user} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
