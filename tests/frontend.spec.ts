import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import type { CalendarDayListResponse } from "../src/types/calendar";

function createCalendar(
  overrides: Partial<Record<number, "locked" | "ready" | "opened">> = {},
): CalendarDayListResponse {
  return Array.from({ length: 24 }, (_, index) => {
    const dayNumber = index + 1;
    return {
      dayNumber,
      status: overrides[dayNumber] ?? "locked",
    };
  });
}

async function mockCalendar(
  page: Page,
  days: CalendarDayListResponse,
) {
  await page.route("**/api/calendar", (route) =>
    route.fulfill({ status: 200, json: days }),
  );
}

async function clickCanvasDay(page: Page, dayNumber: number) {
  const canvas = page.locator(".calendar-stage--3d canvas");
  await expect(canvas).toBeVisible();
  await page.waitForFunction(() => {
    const element = document.querySelector<HTMLCanvasElement>(
      ".calendar-stage--3d canvas",
    );
    return Boolean(element && element.width > 0 && element.height > 0);
  });
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      }),
  );

  const stage = await page.locator(".calendar-stage").boundingBox();
  if (!stage) {
    throw new Error("The calendar scene is not visible.");
  }

  const index = dayNumber - 1;
  const column = index % 4;
  const row = Math.floor(index / 4);
  await page.mouse.click(
    stage.x + stage.width * (0.245 + column * 0.17),
    stage.y + stage.height * (0.3 + row * 0.105),
  );
}

test("shows the neutral Magic Link confirmation after sign-in request", async ({
  page,
}) => {
  await page.route("**/api/calendar", (route) =>
    route.fulfill({ status: 401, json: { error: "Unauthorized" } }),
  );
  await page.route("**/api/auth/request-link", (route) =>
    route.fulfill({
      status: 200,
      json: {
        message: "If the address is eligible, a sign-in link has been sent.",
      },
    }),
  );

  await page.goto("/");

  await expect(page.locator(".snowfall .snowflake")).toHaveCount(180);
  await page.getByLabel("Adres e-mail").fill("guest@example.com");
  await page.getByRole("button", { name: "Wyślij link do logowania" }).click();

  await expect(
    page.getByRole("status").filter({
      hasText: "Jeśli adres jest uprawniony, link do logowania został wysłany.",
    }),
  ).toBeVisible();
});

test("renders 24 status-driven windows after an authenticated calendar response", async ({
  page,
}) => {
  const days = createCalendar({ 1: "ready", 2: "opened" });
  await mockCalendar(page, days);

  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Kalendarz adwentowy dla Kasi" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "24 prezenty małe i duże, odkrywaj je po kolei każdego dnia kochanie",
    ),
  ).toBeVisible();
  await expect(
    page.getByText("Grudniowy czas niespodzianek"),
  ).toHaveCount(0);
  await expect(
    page.getByText("Cierpliwość też jest częścią magii."),
  ).toHaveCount(0);
  await expect(page.locator(".calendar-footnote")).toHaveCount(0);
  await expect(page.getByTestId("calendar-day")).toHaveCount(24);
  await expect(
    page.getByRole("button", { name: "Dzień 1, dostępne do otwarcia" }),
  ).toHaveAttribute("data-day-status", "ready");
  await expect(
    page.getByRole("button", { name: "Dzień 2, otwarte" }),
  ).toHaveAttribute("data-day-status", "opened");
});

test("keeps loose animals at the sides and adds snowy spruces near the calendar", async ({
  page,
}) => {
  await mockCalendar(page, createCalendar());
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/");

  const spruces = page.locator(".spruce");
  await expect(spruces).toHaveCount(4);
  await expect(page.locator(".spruce-svg")).toHaveCount(4);
  await expect(page.locator(".spruce-side--left")).toHaveCount(2);
  await expect(page.locator(".spruce-side--right")).toHaveCount(2);
  await expect(page.locator(".spruce-animal")).toHaveCount(4);

  for (const spruce of await spruces.all()) {
    await expect(spruce.locator(".spruce-animal")).toHaveCount(1);
  }
  const looseAnimals = page.locator(".loose-animal");
  await expect(looseAnimals).toHaveCount(18);
  await expect(page.locator(".loose-animal--left")).toHaveCount(9);
  await expect(page.locator(".loose-animal--right")).toHaveCount(9);

  for (const side of ["left", "right"]) {
    for (const animal of ["capybara", "bat", "opossum"]) {
      await expect(
        page.locator(`.loose-animal--${side}[data-animal="${animal}"]`),
      ).toHaveCount(3);
    }
  }

  const desktopStyle = await spruces.first().evaluate((element) => ({
    width: getComputedStyle(element).width,
    pointerEvents: getComputedStyle(element).pointerEvents,
  }));
  const animalStyle = await spruces
    .first()
    .locator(".spruce-animal")
    .evaluate((element) => {
      const style = getComputedStyle(element);
      const [originX, originY] = style.transformOrigin
        .split(" ")
        .map(parseFloat);

      return {
        animationName: style.animationName,
        width: parseFloat(style.width),
        height: parseFloat(style.height),
        originX,
        originY,
      };
    });
  expect(parseFloat(desktopStyle.width)).toBeGreaterThanOrEqual(120);
  expect(parseFloat(desktopStyle.width)).toBeLessThanOrEqual(224);
  expect(desktopStyle.pointerEvents).toBe("none");
  expect(animalStyle.animationName).toBe("animal-dance");
  expect(animalStyle.originX).toBeCloseTo(animalStyle.width / 2);
  expect(animalStyle.originY).toBeCloseTo(animalStyle.height);

  const snowfall = page.locator(".snowfall");
  await expect(snowfall.locator(".snowflake")).toHaveCount(180);
  const snowStyle = await snowfall.evaluate((element) => ({
    position: getComputedStyle(element).position,
    zIndex: getComputedStyle(element).zIndex,
    pointerEvents: getComputedStyle(element).pointerEvents,
    animationName: getComputedStyle(
      element.querySelector(".snowflake")!,
    ).animationName,
  }));
  expect(snowStyle).toEqual({
    position: "fixed",
    zIndex: "2",
    pointerEvents: "none",
    animationName: "snowfall",
  });

  const theme = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      background: styles.getPropertyValue("--background").trim(),
      foreground: styles.getPropertyValue("--foreground").trim(),
      card: styles.getPropertyValue("--cream").trim(),
    };
  });
  expect(theme).toEqual({
    background: "#f0b6f2",
    foreground: "#241126",
    card: "#fff9fd",
  });

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileStyle = await spruces.first().evaluate((element) => ({
    treeWidth: getComputedStyle(element).width,
    animalWidth: getComputedStyle(
      element.querySelector(".spruce-animal")!,
    ).width,
  }));
  expect(mobileStyle.treeWidth).toBe("64px");
  expect(mobileStyle.animalWidth).toBe("30px");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(snowfall).toBeHidden();
});

test("opens a ready day, animates its door, and reveals the protected gift", async ({
  page,
}) => {
  await mockCalendar(page, createCalendar({ 1: "ready" }));
  let releaseFirstOpenResponse: () => void = () => {};
  const firstOpenResponse = new Promise<void>((resolve) => {
    releaseFirstOpenResponse = resolve;
  });
  let openRequests = 0;
  const giftResponse = {
    dayNumber: 1,
    status: "opened",
    title: "Ciepły początek",
    description: "Chwila tylko dla Ciebie.",
    imageUrl: "/api/gifts/1/image",
    openedAt: "2026-12-01T00:00:00.000Z",
  };
  await page.route("**/api/calendar/1/open", async (route) => {
    openRequests += 1;
    if (openRequests === 1) {
      await firstOpenResponse;
    }

    await route.fulfill({
      status: 200,
      json: giftResponse,
    });
  });
  await page.route("**/api/gifts/1/image", (route) =>
    route.fulfill({
      status: 200,
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320"><rect width="240" height="320" fill="#0B1D16"/></svg>',
    }),
  );

  await page.goto("/");
  await expect(page.getByTestId("calendar-day")).toHaveCount(24);
  const readyButton = page.getByRole("button", {
    name: "Dzień 1, dostępne do otwarcia",
  });
  const openRequest = page.waitForRequest((request) =>
    request.url().endsWith("/api/calendar/1/open"),
  );
  await readyButton.dispatchEvent("click");
  await readyButton.dispatchEvent("click");
  await openRequest;
  await expect(
    page.locator('[data-calendar-day="1"] .sr-only'),
  ).toHaveText("Otwieranie okienka");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(openRequests).toBe(1);

  const firstResponseAt = Date.now();
  releaseFirstOpenResponse();

  await expect(
    page.getByRole("button", { name: "Dzień 1, otwarte" }),
  ).toHaveAttribute("data-day-status", "opened");
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(Date.now() - firstResponseAt).toBeGreaterThanOrEqual(500);
  await expect(
    page.getByRole("heading", { name: "Ciepły początek" }),
  ).toBeVisible();
  await expect(page.getByText("Chwila tylko dla Ciebie.")).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Ilustracja prezentu: Ciepły początek" }),
  ).toHaveClass(/gift-modal-image--loaded/);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  const reopenStartedAt = Date.now();
  await page
    .getByRole("button", { name: "Dzień 1, otwarte" })
    .dispatchEvent("click");
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(Date.now() - reopenStartedAt).toBeGreaterThanOrEqual(180);
  expect(openRequests).toBe(2);
});

test("locked days show a message and never call the open endpoint", async ({
  page,
}) => {
  let openRequests = 0;
  await mockCalendar(page, createCalendar());
  await page.route("**/api/calendar/**/open", async (route) => {
    openRequests += 1;
    await route.fulfill({ status: 403, json: { error: "Forbidden" } });
  });

  await page.goto("/");
  await clickCanvasDay(page, 24);

  await expect(page.getByRole("status")).toHaveText(
    "Okienko 24 otworzy się dopiero w swoim dniu grudnia.",
  );
  expect(openRequests).toBe(0);
});

test("keeps all 24 calendar buttons usable on mobile-sized screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await mockCalendar(page, createCalendar({ 1: "ready" }));

  await page.goto("/");

  await expect(page.getByTestId("calendar-day")).toHaveCount(24);
  await expect(
    page.getByRole("button", { name: "Dzień 24, zamknięte" }),
  ).toHaveCount(1);
});

test("keeps the calendar within desktop, tablet, and compact phone viewports", async ({
  page,
}) => {
  await mockCalendar(page, createCalendar({ 1: "ready" }));

  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 1440, height: 900 },
    { width: 1024, height: 768 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(viewport);
    if (viewport.width === 1920) {
      await page.goto("/");
    }

    await expect(page.getByTestId("calendar-day")).toHaveCount(24);
    if (viewport.width === 1920) {
      const stageClass = await page.locator(".calendar-stage").getAttribute("class");
      if (stageClass?.includes("calendar-stage--3d")) {
        await expect(page.locator(".calendar-day-grid")).toHaveClass(/sr-only/);
      }
    }

    const dimensions = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      documentWidth: document.documentElement.scrollWidth,
      documentHeight: document.documentElement.scrollHeight,
    }));

    expect(dimensions.documentWidth).toBeLessThanOrEqual(
      dimensions.viewportWidth,
    );
    expect(dimensions.documentHeight).toBeLessThanOrEqual(
      dimensions.viewportHeight,
    );
  }
});

test("does not open a door when the pointer gesture rotates the cabinet", async ({
  page,
}) => {
  let openRequests = 0;
  await mockCalendar(page, createCalendar({ 1: "ready" }));
  await page.route("**/api/calendar/1/open", async (route) => {
    openRequests += 1;
    await route.fulfill({ status: 403, json: { error: "Forbidden" } });
  });

  await page.goto("/");
  const stage = await page.locator(".calendar-stage").boundingBox();
  if (!stage) {
    throw new Error("The calendar scene is not visible.");
  }

  const startX = stage.x + stage.width * 0.245;
  const startY = stage.y + stage.height * 0.3;
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX + 28, startY + 10, { steps: 4 });
  await page.mouse.up();

  await page.waitForTimeout(150);
  expect(openRequests).toBe(0);
});

test("keeps the visually hidden calendar controls keyboard accessible", async ({
  page,
}) => {
  await mockCalendar(page, createCalendar());
  await page.goto("/");

  const lockedDay = page.getByRole("button", {
    name: "Dzień 24, zamknięte",
  });
  await lockedDay.focus();
  await expect(lockedDay).toBeVisible();
  await page.keyboard.press("Enter");

  await expect(page.getByRole("status")).toHaveText(
    "Okienko 24 otworzy się dopiero w swoim dniu grudnia.",
  );
});

test("logs out and returns to the sign-in form", async ({ page }) => {
  await mockCalendar(page, createCalendar({ 1: "ready" }));
  await page.route("**/api/auth/logout", (route) =>
    route.fulfill({ status: 200, json: { authenticated: false } }),
  );

  await page.goto("/");
  await page.getByRole("button", { name: "Wyloguj się" }).click();

  await expect(
    page.getByRole("heading", { name: "Otwórz drzwi do grudniowej magii" }),
  ).toBeVisible();
});

test("automatically verifies a Magic Link before returning home", async ({
  page,
}) => {
  let verifyRequests = 0;
  await page.route("**/api/auth/verify", async (route) => {
    verifyRequests += 1;
    await route.fulfill({ status: 200, json: { authenticated: true } });
  });
  await page.route("**/api/calendar", (route) =>
    route.fulfill({ status: 401, json: { error: "Unauthorized" } }),
  );

  await page.goto("/auth/verify#token=sample-magic-token");

  await expect(
    page.getByRole("heading", { name: "Link potwierdzony" }),
  ).toBeVisible();
  await expect(page.locator(".snowfall .snowflake")).toHaveCount(180);
  await expect(page).toHaveURL("/");
  expect(verifyRequests).toBe(1);
});

test("shows a clear error for a used or expired Magic Link", async ({ page }) => {
  let verificationReferer: string | undefined;
  await page.route("**/api/auth/verify", (route) =>
    {
      verificationReferer = route.request().headers().referer;
      return route.fulfill({
        status: 401,
        json: { error: "Invalid or expired sign-in link." },
      });
    },
  );

  await page.goto("/auth/verify?token=expired-token");

  await expect(
    page.getByRole("heading", { name: "Link jest nieaktualny" }),
  ).toBeVisible();
  await expect(
    page.locator(".form-message--error"),
  ).toContainText(
    "Ten link wygasł albo został już użyty.",
  );
  await expect(page).toHaveURL("/auth/verify");
  expect(verificationReferer).toBeUndefined();
});
