import type { Localized } from "./types";

export interface Stat {
  id: string;
  value: string;
  label: Localized;
}

/**
 * Measured from the repository analysis (Dec 2026): 122 repositories reviewed, 109 analysed in depth; trivial,
 * forked and empty repositories excluded, and duplicates/variants of one system counted once. Values are rounded
 * down. Re-run the analysis before changing these numbers.
 */
export const portfolioStats: Stat[] = [
  { id: "systems", value: "102", label: { en: "Systems & services analysed in my repositories", th: "ระบบและบริการใน repository ที่วิเคราะห์" } },
  { id: "commits", value: "16,500+", label: { en: "Commits across those projects", th: "Commit รวมในโปรเจกต์เหล่านั้น" } },
  { id: "pipelines", value: "82", label: { en: "Projects with automated CI/CD", th: "โปรเจกต์ที่มี CI/CD อัตโนมัติ" } },
  { id: "devsecops", value: "37", label: { en: "Pipelines with code-quality / security-scan gates", th: "Pipeline ที่มีด่านตรวจคุณภาพโค้ดและสแกนความปลอดภัย" } },
  { id: "sap", value: "19", label: { en: "Systems integrated with SAP / ERP", th: "ระบบที่เชื่อมต่อ SAP / ERP" } },
  { id: "team", value: "30+", label: { en: "Engineers collaborated with", th: "วิศวกรที่ร่วมงานด้วย" } },
];
