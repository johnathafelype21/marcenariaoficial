const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const baseUrl = process.env.MOTION_AUDIT_URL || "http://127.0.0.1:4173";
const artifactDir = path.resolve("artifacts/motion-audit");
fs.mkdirSync(artifactDir, { recursive: true });

async function nextFrames(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      }),
  );
}

async function auditViewport(browser, name, width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForTimeout(350);

  const initial = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    motionReady: document.documentElement.classList.contains("motion-ready"),
    revealCount: document.querySelectorAll(".reveal").length,
    heroShiftAtTop: getComputedStyle(document.documentElement)
      .getPropertyValue("--hero-shift")
      .trim(),
  }));

  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 180);
  });
  await nextFrames(page);
  const heroShiftAfterScroll = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--hero-shift").trim(),
  );

  const parallax = await page.evaluate(async () => {
    const gallery = document.querySelector(".intro-gallery-scroll");
    if (!gallery) return null;
    const documentTop = gallery.getBoundingClientRect().top + window.scrollY;
    const scrollDistance = Math.max(gallery.offsetHeight - window.innerHeight, 1);
    const sample = async (progress) => {
      window.scrollTo(0, documentTop + scrollDistance * progress);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const rootStyle = getComputedStyle(document.documentElement);
      return {
        parallax: rootStyle.getPropertyValue("--gallery-parallax").trim(),
        offset: rootStyle.getPropertyValue("--gallery-offset").trim(),
      };
    };
    const first = await sample(0.15);
    const second = await sample(0.85);
    return {
      first: first.parallax,
      second: second.parallax,
      delta: Math.abs(parseFloat(second.parallax) - parseFloat(first.parallax)),
      horizontalDelta: Math.abs(parseFloat(second.offset) - parseFloat(first.offset)),
    };
  });

  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = Math.max(240, Math.round(window.innerHeight * 0.7));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    for (let top = 0; top <= maxScroll; top += step) {
      window.scrollTo(0, top);
      await new Promise((resolve) => setTimeout(resolve, 65));
    }
    window.scrollTo(0, maxScroll);
    await new Promise((resolve) => setTimeout(resolve, 120));
  });
  const reveals = await page.evaluate(() => ({
    total: document.querySelectorAll(".reveal").length,
    visible: document.querySelectorAll(".reveal.is-visible").length,
  }));

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
  await page.screenshot({
    path: path.join(artifactDir, name + ".png"),
    fullPage: true,
    animations: "disabled",
  });

  const result = {
    name,
    initial,
    heroParallaxChanged: heroShiftAfterScroll !== initial.heroShiftAtTop,
    heroShiftAfterScroll,
    parallax,
    allRevealsAppear: reveals.total === reveals.visible,
    reveals,
    noHorizontalOverflow: initial.documentWidth <= initial.viewportWidth + 1,
    pageErrors: errors,
  };
  await page.close();
  return result;
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const results = [];

  results.push(await auditViewport(browser, "desktop-1440", 1440, 900));
  results.push(await auditViewport(browser, "desktop-1024", 1024, 900));
  results.push(await auditViewport(browser, "tablet-820", 820, 1180));
  results.push(await auditViewport(browser, "mobile-390", 390, 844));

  const reducedPage = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  await reducedPage.goto(baseUrl, { waitUntil: "networkidle", timeout: 45000 });
  await reducedPage.waitForTimeout(300);
  const reducedMotion = await reducedPage.evaluate(() => {
    const reveal = document.querySelector(".reveal");
    const image = document.querySelector(".intro-gallery-slide img");
    return {
      motionReduced: document.documentElement.classList.contains("motion-reduced"),
      motionReady: document.documentElement.classList.contains("motion-ready"),
      revealOpacity: reveal ? getComputedStyle(reveal).opacity : null,
      revealTransform: reveal ? getComputedStyle(reveal).transform : null,
      introTransform: image ? getComputedStyle(image).transform : null,
      heroTransform: getComputedStyle(document.querySelector(".hero-media img")).transform,
      transitionDuration: getComputedStyle(document.querySelector(".button")).transitionDuration,
    };
  });
  await reducedPage.screenshot({
    path: path.join(artifactDir, "reduced-motion.png"),
    fullPage: true,
    animations: "disabled",
  });

  await reducedPage.emulateMedia({ reducedMotion: "no-preference" });
  await reducedPage.waitForTimeout(150);
  const preferenceSwitch = await reducedPage.evaluate(() => ({
    motionReady: document.documentElement.classList.contains("motion-ready"),
    motionReduced: document.documentElement.classList.contains("motion-reduced"),
  }));

  const fallbackPage = await browser.newPage({
    viewport: { width: 1024, height: 900 },
  });
  await fallbackPage.addInitScript(() => {
    Object.defineProperty(window, "IntersectionObserver", {
      configurable: true,
      value: undefined,
    });
  });
  await fallbackPage.goto(baseUrl, {
    waitUntil: "networkidle",
    timeout: 45000,
  });
  await fallbackPage.waitForTimeout(200);
  const observerFallback = await fallbackPage.evaluate(() => ({
    motionReady: document.documentElement.classList.contains("motion-ready"),
    revealCount: document.querySelectorAll(".reveal").length,
    visibleCount: document.querySelectorAll(".reveal.is-visible").length,
  }));

  const failed = results.filter(
    (result) =>
      !result.initial.motionReady ||
      !result.heroParallaxChanged ||
      !result.parallax ||
      result.parallax.delta < 8 ||
      !result.allRevealsAppear ||
      !result.noHorizontalOverflow ||
      result.pageErrors.length > 0,
  );
  const reducedFailed =
    !reducedMotion.motionReduced ||
    reducedMotion.motionReady ||
    reducedMotion.revealOpacity !== "1" ||
    reducedMotion.revealTransform !== "none" ||
    reducedMotion.introTransform !== "none" ||
    reducedMotion.heroTransform !== "none";
  const switchFailed = !preferenceSwitch.motionReady || preferenceSwitch.motionReduced;
  const fallbackFailed = observerFallback.revealCount !== observerFallback.visibleCount;

  const report = {
    baseUrl,
    viewports: results,
    reducedMotion,
    preferenceSwitch,
    observerFallback,
    passed: failed.length === 0 && !reducedFailed && !switchFailed && !fallbackFailed,
  };
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
  if (!report.passed) process.exitCode = 1;
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
