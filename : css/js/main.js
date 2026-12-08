
import { initializeRouter } from "./router.js";

try {
  initializeRouter();
  console.info("MIZAN NOVA started successfully.");
} catch (error) {
  console.error("MIZAN NOVA startup failed:", error);
  alert("حدث خطأ أثناء تشغيل التطبيق. يرجى إعادة تحميل الصفحة.");
}
