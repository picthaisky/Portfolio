import type { Localized } from "./types";

export interface Stat {
  id: string;
  value: string;
  label: Localized;
}

/**
 * Measured from the repository analysis of 119 repositories (Dec 2026); trivial/empty repositories excluded.
 * Re-run the analysis before changing these numbers.
 */
export const portfolioStats: Stat[] = [
  { id: "systems", value: "100", label: { en: "Systems & services analysed in my repositories", th: "ระบบและบริการใน repository ที่วิเคราะห์" } },
  { id: "commits", value: "16,000+", label: { en: "Commits across those projects", th: "Commit รวมในโปรเจกต์เหล่านั้น" } },
  { id: "pipelines", value: "80", label: { en: "Projects with automated CI/CD", th: "โปรเจกต์ที่มี CI/CD อัตโนมัติ" } },
  { id: "devsecops", value: "35", label: { en: "Pipelines with SonarQube / Trivy / Gitleaks gates", th: "Pipeline ที่มีด่าน SonarQube / Trivy / Gitleaks" } },
  { id: "sap", value: "19", label: { en: "Systems integrated with SAP / ERP", th: "ระบบที่เชื่อมต่อ SAP / ERP" } },
  { id: "team", value: "30+", label: { en: "Engineers collaborated with", th: "วิศวกรที่ร่วมงานด้วย" } },
];
