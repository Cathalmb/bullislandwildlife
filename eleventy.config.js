module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('images');

  return {
    dir: {
      input: 'src/views',
      includes: '_includes',
      output: '_site',
    },
  };
};
