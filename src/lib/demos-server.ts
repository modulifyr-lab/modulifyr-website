import fs from "node:fs";
import path from "node:path";
import { DEMO_SITES, type DemoSiteWithStatus } from "@/lib/demos";

export function getDemosWithScreenshots(): DemoSiteWithStatus[] {
  return DEMO_SITES.map((demo) => {
    const filePath = path.join(process.cwd(), "public", demo.screenshotPath.replace(/^\//, ""));
    return {
      ...demo,
      hasScreenshot: fs.existsSync(filePath),
    };
  });
}
