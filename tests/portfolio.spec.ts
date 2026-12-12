import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("project filters distinguish engineering work from exploration", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("#work .project-card");
  await expect(cards).toHaveCount(3);
  await page
    .getByRole("button", { name: "Engineering", exact: true })
    .click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Accountability Buddy");
  await page.getByRole("button", { name: "Exploration", exact: true }).click();
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0)).toContainText("Concept Website");
  await expect(cards.nth(1)).toContainText("Example Template");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(cards).toHaveCount(3);
});

test("service disclosures work with a keyboard and only one remains expanded", async ({
  page,
}) => {
  await page.goto("/");
  const services = page.locator(".service-trigger");
  await expect(services.first()).toHaveAttribute("aria-expanded", "true");
  await services.nth(2).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.locator('.service-trigger[aria-expanded="true"]'),
  ).toHaveCount(1);
  await expect(services.nth(2)).toHaveAttribute("aria-expanded", "true");
  await expect(services.first()).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await expect(
    page.locator('.service-trigger[aria-expanded="true"]'),
  ).toHaveCount(0);
  const firstExperience = page.locator(".experience-trigger").first();
  await firstExperience.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".experience-row").first()).toHaveAttribute(
    "open",
    "",
  );
});

test("case-study transition, back navigation, related work, and external links", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page
    .getByRole("link", {
      name: "View Accountability Buddy — Backend API case study",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/\/work\/accountability-buddy$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Accountability Buddy",
  );
  await expect(page.locator("#route-curtain")).toHaveCSS("opacity", "0");
  await expect(page.getByRole("link", { name: "View GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Ricardo-9/accountability-buddy-backend",
  );
  await expect(page.locator(".engineering-highlight")).toContainText("500+");
  await expect(page.getByRole("link", { name: "Live Preview" })).toHaveCount(0);
  await page.getByRole("link", { name: "Back to work", exact: true }).click();
  await expect(page).toHaveURL("/#work");
  await expect(page.locator("#route-curtain")).toHaveCSS("opacity", "0");
  await page.getByRole("link", { name: "View All Work", exact: true }).click();
  await expect(page).toHaveURL("/work");
  await expect(page.locator(".project-card")).toHaveCount(3);
  expect(errors).toEqual([]);
});

test("all case studies load directly with real images and correct contact links", async ({
  page,
}) => {
  for (const slug of [
    "casa-liora",
    "accountability-buddy",
    "clinica-generico",
  ]) {
    const response = await page.goto(`/work/${slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect
      .poll(() =>
        page
          .locator(".case-hero-image img")
          .evaluate(
            (image: HTMLImageElement) =>
              image.complete && image.naturalWidth > 0,
          ),
      )
      .toBe(true);
    await expect(
      page.locator("#contact").getByRole("link", { name: "Contact Me" }),
    ).toHaveAttribute("href", "mailto:ricardorochaalves550@gmail.com");
    await expect(page.locator(".more-work .project-card")).toHaveCount(2);
  }
});

test("responsive compositions stay within narrow, tablet, desktop, and wide screens", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      )
      .toBe(true);
    const title = await page.locator(".hero-name").boundingBox();
    expect(title?.x).toBeGreaterThanOrEqual(0);
    expect((title?.x ?? 0) + (title?.width ?? 0)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL("/#work");
});

test("reduced motion disables opening animations and keeps the content usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-name")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".hero-portrait")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".hero-name")).toBeVisible();
  await page
    .getByRole("link", {
      name: "View Casa Liora — Aesthetics Concept Website case study",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL("/work/casa-liora");
  await expect(page.locator("#route-curtain")).toHaveCSS("opacity", "0");
});

test("homepage and case study have no automated WCAG A/AA violations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const { route, width } of [
    { route: "/", width: 1440 },
    { route: "/work/accountability-buddy", width: 1440 },
    { route: "/", width: 390 },
  ]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      // Faint background words are decorative and repeat the accessible section headings.
      .exclude(".ghost-title")
      .exclude(".experience-ghost")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map(({ id, nodes }) => ({
        id,
        nodes: nodes.map(({ target, failureSummary }) => ({
          target,
          failureSummary,
        })),
      })),
    ).toEqual([]);
  }
});

test("portrait reveals color only under the pointer and returns to grayscale on leave", async ({
  page,
}) => {
  await page.goto("/");
  const portrait = page.locator(".hero-portrait");
  await expect(portrait.locator("img").first()).toBeVisible();
  await page.evaluate(() =>
    Promise.all(
      document.getAnimations().map((animation) => animation.finished),
    ),
  );
  const box = await portrait.boundingBox();
  if (!box) throw new Error("Portrait is missing");
  const spot = {
    x: Math.round(box.width * 0.53),
    y: Math.round(box.height * 0.32),
  };
  await page.mouse.move(box.x + spot.x, box.y + spot.y);
  await expect(portrait.locator(".portrait-color")).toHaveCSS("opacity", "1");
  const screenshot = await portrait.screenshot();
  const pixels = await page.evaluate(
    async ({ png, spot }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0);
      const data = context.getImageData(0, 0, image.width, image.height).data;
      let inside = 0,
        outside = 0;
      for (let y = 0; y < image.height; y++)
        for (let x = 0; x < image.width; x++) {
          const i = (y * image.width + x) * 4;
          const chroma =
            Math.max(data[i], data[i + 1], data[i + 2]) -
            Math.min(data[i], data[i + 1], data[i + 2]);
          if (chroma > 12) {
            if (Math.hypot(x - spot.x, y - spot.y) > 125) outside++;
            else inside++;
          }
        }
      return { inside, outside };
    },
    { png: screenshot.toString("base64"), spot },
  );
  expect(pixels.inside).toBeGreaterThan(1000);
  expect(pixels.outside).toBe(0);
  await page.mouse.move(20, 20);
  await expect(portrait.locator(".portrait-color")).toHaveCSS("opacity", "0");
});

test("extension attributes on body are tolerated without hiding descendant hydration errors", async ({
  page,
}) => {
  for (const injectDescendantMismatch of [false, true]) {
    const hydrationErrors: string[] = [];
    const record = (message: import("@playwright/test").ConsoleMessage) => {
      if (/hydrat|server rendered HTML/i.test(message.text()))
        hydrationErrors.push(message.text());
    };
    page.on("console", record);
    await page.route("http://localhost:3000/", async (route) => {
      const response = await route.fetch();
      let html = (await response.text()).replace(
        "<body",
        '<body data-new-gr-c-s-check-loaded="9.100.0" data-gr-ext-installed=""',
      );
      if (injectDescendantMismatch)
        html = html.replace(
          'class="hero-intro"',
          'class="hero-intro" data-unexpected-descendant="true"',
        );
      await route.fulfill({ response, body: html });
    });
    await page.goto("/");
    // A working client interaction establishes that hydration completed.
    await page
      .getByRole("button", { name: "Engineering", exact: true })
      .click();
    await expect(page.locator("#work .project-card")).toHaveCount(1);
    await expect(page.locator("body")).toHaveAttribute(
      "data-gr-ext-installed",
      "",
    );
    if (injectDescendantMismatch)
      expect(hydrationErrors.length).toBeGreaterThan(0);
    else expect(hydrationErrors).toEqual([]);
    page.off("console", record);
    await page.unrouteAll();
  }
});
