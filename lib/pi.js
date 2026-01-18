import { Pi } from "@pinetwork-js/sdk";

if (!process.env.PIAPIKEY || !process.env.PIAPISECRET) {
  console.warn("PIAPIKEY or PIAPISECRET not set. Pi SDK may not work on server.");
}

export const pi = new Pi({
  apiKey: process.env.PIAPIKEY,
  apiSecret: process.env.PIAPISECRET,
});