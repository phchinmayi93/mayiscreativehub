type CoursePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CourseDetailsPage({
  params,
}: CoursePageProps) {
  const { slug } = await params;

  return (
    <main className="min-h-screen bg-[#080E1C] px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-widest text-[#35DDF5]">
          Mayi's Creative Hub
        </p>

        <h1 className="mt-5 text-4xl font-bold">
          Course Details
        </h1>

        <p className="mt-4 text-gray-400">
          Course slug: {slug}
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#171B2B] p-8">
          <p className="text-gray-300">
            Course information and enrollment details will appear here
            once the course database is connected.
          </p>
        </div>
      </div>
    </main>
  );
}
