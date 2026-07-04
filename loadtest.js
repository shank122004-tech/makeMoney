import http from "k6/http";
import { check } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 50 },
    { duration: "1m30s", target: 100 },
    { duration: "30s", target: 0 },
  ],
};

export default function () {
  const res = http.get("https://shank122004-tech.github.io/1/");

  check(res, {
    "status is 200": (r) => r.status === 200,
  });
}