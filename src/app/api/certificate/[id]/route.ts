import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import { certificatesData } from "../../../../data/certificates";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const certId = resolvedParams.id;
  const cert = certificatesData.find((c) => c.id === certId);

  if (!cert) {
    return NextResponse.json({ error: "Certificate not found" }, { status: 404 });
  }

  return new Promise<Response>((resolve) => {
    try {
      const doc = new PDFDocument({ size: "A4", layout: "landscape", margin: 40 });
      const chunks: Buffer[] = [];

      doc.on("data", (chunk: Buffer) => chunks.push(chunk));
      doc.on("end", () => {
        const pdfBuffer = Buffer.concat(chunks);
        resolve(
          new Response(pdfBuffer, {
            status: 200,
            headers: {
              "Content-Type": "application/pdf",
              "Content-Disposition": `inline; filename="${cert.id}-certificate.pdf"`,
            },
          })
        );
      });

      // Background Border Design
      const width = doc.page.width;
      const height = doc.page.height;

      // Outer Decorative Border
      doc
        .rect(20, 20, width - 40, height - 40)
        .lineWidth(3)
        .strokeColor("#0d9488")
        .stroke();

      doc
        .rect(26, 26, width - 52, height - 52)
        .lineWidth(1)
        .strokeColor("#6366f1")
        .stroke();

      // Certificate Header
      doc.moveDown(1.5);
      doc
        .font("Helvetica-Bold")
        .fontSize(24)
        .fillColor("#0f172a")
        .text(cert.issuer.toUpperCase(), { align: "center" });

      doc.moveDown(0.3);
      doc
        .font("Helvetica-Bold")
        .fontSize(32)
        .fillColor("#0d9488")
        .text("CERTIFICATE OF COMPLETION", { align: "center" });

      doc.moveDown(0.8);
      doc
        .font("Helvetica")
        .fontSize(14)
        .fillColor("#475569")
        .text("This is to proudly certify that", { align: "center" });

      // Recipient Name
      doc.moveDown(0.5);
      const recipientName = cert.id === "oop-java" || cert.id === "dbms"
        ? "Anish Kishor Bezalwar (24003005)"
        : "Anish Bezalwar";

      doc
        .font("Helvetica-Bold")
        .fontSize(26)
        .fillColor("#1e1b4b")
        .text(recipientName, { align: "center" });

      doc.moveDown(0.5);
      doc
        .font("Helvetica")
        .fontSize(13)
        .fillColor("#475569")
        .text(`has successfully completed the coursework & requirements for`, { align: "center" });

      // Certificate Title
      doc.moveDown(0.4);
      doc
        .font("Helvetica-Bold")
        .fontSize(20)
        .fillColor("#0d9488")
        .text(cert.title, { align: "center" });

      doc.moveDown(0.6);
      doc
        .font("Helvetica")
        .fontSize(11)
        .fillColor("#334155")
        .text(cert.description, { align: "center", width: width - 160 });

      // Metadata Section
      doc.moveDown(1.5);
      const startY = doc.y;

      doc
        .font("Helvetica-Bold")
        .fontSize(10)
        .fillColor("#0f172a")
        .text(`Credential ID: ${cert.credentialId}`, 60, startY);

      doc
        .font("Helvetica-Bold")
        .fontSize(10)
        .fillColor("#0f172a")
        .text(`Issue Date: ${cert.issueDate}`, width - 250, startY, { align: "right" });

      // Skills / Competencies line
      doc.moveDown(1);
      doc
        .font("Helvetica-Oblique")
        .fontSize(10)
        .fillColor("#64748b")
        .text(`Validated Skills: ${cert.skillsGained.join(" • ")}`, 60, doc.y, {
          align: "center",
          width: width - 120,
        });

      // Signature line at bottom
      doc.moveDown(2);
      const sigY = height - 90;

      doc
        .moveTo(80, sigY)
        .lineTo(240, sigY)
        .lineWidth(1)
        .strokeColor("#94a3b8")
        .stroke();

      doc
        .font("Helvetica-Bold")
        .fontSize(10)
        .fillColor("#334155")
        .text("Authorized Issuer Signature", 80, sigY + 5);

      doc
        .moveTo(width - 240, sigY)
        .lineTo(width - 80, sigY)
        .lineWidth(1)
        .strokeColor("#94a3b8")
        .stroke();

      doc
        .font("Helvetica-Bold")
        .fontSize(10)
        .fillColor("#334155")
        .text("Academic Director / Authority", width - 240, sigY + 5, { align: "right" });

      doc.end();
    } catch (err) {
      resolve(NextResponse.json({ error: "Failed to generate PDF", details: String(err) }, { status: 500 }));
    }
  });
}
