// Greeter and events are generated from the Go code by `mygo generate`.
import { events, Greeter } from "./mygo";

const $ = <T extends HTMLElement>(selector: string): T => {
  const el = document.querySelector<T>(selector);
  if (!el) {
    throw new Error(`Element not found: ${selector}`);
  }
  return el;
};

$("#greet").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("#greeting").textContent = await Greeter.greet($<HTMLInputElement>("#name").value);
});

const info = await Greeter.info();
$("#info").textContent = `${info.os}/${info.arch} · ${info.goVersion}`;

events.tick.on((time) => {
  $("#clock").textContent = new Date(time).toLocaleTimeString();
});
