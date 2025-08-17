module.exports = function(eleventyConfig) {
  /*
    eleventyConfig.addPassthroughCopy("path")
    معناها: "انسخ الملفات من المسار ده زي ما هي الى مسار البناء من غير ما اليفينتي يعالجها".
  */
 
  // نسخ الأصول الثابتة
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/assets/images");
  
  // نسخ ملفات Netlify CMS
  eleventyConfig.addPassthroughCopy("src/admin");
  
  // نسخ ملف _redirects
  eleventyConfig.addPassthroughCopy("_redirects");

  // إعدادات المجلدات
  return {
    dir: {
      input: "src",        // مجلد المصدر (فين المشروع الأساسى)
      output: "_site",     // مجلد الخرج (فين يترندر الموقع بعد build)
      includes: "_includes", // ملفات القوالب المشتركة (partials/layouts)
      data: "_data"        // ملفات الـ global data (ملفات JSON/YAML/JS للبيانات)
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
