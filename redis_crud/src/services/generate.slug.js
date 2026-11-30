const slugify = require("slugify");

const generateSlug = (name, category) => {
  return slugify(`${category} ${name}`, {
    lower: true,
    strict: true,
    trim: true,
  });
};

module.exports = generateSlug;