import { sleep, check } from "k6";

export const basicChecks = (res) => {
  return check(res, {
    "status 200": (r) => r.status === 200,
    "duration < 500ms": (r) => r.timings.duration < 500,
  });
};
