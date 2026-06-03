// app/api/contact/route.js

import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      message,
    } = body;

    /* VALIDATION */
    if (
      !name ||
      !email ||
      !message
    ) {
      return Response.json(
        {
          success: false,

          error:
            "All fields are required",
        },
        {
          status: 400,
        }
      );
    }

    /* TRANSPORTER */
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

    /* SEND EMAIL */
    await transporter.sendMail({
      from:
        process.env.SENDER_EMAIL,

      to:
        process.env.RECEIVER_EMAIL,

      replyTo: email,

      subject: `New Contact From ${name}`,

      html: `
        <div style="
          font-family:Arial,sans-serif;
          background:#f8fafc;
          padding:40px;
        ">
          
          <div style="
            max-width:600px;
            margin:auto;
            background:white;
            border-radius:20px;
            overflow:hidden;
            border:1px solid #e2e8f0;
          ">

            <!-- HEADER -->
            <div style="
              background:linear-gradient(135deg,#020617,#0f172a);
              padding:40px;
              text-align:center;
            ">

              <h1 style="
                color:white;
                margin:0;
                font-size:36px;
                font-weight:900;
              ">
                Trivora Contact
              </h1>

              <p style="
                color:#94a3b8;
                margin-top:10px;
                font-size:16px;
              ">
                New website contact message
              </p>

            </div>

            <!-- BODY -->
            <div style="padding:40px">

              <div style="margin-bottom:24px">
                <p style="
                  color:#64748b;
                  margin-bottom:8px;
                  font-size:14px;
                  font-weight:bold;
                ">
                  NAME
                </p>

                <div style="
                  background:#f1f5f9;
                  padding:16px;
                  border-radius:12px;
                  font-size:16px;
                  color:#0f172a;
                ">
                  ${name}
                </div>
              </div>

              <div style="margin-bottom:24px">
                <p style="
                  color:#64748b;
                  margin-bottom:8px;
                  font-size:14px;
                  font-weight:bold;
                ">
                  EMAIL
                </p>

                <div style="
                  background:#f1f5f9;
                  padding:16px;
                  border-radius:12px;
                  font-size:16px;
                  color:#0f172a;
                ">
                  ${email}
                </div>
              </div>

              <div>
                <p style="
                  color:#64748b;
                  margin-bottom:8px;
                  font-size:14px;
                  font-weight:bold;
                ">
                  MESSAGE
                </p>

                <div style="
                  background:#f1f5f9;
                  padding:20px;
                  border-radius:12px;
                  font-size:16px;
                  line-height:1.7;
                  color:#0f172a;
                  white-space:pre-wrap;
                ">
                  ${message}
                </div>
              </div>

            </div>

            <!-- FOOTER -->
            <div style="
              border-top:1px solid #e2e8f0;
              padding:24px 40px;
              display:flex;
              justify-content:space-between;
              align-items:center;
              color:#64748b;
              font-size:14px;
            ">

              <div>
                https://trivora.top
              </div>

              <div>
                Powered by Trivora
              </div>

            </div>

          </div>

        </div>
      `,
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        success: false,

        error:
          "Failed to send email",
      },
      {
        status: 500,
      }
    );
  }
}