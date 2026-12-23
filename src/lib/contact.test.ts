// Unit-tests voor het contactmenu. Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { contact, contactMenu } from "@/content/site";
import { whatsappHref, contactOptions, isDockHiddenOn, shouldInterceptClick, returnFocusTarget } from "./contact";

test("whatsappHref: alleen cijfers en gecodeerde tekst", () => {
  assert.equal(whatsappHref("+31 6 25 47 15 28", "Hallo Lead Velocity, ik wil"), "https://wa.me/31625471528?text=Hallo%20Lead%20Velocity%2C%20ik%20wil");
});

test("contactOptions: agenda, telefoon, whatsapp in die volgorde", () => {
  const o = contactOptions(contact, contactMenu);
  assert.deepEqual(o.map((x) => x.channel), ["agenda", "telefoon", "whatsapp"]);
  assert.equal(o[0].href, contact.calendarUrl);
  assert.equal(o[0].newTab, true);
  assert.equal(o[1].href, contact.phoneHref);
  assert.equal(o[1].newTab, false);
  assert.ok(o[2].href.startsWith("https://wa.me/31625471528?text="));
  assert.equal(o[2].newTab, true);
});

test("contactOptions: zonder agenda-URL geen agenda-optie", () => {
  const o = contactOptions({ ...contact, calendarUrl: null }, contactMenu);
  assert.deepEqual(o.map((x) => x.channel), ["telefoon", "whatsapp"]);
});

test("isDockHiddenOn: formulier en bedankpagina", () => {
  assert.equal(isDockHiddenOn("/strategiegesprek"), true);
  assert.equal(isDockHiddenOn("/bedankt"), true);
  assert.equal(isDockHiddenOn("/"), false);
  assert.equal(isDockHiddenOn("/campagnes/aftersales"), false);
});

test("shouldInterceptClick: alleen een gewone linkerklik", () => {
  const plain = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false };
  assert.equal(shouldInterceptClick(plain), true);
  assert.equal(shouldInterceptClick({ ...plain, metaKey: true }), false);
  assert.equal(shouldInterceptClick({ ...plain, ctrlKey: true }), false);
  assert.equal(shouldInterceptClick({ ...plain, shiftKey: true }), false);
  assert.equal(shouldInterceptClick({ ...plain, button: 1 }), false);
});

test("contactMenu-teksten volgens de spec", () => {
  assert.equal(contactMenu.title, "Plan een gratis gesprek");
  assert.deepEqual(contactMenu.options, { agenda: "Kies direct een moment", telefoon: "Bel ons", whatsapp: "WhatsApp" });
  assert.equal(contactMenu.whatsappText, "Hallo Lead Velocity, ik wil graag een gesprek plannen over ");
});

test("returnFocusTarget: eerst de knop die het menu opende, dan de dockknop, anders de hoofdinhoud", () => {
  assert.equal(returnFocusTarget({ openerUsable: true, dockStaysVisible: false }), "opener");
  assert.equal(returnFocusTarget({ openerUsable: false, dockStaysVisible: true }), "dock");
  assert.equal(returnFocusTarget({ openerUsable: false, dockStaysVisible: false }), "main");
});
