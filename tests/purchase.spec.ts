import "dotenv/config";
import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test("User can view event", async ({ page }) => {
  test.setTimeout(60_000);

  await runSteps({
    page,
    userFlow: "Event landing page load",
    ai: {
      models: {
        stepExecution: "google/gemini-3-flash",
        utility: "google/gemini-2.5-flash",
      },
    },
    // The description commands are were you specify to passmark wjat you want done
    steps: [
      { description: "Navigate to https://www.izzy.africa/behind-events-50" },
      { description: "Wait for the event page to fully load" },
      { description: "Click on the 'Buy Ticket' button" },
    ],
    // Asserttions are for claude to examine the result based on your aforementioned descriptions
    assertions: [
      { assertion: "Events get returned with stattus code 200" },
      { assertion: "The Available Tickets section is visible" },
      { assertion: "A Buy Ticket button is visible" },
    ],
    test,
    expect,
  });
});
