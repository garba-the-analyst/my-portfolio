module.exports = function(eleventyConfig) {
  // Pass the CMS admin portal and media assets directly to the final build
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/assets");
  // Root-level icon/manifest files must be served from "/"
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/apple-touch-icon.png");
  eleventyConfig.addPassthroughCopy("src/site.webmanifest");

  return {
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk", // Forces Eleventy to read Nunjucks syntax inside HTML files
    dir: {
      input: "src",
      output: "_site"
    }
  };
};