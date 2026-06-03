import { redirect } from "next/navigation";

import clientPromise from "@/lib/mongodb";

export default async function RedirectPage({
  params,
}) {

  const { id } =
    await params;

  const client =
    await clientPromise;

  const db =
    client.db("trivora");

  const collection =
    db.collection("urls");

  const data =
    await collection.findOne({

      id,

    });

  if (data?.url) {

    redirect(data.url);

  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">

      <h1 className="text-4xl font-bold">

        Link not found

      </h1>

    </main>
  );

}