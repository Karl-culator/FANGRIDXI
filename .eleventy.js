const pluginRss = require("@11ty/eleventy-plugin-rss");

module.exports = function(eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss);
  // Copy admin (Netlify CMS) and assets through to the output
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy({"src/assets": "assets"});

  // Small date filters for Nunjucks templates
  eleventyConfig.addFilter("readableDate", function(dateObj) {
    if(!dateObj) return "";
    try {
      return new Date(dateObj).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) { return String(dateObj); }
  });

  eleventyConfig.addFilter("isoDate", function(dateObj) {
    if(!dateObj) return "";
    try { return new Date(dateObj).toISOString().split('T')[0]; } catch (e) { return String(dateObj); }
  });

  // RFC-2822 (HTTP/RSS friendly) date
  eleventyConfig.addFilter("rfc2822", function(dateObj) {
    if(!dateObj) return "";
    try { return new Date(dateObj).toUTCString(); } catch (e) { return String(dateObj); }
  });

  // Build a list of all tags used on the site
  eleventyConfig.addCollection("tagList", function(collectionApi) {
    let tagSet = new Set();
    collectionApi.getAll().forEach(item => {
      if(!item.data.tags) return;
      let tags = Array.isArray(item.data.tags) ? item.data.tags : [item.data.tags];
      tags.forEach(t => tagSet.add(t));
    });
    return [...tagSet].sort();
  });

  // Return posts filtered by a tag
  eleventyConfig.addFilter("postsByTag", function(posts, tag) {
    if(!posts || !tag) return [];
    return posts.filter(p => p.data.tags && (Array.isArray(p.data.tags) ? p.data.tags.includes(tag) : p.data.tags === tag));
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "layouts",
      data: "_data"
    }
  };
};
