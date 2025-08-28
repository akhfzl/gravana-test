import { HomePageSmartIDApp, LoginPageSmartIDApp, optionsFile as stressOptions } from "./stress-test.js";

export const stress = {
  default: HomePageSmartIDApp,
  scenarios: {
    HomePageSmartIDApp,
    LoginPageSmartIDApp,
  },
  options: stressOptions,
};

export const smoke = {};
export const soak = {};
export const load = {};
