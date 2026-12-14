import type { Locale } from "./types";

type Flow = [string, string, string];

// Conceptual input, processing and outcome from the public catalogue summaries.
export const catalogueFlows: Record<string, Record<Locale, Flow>> = {
  "erp-mrp-blueprint": {
    en: ["ERP modules","Order-to-cash simulation","Reference schema"],
    th: ["โมดูล ERP","จำลองคำสั่งซื้อถึงรับเงิน","โครงสร้างข้อมูลอ้างอิง"],
  },
  "iiot-machine-monitor": {
    en: ["Machine signals","OPC UA → Kafka / MQTT","Live dashboard"],
    th: ["สัญญาณเครื่องจักร","OPC UA → Kafka / MQTT","แดชบอร์ดสด"],
  },
  "raw-material-stock-planning": {
    en: ["ERP reports","Stock and demand forecast","Supply plan"],
    th: ["รายงาน ERP","คำนวณสต็อกและคาดการณ์ความต้องการ","แผนจัดหาวัตถุดิบ"],
  },
  "carbon-footprint": {
    en: ["Activity data","Carbon accounting prototype","Organisation and product footprints"],
    th: ["ข้อมูลกิจกรรม","ต้นแบบคำนวณคาร์บอน","คาร์บอนระดับองค์กรและผลิตภัณฑ์"],
  },
  "discrete-event-simulation": {
    en: ["Industrial events","Python simulation engine","Planned Three.js twin"],
    th: ["เหตุการณ์ในโรงงาน","จำลองเหตุการณ์ด้วย Python","แผนแสดงแบบจำลองด้วย Three.js"],
  },
  "imports-control-tower": {
    en: ["ERP purchase orders","Customs and arrival tracking","Receiving status"],
    th: ["ใบสั่งซื้อ ERP","ติดตามศุลกากรและการมาถึง","สถานะรับสินค้า"],
  },
  "inventory-aging": {
    en: ["SAP stock","Reverse FIFO","Age and provision estimates"],
    th: ["สต็อก SAP","คำนวณแบบ Reverse FIFO","อายุสินค้าและประมาณการสำรอง"],
  },
  "sales-force-checkin": {
    en: ["Mobile check-in","Visit and route tracking","Web reports"],
    th: ["เช็กอินผ่านมือถือ","ติดตามเส้นทางและการเยี่ยม","รายงานบนเว็บ"],
  },
  "omnichannel-oms": {
    en: ["Stores and marketplaces","Central order hub","Synced orders and stock"],
    th: ["ร้านค้าและมาร์เก็ตเพลส","ศูนย์รวมคำสั่งซื้อ","ยอดสต็อกและคำสั่งซื้อที่ตรงกัน"],
  },
  "price-confirmation": {
    en: ["Price details","Calculation and approvals","Confirmation document"],
    th: ["รายละเอียดราคา","คำนวณและอนุมัติหลายขั้น","เอกสารยืนยันราคา"],
  },
  "customer-credit": {
    en: ["Credit application","ERP customer matching","Approval decision"],
    th: ["คำขอสินเชื่อ","จับคู่ข้อมูลลูกค้า ERP","ผลอนุมัติ"],
  },
  "fire-extinguisher-inspection": {
    en: ["QR scan","Offline inspection PWA","GPS and photo evidence"],
    th: ["สแกน QR","ตรวจผ่าน PWA แบบออฟไลน์","พิกัดและภาพหลักฐาน"],
  },
  "multilingual-complaint-pwa": {
    en: ["Burmese or Khmer report","LLM translation","HR follow-up"],
    th: ["คำร้องภาษาพม่าหรือเขมร","แปลด้วย LLM","ฝ่ายบุคคลติดตาม"],
  },
  "work-permit": {
    en: ["Permits and visas","Fee and expiry tracking","Renewal alerts"],
    th: ["ใบอนุญาตและวีซ่า","ติดตามค่าธรรมเนียมและวันหมดอายุ","แจ้งเตือนต่ออายุ"],
  },
  "online-form-approvals": {
    en: ["Online forms","Approval routing","Request status"],
    th: ["แบบฟอร์มออนไลน์","ส่งตามสายอนุมัติ","สถานะคำขอ"],
  },
  "api-gateway": {
    en: ["API requests","YARP gateway","~23 backend services"],
    th: ["คำขอ API","เกตเวย์ YARP","บริการเบื้องหลังราว 23 ระบบ"],
  },
  "central-identity": {
    en: ["User sign-in","MFA and role checks","JWT for applications"],
    th: ["เข้าสู่ระบบ","ตรวจ MFA และบทบาท","JWT สำหรับแอป"],
  },
  "department-performance-hub": {
    en: ["Department targets","KPI and budget tracking","Evidence and approvals"],
    th: ["เป้าหมายฝ่าย","ติดตาม KPI และงบ","หลักฐานและเอกสารอนุมัติ"],
  },
  "pmo-meeting-actions": {
    en: ["Meeting audio","Transcription and AI minutes","Action and delay tracking"],
    th: ["เสียงประชุม","ถอดเสียงและสรุปด้วย AI","ติดตามงานและความล่าช้า"],
  },
  "organization-master": {
    en: ["Units and employees","Organisation master","Connected applications"],
    th: ["หน่วยงานและพนักงาน","ทะเบียนองค์กรกลาง","แอปที่ใช้ข้อมูลร่วมกัน"],
  },
  "canteen-rental": {
    en: ["Contracts and meters","Rental billing","PromptPay and slip checks"],
    th: ["สัญญาและมิเตอร์","คำนวณค่าเช่า","พร้อมเพย์และตรวจสลิป"],
  },
  "petty-cash": {
    en: ["Vouchers and advances","Approval via workflow","Live cash dashboard"],
    th: ["ใบสำคัญและเงินทดรอง","ตรวจอนุมัติ","แดชบอร์ดเงินสด"],
  },
  "booking": {
    en: ["Booking request","Module permission check","Reservation"],
    th: ["คำขอจอง","ตรวจสิทธิ์รายโมดูล","รายการจอง"],
  },
  "hr-contracts": {
    en: ["Employee details","Contract and salary records","Probation tracking"],
    th: ["ข้อมูลพนักงาน","ทะเบียนสัญญาและเงินเดือน","ติดตามทดลองงาน"],
  },
  "recruitment": {
    en: ["Applicant portal","HR application review","Interviews"],
    th: ["พอร์ทัลผู้สมัคร","ฝ่ายบุคคลตรวจใบสมัคร","สัมภาษณ์"],
  },
  "payroll-memo": {
    en: ["Leave and transfers","Approval workflow","Payroll corrections"],
    th: ["วันลาและการย้ายงาน","สายอนุมัติ","ปรับข้อมูลเงินเดือน"],
  },
  "capex": {
    en: ["Capital request","Multi-step approval","Asset tracking"],
    th: ["คำขอลงทุน","อนุมัติหลายขั้น","ติดตามสินทรัพย์"],
  },
  "helpdesk": {
    en: ["Support ticket","Approval and assignment","Tasks and budget requests"],
    th: ["ใบแจ้งปัญหา","อนุมัติและมอบหมาย","งานและคำของบ"],
  },
  "help-center": {
    en: ["Questions and articles","Next.js knowledge base","Answers and downloads"],
    th: ["คำถามและบทความ","คลังความรู้ Next.js","คำตอบและไฟล์"],
  },
  "sap-integration-api": {
    en: ["SAP records","SAP RFC and copy job","Warehouse data"],
    th: ["ข้อมูล SAP","SAP RFC และงานคัดลอกตามรอบ","ข้อมูลคลัง"],
  },
  "artwork-api": {
    en: ["Artwork files","Approval and RabbitMQ jobs","Prebuilt reports"],
    th: ["ไฟล์งานออกแบบ","อนุมัติและส่งงานผ่าน RabbitMQ","รายงานที่สร้างล่วงหน้า"],
  },
  "contract-documents": {
    en: ["Branch contracts","Numbering and expiry rules","Email reminders"],
    th: ["สัญญาสาขา","ออกเลขและตรวจวันหมดอายุ","อีเมลแจ้งเตือน"],
  },
  "chat-notification-hub": {
    en: ["RabbitMQ events","Go / Fiber notification hub","Web Push, email, LINE, Discord"],
    th: ["เหตุการณ์ RabbitMQ","ศูนย์แจ้งเตือน Go / Fiber","Web Push, อีเมล, LINE, Discord"],
  },
  "file-storage-gateway": {
    en: ["File UI and apps","Go storage gateway","MinIO / S3"],
    th: ["หน้าจัดการไฟล์และแอป","เกตเวย์ไฟล์ Go","MinIO / S3"],
  },
  "pdf-rendering": {
    en: ["Template and JSON","FastReport renderer","PDF document"],
    th: ["แม่แบบและ JSON","สร้างเอกสารด้วย FastReport","เอกสาร PDF"],
  },
  "project-information": {
    en: ["Projects and members","Shared project registry","Master data for teams"],
    th: ["โครงการและสมาชิก","ทะเบียนโครงการกลาง","ข้อมูลหลักสำหรับทีม"],
  },
  "nexus-agent": {
    en: ["Agent task","Plan → execute → validate → learn","Live dashboard"],
    th: ["งานของเอเจนต์","วางแผน → ทำ → ตรวจ → เรียนรู้","แดชบอร์ดสด"],
  },
  "slip-verification": {
    en: ["Web or mobile slip",".NET API and Python OCR","Verification result"],
    th: ["สลิปจากเว็บหรือมือถือ",".NET API และ Python OCR","ผลตรวจสลิป"],
  },
  "meeting-copilot": {
    en: ["Browser audio","WebSocket and speech recognition","Speakers and AI minutes"],
    th: ["เสียงจากเบราว์เซอร์","WebSocket และถอดเสียง","แยกผู้พูดและสรุปด้วย AI"],
  },
  "rag-chatbot": {
    en: ["Employee question","Department vector search","Document-based answer"],
    th: ["คำถามพนักงาน","ค้นเวกเตอร์ตามสิทธิ์ฝ่าย","คำตอบจากเอกสาร"],
  },
  "ai-document-to-excel": {
    en: ["Invoices and customs forms","OCR and GPT-4o","Structured spreadsheet"],
    th: ["ใบแจ้งหนี้และเอกสารศุลกากร","OCR และ GPT-4o","ตารางข้อมูล"],
  },
  "agentic-finance": {
    en: ["Financial statements","AI agent pilot","Evidence-backed analysis"],
    th: ["งบการเงิน","ทดลองวิเคราะห์ด้วยเอเจนต์ AI","ผลวิเคราะห์พร้อมหลักฐาน"],
  },
  "cicd-baseline": {
    en: ["GitHub","Jenkins → Harbor","Portainer / Docker"],
    th: ["GitHub","Jenkins → Harbor","Portainer / Docker"],
  },
  "erp-containerization-kit": {
    en: ["Odoo backups","Isolated restore and image build","Portainer stacks"],
    th: ["ข้อมูลสำรอง Odoo","กู้คืนแยกและสร้างอิมเมจ","ระบบบน Portainer"],
  },
  "devops-standard": {
    en: ["Architecture decisions","Jenkins and Docker templates","Operational runbooks"],
    th: ["การตัดสินใจเชิงสถาปัตยกรรม","แม่แบบ Jenkins และ Docker","คู่มือปฏิบัติงาน"],
  },
  "saas-control-plane": {
    en: ["Tenants and plans","Subscriptions, invoices and Omise","Product entitlements"],
    th: ["ผู้เช่าและแพ็กเกจ","สมาชิก ใบแจ้งหนี้ และ Omise","สิทธิ์ใช้งานผลิตภัณฑ์"],
  },
  "edtech-platform": {
    en: ["Learner portal","Gamified LMS","Career planning"],
    th: ["พอร์ทัลผู้เรียน","ระบบเรียนรู้แบบเกม","แผนอาชีพ"],
  },
  "strategy-game-backend": {
    en: ["gRPC authentication","Authoritative Go server","Prometheus and Grafana"],
    th: ["ยืนยันตัวตนผ่าน gRPC","เซิร์ฟเวอร์ Go ควบคุมสถานะ","Prometheus และ Grafana"],
  },
};
