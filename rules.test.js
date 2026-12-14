const test = require("node:test");
const assert = require("node:assert/strict");
const { check } = require("./rules.js");

const good = (name, value, others = {}) => assert.equal(check(name, { ...others, [name]: value }), "", `${name}: ${value}`);
const bad = (name, value, pattern, others = {}) => assert.match(check(name, { ...others, [name]: value }), pattern, `${name}: ${value}`);

test("names accept any script, one letter and long names", () => {
  for (const name of ["Amina", "O", "Ng’ang’a", "José María", "李", "x".repeat(300)]) good("first-name", name);
  bad("first-name", "   ", /Type your first name/);
  good("last-name", "");
});

test("email says which part is wrong", () => {
  for (const address of ["a@b.co", " amina+club@mail.example.co.ke ", "o'neil@example.com"]) good("email", address);
  bad("email", "", /Type your email/);
  bad("email", "amina", /Add the @/);
  bad("email", "a@b@c.com", /only one @/);
  bad("email", "a b@c.com", /space/);
  bad("email", "@c.com", /before the @/);
  bad("email", "a@", /after the @/);
  bad("email", "a@example", /ending/);
  bad("email", "a,b@example.com", /Check the “,” before the @/);
  bad("email", "a@exa_mple.com", /Check the “_” after the @/);
  good("email", "a_b@münchen.de");
  for (const address of ["a@.com", "a@b..com", "a@b.com."]) bad("email", address, /dots/);
});

test("phone is optional and keeps the way people write it", () => {
  for (const number of ["", "0712 345 678", "+254 (712) 345-678", "020.123.4567"]) good("phone", number);
  bad("phone", "12345", /too short/);
  bad("phone", "1234567890123456", /too long/);
  bad("phone", "call me", /numbers only/);
});

test("password counts what people see and allows any character", () => {
  for (const password of ["correct horse battery", "  spaces stay  ", "🪁🌊☀️🏖️ kite day"]) good("password", password);
  bad("password", "", /Make up/);
  bad("password", "a", /That’s 1 character\. /);
  bad("password", "elevenchars", /That’s 11 characters/);
  bad("password", "aaaaaaaaaaaa", /4 different/);
  bad("password", "🪁🪁🪁🪁🪁🪁", /That’s 6 characters/);
});

test("the second password must match exactly", () => {
  good("confirm", "abc", { password: "abc" });
  bad("confirm", "abc ", /don’t match/, { password: "abc" });
  bad("confirm", "", /again/, { password: "abc" });
});
