const puppeteer = require("puppeteer-core");
const { pathToFileURL } = require("node:url");

async function main() {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
    args: process.env.GITHUB_ACTIONS === "true" ? ["--no-sandbox"] : [],
    headless: true,
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("requestfailed", request => {
      const reason = request.failure()?.errorText;
      // Chrome cancels partial requests once media metadata is available.
      if (request.resourceType() !== "media" || reason !== "net::ERR_ABORTED")
        errors.push(request.url() + " " + reason);
    });
    await page.goto(pathToFileURL("index.html").href, { waitUntil: "load" });
    await page.waitForFunction(() =>
      [...document.querySelectorAll("audio")].every(el => el.readyState >= 1 || el.error)
    );
    await page.evaluate(async seconds => {
      const root = document.querySelector("[data-composition-id]");
      const timeline = window.__timelines?.[root.dataset.compositionId];
      if (!window.gsap || !timeline || Math.abs(timeline.duration() - seconds) > 1 / 30)
        throw Error("GSAP timeline missing or duration mismatch");
      for (const el of document.querySelectorAll("audio"))
        if (el.error) throw Error(el.error.message);
      const sample = document.createElement("span");
      sample.id = "font-probe";
      sample.style.font = "39px Impact";
      sample.textContent = "КрампусЁ";
      document.body.append(sample);
      await document.fonts.ready;
      const canvas = root.querySelector("canvas");
      const frames = new Set();
      for (const fraction of [0.01, 0.34, 0.72, 0.98]) {
        timeline.seek(seconds * fraction, false);
        if (canvas) {
          const thumb = document.createElement("canvas");
          thumb.width = 54;
          thumb.height = 96;
          thumb.getContext("2d").drawImage(canvas, 0, 0, 54, 96);
          frames.add(thumb.toDataURL());
        }
      }
      if (canvas && frames.size < 2) throw Error("Canvas did not change after seeking");
    }, Number(process.argv[2]));
    const cdp = await page.createCDPSession();
    await cdp.send("DOM.enable");
    await cdp.send("CSS.enable");
    const { root } = await cdp.send("DOM.getDocument");
    const { nodeId } = await cdp.send("DOM.querySelector", {
      nodeId: root.nodeId, selector: "#font-probe",
    });
    const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
    console.log("Cyrillic fonts:", fonts);
    if (!fonts.length || fonts.some(font => font.familyName !== "Impact"))
      errors.push("Impact unavailable for Cyrillic");
    if (errors.length) throw Error(errors.join("\n"));
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
