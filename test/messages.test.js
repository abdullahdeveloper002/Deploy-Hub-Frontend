import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { LOCALES, directionOf, fromAcceptLanguage } from "@/i18n/locales";

const load = (code) => JSON.parse(readFileSync(new URL(`../messages/${code}.json`, import.meta.url), "utf8"));

function flatten(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) =>
    typeof value === "object" ? flatten(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]],
  );
}

const english = new Map(flatten(load("en")));
// {name} and {count, plural, ...}: the argument names a message needs.
const argsOf = (text) => [...new Set([...text.matchAll(/\{([A-Za-z]+)[,}]/g)].map((match) => match[1]))].sort();

test("every language has exactly the same words as English", () => {
  for (const { code } of LOCALES) {
    const own = new Map(flatten(load(code)));
    assert.deepEqual([...own.keys()].sort(), [...english.keys()].sort(), code);
  }
});

test("every translation keeps the {placeholders} of the English text", () => {
  for (const { code } of LOCALES) {
    for (const [key, text] of flatten(load(code))) {
      assert.deepEqual(argsOf(text), argsOf(english.get(key)), `${code}: ${key}`);
    }
  }
});

test("no translation is empty", () => {
  for (const { code } of LOCALES) {
    for (const [key, text] of flatten(load(code))) assert.ok(text.trim(), `${code}: ${key}`);
  }
});

test("Urdu and Arabic read right to left, Roman Urdu does not", () => {
  assert.equal(directionOf("ur"), "rtl");
  assert.equal(directionOf("ar"), "rtl");
  assert.equal(directionOf("ur-Latn"), "ltr");
  assert.equal(directionOf("en"), "ltr");
});

test("a first visit follows the browser's language list", () => {
  assert.equal(fromAcceptLanguage("fr-CA,fr;q=0.9,en;q=0.8"), "fr");
  assert.equal(fromAcceptLanguage("ur-PK,ur;q=0.9"), "ur");
  assert.equal(fromAcceptLanguage("ur-Latn"), "ur-Latn");
  assert.equal(fromAcceptLanguage("ja,ko;q=0.8"), "en");
  assert.equal(fromAcceptLanguage(""), "en");
});
