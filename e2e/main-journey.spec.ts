import { expect, test, type Page } from "@playwright/test";

const readBalance = async (page: Page) => {
  const label = page.getByText("Total balance", { exact: true });
  const value = label.locator("..").locator("p").first();
  const text = await value.innerText();

  return Number(text.replace(/[^0-9.]/g, ""));
};

test("demo user logs an expense and the balance follows", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: /explore the live demo/i }).click();
  await expect(page).toHaveURL(/\/dashboard/);

  await expect(page.getByText("Total balance", { exact: true })).toBeVisible();

  const before = await readBalance(page);
  expect(before).toBeGreaterThan(0);

  await page.getByRole("button", { name: "Expense", exact: true }).click();

  const dialog = page.getByRole("dialog");
  await dialog.getByPlaceholder("Enter name").fill("Playwright coffee");
  await dialog.getByPlaceholder("Enter Amount").fill("50");
  await dialog.getByRole("button", { name: "Select Category" }).click();
  await page.getByRole("button", { name: "Food", exact: true }).click();
  await dialog.getByRole("button", { name: "Now" }).click();
  await dialog.getByRole("button", { name: "Submit" }).click();

  await expect(page.getByText(/expense logged successfully/i)).toBeVisible();

  await expect.poll(() => readBalance(page)).toBe(before - 50);
});
