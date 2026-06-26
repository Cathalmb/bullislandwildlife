module.exports = function (eleventyConfig) {
  return {
    dir: {
      input: 'src/views',
      includes: '_includes',
      output: '.',
    },
  };
};
