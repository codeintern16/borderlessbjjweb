export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/image");
  eleventyConfig.addPassthroughCopy("src/javascript");
  eleventyConfig.addPassthroughCopy("src/html");

  return {
    dir: {
      input: "src",
      output: "_site",
    },
    htmlTemplateEngine: false,
  };
}
