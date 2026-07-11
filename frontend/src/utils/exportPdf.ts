import jsPDF from "jspdf";
import type { BusinessResponse } from "../types/business";

export function exportBusinessPDF(result: BusinessResponse) {

  const doc = new jsPDF();

  let y = 20;

  const pageHeight = 280;

  doc.setFontSize(22);
  doc.text("Datapoch AI Business OS", 20, y);

  y += 12;

  doc.setFontSize(14);
  doc.text("AI Generated Business Report", 20, y);

  y += 15;

  const sections = [

    ["📄 Business Plan", result.business_plan],

    ["🌐 Landing Page", result.landing_page],

    ["📈 Marketing Strategy", result.marketing_plan],

    ["📱 Social Media Posts", result.social_posts],

    ["📧 Email Campaign", result.email_campaign],

    ["💼 Investor Pitch Deck", result.pitch_deck],

  ];

  sections.forEach(([title, body]) => {

    if (y > pageHeight) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(16);
    doc.setTextColor(0, 102, 204);
    doc.text(title, 20, y);

    y += 8;

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);

    const lines = doc.splitTextToSize(String(body), 170);

    doc.text(lines, 20, y);

    y += lines.length * 6 + 12;

  });

  doc.save("Datapoch-Business-Report.pdf");

}