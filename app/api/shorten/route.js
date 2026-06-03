import { nanoid } from "nanoid";

import clientPromise from "@/lib/mongodb";

export async function POST(req) {

  try {

    const body =
      await req.json();

    const { url } = body;

    if (!url) {

      return Response.json(
        {
          error:
            "URL required",
        },
        {
          status: 400,
        }
      );

    }

    const client =
      await clientPromise;

    const db =
      client.db("trivora");

    const collection =
      db.collection("urls");

    const id =
      nanoid(6);

    await collection.insertOne({

      id,

      url,

      createdAt:
        new Date(),

    });

    return Response.json({

      shortUrl:
        `${process.env.NEXT_PUBLIC_SITE_URL}/${id}`,

    });

  } catch {

    return Response.json(
      {
        error:
          "Server error",
      },
      {
        status: 500,
      }
    );

  }

}