import { load, soak, smoke, stress } from "./scripts/index.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.2/index.js";

const scenario = __ENV.SCENARIO || "stress";
const scenarios = { smoke, load, stress, soak };

const startTime = new Date().toISOString();

export const handleSummary = (data) => {
  const endTime = new Date().toISOString();

  const summary = {
    trace: {
      startedAt: startTime,
      endedAt: endTime,
      durationSeconds: (new Date(endTime).getTime() - new Date(startTime).getTime()) / 1000,
    },
    metrics: {
      http_req_duration: data.metrics.http_req_duration,
      http_req_failed: data.metrics.http_req_failed,
      vus: data.metrics.vus,
      iterations: data.metrics.iterations,
    },
    thresholds: data.root_group.thresholds,
  };

  return {
    stdout: textSummary(data, { indent: " ", enableColors: true }),
    "./results/reports.json": JSON.stringify(summary, null, 2),
  };
};

export const options = scenarios[scenario].options;
export default scenarios[scenario].default;
