export default function LearnSlugPage({ params }: { params: { slug: string } }) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Learn Module</h1>
      <p className="mt-4">Currently viewing: {params.slug}</p>
    </div>
  );
}
