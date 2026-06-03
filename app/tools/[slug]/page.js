export default async function ToolPage({ params }) {

  const { slug } = await params;

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-6 capitalize">

          {slug.replaceAll("-", " ")}

        </h1>

        <p className="text-slate-400 text-lg">

          Professional online tool powered by Trivora.

        </p>

      </div>

    </main>
  );
}