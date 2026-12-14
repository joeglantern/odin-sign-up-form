// What each field accepts. These checks help honest people fix mistakes.
// They are not security: a real server has to check every value again.

const MIN_PASSWORD = 12;

// People see one character where JavaScript may count two, as with many emoji.
const length = (text) => [...text].length;

const rules = {
  "first-name": (value) => (value.trim() ? "" : "Type your first name."),

  "last-name": () => "",

  email(value) {
    const address = value.trim();
    if (!address) return "Type your email address.";
    const parts = address.split("@");
    if (parts.length === 1) return "Add the @ and what comes after it.";
    if (parts.length > 2) return "Use only one @.";
    if (/\s/.test(address)) return "Take out the space.";
    if (!parts[0]) return "Add the part before the @.";
    if (!parts[1]) return "Add the part after the @.";
    const oddBefore = [...parts[0]].find((sign) => !/[\w.!#$%&'*+/=?^`{|}~-]/.test(sign));
    if (oddBefore) return `Check the “${oddBefore}” before the @.`;
    const oddAfter = [...parts[1]].find((sign) => /[^\p{L}\p{M}\p{N}.-]/u.test(sign));
    if (oddAfter) return `Check the “${oddAfter}” after the @.`;
    if (!parts[1].includes(".")) return "Add the ending, such as .com.";
    if (!/^[^.]+(\.[^.]+)+$/.test(parts[1])) return "Check the dots after the @.";
    return "";
  },

  phone(value) {
    const number = value.trim();
    if (!number) return "";
    if (/[^\d\s()+.-]/.test(number)) return "Use numbers only. Spaces, brackets and + are fine.";
    const digits = number.replace(/\D/g, "").length;
    if (digits < 7) return "That number is too short.";
    if (digits > 15) return "That number is too long.";
    return "";
  },

  password(value) {
    if (!value) return "Make up a password.";
    const count = length(value);
    if (count < MIN_PASSWORD) return `That’s ${count} ${count === 1 ? "character" : "characters"}. Use ${MIN_PASSWORD} or more.`;
    if (length(new Set(value)) < 4) return "Use at least 4 different characters.";
    return "";
  },

  confirm(value, values) {
    if (!value) return "Type the password again.";
    return value === values.password ? "" : "The two passwords don’t match. Type the same one here.";
  },
};

function check(name, values) {
  return rules[name](values[name] ?? "", values);
}

if (typeof module !== "undefined") module.exports = { check, rules };
