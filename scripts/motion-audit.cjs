const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const baseUrl = process.env.MOTION_AUDIT_URL || "http://127.0.0.1:4173";
const artifactDir = path.resolve("artifacts/motion-audit");
const cssSource = fs.readFileSync(path.resolve("src/styles.css"), "utf8");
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
  await page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector(".hero", { timeout: 15000 });
  await page.waitForTimeout(350);

  const brandAnimation = await page.evaluate(() => {
    const intro = document.querySelector(".brand-intro");
    const mark = document.querySelector(".brand-mark-intro .brand-mark-primary");
    return {
      introVisible: Boolean(intro),
      markAnimation: mark ? getComputedStyle(mark).animationName : null,
      markDuration: mark ? getComputedStyle(mark).animationDuration : null,
    };
  });

  const skip = page.locator(".brand-intro-skip");
  if ((await skip.count()) > 0) {
    await skip.click();
    await page.waitForTimeout(850);
  }

  const initial = await page.evaluate(() => {
    const root = document.documentElement;
    const gallery = document.querySelector(".intro-gallery-scroll");
    const track = document.querySelector(".intro-gallery-track");
    return {
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      documentWidth: root.scrollWidth,
      motionReady: root.classList.contains("motion-ready"),
      revealCount: document.querySelectorAll(".reveal").length,
      galleryHeight: gallery?.getBoundingClientRect().height ?? 0,
      gallerySlideCount: document.querySelectorAll(".intro-gallery-slide").length,
      galleryTrackDisplay: track ? getComputedStyle(track).display : null,
    };
  });

  const heroParallax = await page.evaluate(async () => {
    const root = document.documentElement;
    const sample = async (top) => {
      window.scrollTo(0, top);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const styles = getComputedStyle(root);
      return {
        heroShift: parseFloat(styles.getPropertyValue("--hero-shift")),
        scrollProgress: parseFloat(styles.getPropertyValue("--scroll-progress")),
      };
    };
    document.documentElement.style.scrollBehavior = "auto";
    const first = await sample(0);
    const second = await sample(180);
    return {
      first,
      second,
      heroShiftDelta: Math.abs(second.heroShift - first.heroShift),
      progressDelta: Math.abs(second.scrollProgress - first.scrollProgress),
    };
  });

  const galleryMotion = await page.evaluate(async () => {
    const root = document.documentElement;
    const gallery = document.querySelector(".intro-gallery-scroll");
    const track = document.querySelector(".intro-gallery-track");
    if (!gallery || !track) return null;

    const documentTop = gallery.getBoundingClientRect().top + window.scrollY;
    const scrollDistance = Math.max(gallery.offsetHeight - window.innerHeight, 1);
    const sample = async (fraction) => {
      window.scrollTo(0, documentTop + scrollDistance * fraction);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const styles = getComputedStyle(root);
      return {
        progress: parseFloat(styles.getPropertyValue("--gallery-progress")),
        offset: parseFloat(styles.getPropertyValue("--gallery-offset")),
        parallax: parseFloat(styles.getPropertyValue("--gallery-parallax")),
        transform: getComputedStyle(track).transform,
      };
    };

    const first = await sample(0.15);
    const second = await sample(0.85);
    return {
      first,
      second,
      offsetDelta: Math.abs(second.offset - first.offset),
      parallaxDelta: Math.abs(second.parallax - first.parallax),
      trackTransformChanged: first.transform !== second.transform,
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
  await page.waitForTimeout(1200);

  const reveals = await page.evaluate(() => ({
    total: document.querySelectorAll(".reveal").length,
    visible: document.querySelectorAll(".reveal.is-visible").length,
  }));
  const processTimeline = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll(".process-card"));
    const lineScales = cards.map((card) => {
      const line = card.querySelector(".process-line");
      if (!line) return 0;
      const transform = getComputedStyle(line).transform;
      return transform === "none" ? 1 : new DOMMatrixReadOnly(transform).a;
    });
    return {
      total: cards.length,
      visible: cards.filter((card) => card.classList.contains("is-visible")).length,
      lineScales,
      allLinesExpanded:
        lineScales.length === cards.length && lineScales.every((scale) => scale > 0.95),
    };
  });

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
  await page.screenshot({
    path: path.join(artifactDir, name + ".png"),
    fullPage: true,
    animations: "disabled",
  });

  const result = {
    name,
    brandAnimation,
    initial,
    heroParallax,
    galleryMotion,
    allRevealsAppear: reveals.total === reveals.visible,
    reveals,
    processTimeline,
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
  await reducedPage.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
  await reducedPage.waitForSelector(".hero", { timeout: 15000 });
  await reducedPage.waitForTimeout(300);

  const reducedMotion = await reducedPage.evaluate(() => {
    const root = document.documentElement;
    const reveal = document.querySelector(".reveal");
    const sticky = document.querySelector(".intro-gallery-sticky");
    const track = document.querySelector(".intro-gallery-track");
    const image = document.querySelector(".intro-gallery-slide img");
    const processLine = document.querySelector(".process-line");
    const processIcon = document.querySelector(".process-card-top > svg");
    const mark = document.querySelector(".brand-mark-intro .brand-mark-primary");
    const wordmark = document.querySelector(".brand-intro-wordmark");
    const scaleX = (element) => {
      if (!element) return null;
      const transform = getComputedStyle(element).transform;
      return transform === "none" ? 1 : new DOMMatrixReadOnly(transform).a;
    };
    return {
      motionReduced: root.classList.contains("motion-reduced"),
      motionReady: root.classList.contains("motion-ready"),
      revealOpacity: reveal ? getComputedStyle(reveal).opacity : null,
      revealTransform: reveal ? getComputedStyle(reveal).transform : null,
      galleryPosition: sticky ? getComputedStyle(sticky).position : null,
      trackDisplay: track ? getComputedStyle(track).display : null,
      trackTransform: track ? getComputedStyle(track).transform : null,
      imageTransform: image ? getComputedStyle(image).transform : null,
      heroTransform: getComputedStyle(document.querySelector(".hero-media img")).transform,
      processLineScale: scaleX(processLine),
      processIconTransform: processIcon ? getComputedStyle(processIcon).transform : null,
      brandMarkAnimation: mark ? getComputedStyle(mark).animationName : null,
      brandWordmarkAnimation: wordmark ? getComputedStyle(wordmark).animationName : null,
      brandWordmarkOpacity: wordmark ? getComputedStyle(wordmark).opacity : null,
      transitionDuration: getComputedStyle(document.querySelector(".button")).transitionDuration,
    };
  });

  await reducedPage.screenshot({
    path: path.join(artifactDir, "reduced-motion.png"),
    fullPage: true,
    animations: "disabled",
  });
  await reducedPage.waitForTimeout(400);
  const brandIntroRemoved = (await reducedPage.locator(".brand-intro").count()) === 0;

  const preferencePage = await browser.newPage({
    viewport: { width: 1024, height: 900 },
    reducedMotion: "no-preference",
  });
  await preferencePage.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
  await preferencePage.waitForSelector(".hero", { timeout: 15000 });
  await preferencePage.waitForTimeout(200);
  const preferenceBefore = await preferencePage.evaluate(() => ({
    motionReady: document.documentElement.classList.contains("motion-ready"),
    galleryPosition: getComputedStyle(document.querySelector(".intro-gallery-sticky")).position,
    trackDisplay: getComputedStyle(document.querySelector(".intro-gallery-track")).display,
    brandAnimation: getComputedStyle(
      document.querySelector(".brand-mark-intro .brand-mark-primary"),
    ).animationName,
  }));

  await preferencePage.emulateMedia({ reducedMotion: "reduce" });
  await preferencePage.waitForTimeout(150);
  const preferenceReduced = await preferencePage.evaluate(() => ({
    motionReduced: document.documentElement.classList.contains("motion-reduced"),
    galleryPosition: getComputedStyle(document.querySelector(".intro-gallery-sticky")).position,
    trackDisplay: getComputedStyle(document.querySelector(".intro-gallery-track")).display,
    brandAnimation: getComputedStyle(
      document.querySelector(".brand-mark-intro .brand-mark-primary"),
    ).animationName,
  }));

  await preferencePage.emulateMedia({ reducedMotion: "no-preference" });
  await preferencePage.waitForTimeout(150);
  const preferenceRestored = await preferencePage.evaluate(() => ({
    motionReady: document.documentElement.classList.contains("motion-ready"),
    motionReduced: document.documentElement.classList.contains("motion-reduced"),
    galleryPosition: getComputedStyle(document.querySelector(".intro-gallery-sticky")).position,
    trackDisplay: getComputedStyle(document.querySelector(".intro-gallery-track")).display,
    brandAnimation: getComputedStyle(
      document.querySelector(".brand-mark-intro .brand-mark-primary"),
    ).animationName,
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
  await fallbackPage.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
  await fallbackPage.waitForSelector(".hero", { timeout: 15000 });
  await fallbackPage.waitForTimeout(200);
  const observerFallback = await fallbackPage.evaluate(() => ({
    motionReady: document.documentElement.classList.contains("motion-ready"),
    revealCount: document.querySelectorAll(".reveal").length,
    visibleCount: document.querySelectorAll(".reveal.is-visible").length,
  }));

  const staticCssChecks = {
    reducedMotionQuery: cssSource.includes("@media (prefers-reduced-motion: reduce)"),
    viewportUnitFallback:
      cssSource.includes("height: 500vh; height: 500svh;") &&
      cssSource.includes("height: 100vh; height: 100svh;"),
    noGlobalImportantMotionReset:
      !cssSource.includes("animation-duration: .01ms !important") &&
      !cssSource.includes("transition-duration: .01ms !important"),
    processTimelineMotion:
      cssSource.includes(".motion-ready .process-card.is-visible .process-line") &&
      cssSource.includes(".motion-reduced .process-card .process-line"),
    brandIntroReducedMotion:
      cssSource.includes(".brand-mark-intro .brand-mark-primary") &&
      cssSource.includes("animation: none;"),
  };

  const failed = results.filter(
    (result) =>
      !result.initial.motionReady ||
      !result.brandAnimation.introVisible ||
      result.brandAnimation.markAnimation !== "ambientar-mark-draw" ||
      result.initial.gallerySlideCount !== 5 ||
      result.initial.galleryHeight < result.initial.viewportHeight * 4 ||
      result.heroParallax.heroShiftDelta < 10 ||
      result.heroParallax.progressDelta <= 0 ||
      !result.galleryMotion ||
      result.galleryMotion.offsetDelta < 20 ||
      result.galleryMotion.parallaxDelta < 10 ||
      !result.galleryMotion.trackTransformChanged ||
      !result.allRevealsAppear ||
      !result.processTimeline.allLinesExpanded ||
      !result.noHorizontalOverflow ||
      result.pageErrors.length > 0,
  );

  const reducedFailed =
    !reducedMotion.motionReduced ||
    reducedMotion.motionReady ||
    reducedMotion.revealOpacity !== "1" ||
    reducedMotion.revealTransform !== "none" ||
    reducedMotion.galleryPosition !== "relative" ||
    reducedMotion.trackDisplay !== "grid" ||
    reducedMotion.trackTransform !== "none" ||
    reducedMotion.imageTransform !== "none" ||
    reducedMotion.heroTransform !== "none" ||
    reducedMotion.processLineScale < 0.95 ||
    reducedMotion.processIconTransform !== "none" ||
    reducedMotion.brandMarkAnimation !== "none" ||
    reducedMotion.brandWordmarkAnimation !== "none" ||
    reducedMotion.brandWordmarkOpacity !== "1" ||
    !brandIntroRemoved;

  const switchFailed =
    !preferenceBefore.motionReady ||
    preferenceBefore.galleryPosition !== "sticky" ||
    preferenceBefore.trackDisplay !== "flex" ||
    preferenceBefore.brandAnimation !== "ambientar-mark-draw" ||
    !preferenceReduced.motionReduced ||
    preferenceReduced.galleryPosition !== "relative" ||
    preferenceReduced.trackDisplay !== "grid" ||
    preferenceReduced.brandAnimation !== "none" ||
    !preferenceRestored.motionReady ||
    preferenceRestored.motionReduced ||
    preferenceRestored.galleryPosition !== "sticky" ||
    preferenceRestored.trackDisplay !== "flex" ||
    preferenceRestored.brandAnimation !== "ambientar-mark-draw";

  const fallbackFailed = observerFallback.revealCount !== observerFallback.visibleCount;
  const staticCssFailed = Object.values(staticCssChecks).some((passed) => !passed);

  const report = {
    baseUrl,
    viewports: results,
    reducedMotion,
    brandIntroRemoved,
    preferenceBefore,
    preferenceReduced,
    preferenceRestored,
    observerFallback,
    staticCssChecks,
    passed:
      failed.length === 0 && !reducedFailed && !switchFailed && !fallbackFailed && !staticCssFailed,
  };

  console.log(JSON.stringify(report, null, 2));
  await browser.close();
  if (!report.passed) process.exitCode = 1;
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
