import { Pi } from "@pinetwork-js/sdk";

export const pi = new Pi({
  apiKey: process.env.PIAPIKEY,
  apiSecret: process.env.PIAPISECRET,
});