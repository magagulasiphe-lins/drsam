import fs from "node:fs";
import path from "node:path";
import { bundle } from "lightningcss";
import { minifySync } from "oxc-minify";
import minifyHtml from "@minify-html/node";

export default function (eleventyConfig) {
  // Watch the actual folders inside src/client
  eleventyConfig.addWatchTarget("src/client/css/");
  eleventyConfig.addWatchTarget("src/client/js/");
  // Copies "src/images" to "_site/images" (or root "images" if no input dir is set)
  eleventyConfig.addPassthroughCopy("src/clent/images/");

  // 1. Minify all HTML pages
  eleventyConfig.addTransform("htmlmin", function (content) {
    if ((this.page.outputPath || "").endsWith(".html")) {
      return minifyHtml.minify(Buffer.from(content), {
        keep_closing_tags: true,
        minify_css: true,
        minify_js: true,
      }).toString();
    }
    return content;
  });

  // 2. Bundle CSS & minify every JS file in place
  eleventyConfig.on("eleventy.after", () => {
    // Double-check whether your entry file is style.css or main.css!
    const cssEntry = "src/client/css/styles.css"; 
    if (fs.existsSync(cssEntry)) {
      fs.mkdirSync("src/client/dist/css", { recursive: true });

      console.log("Working directory:", process.cwd());
      console.log("CSS entry:", path.resolve(cssEntry));
      console.log("CSS exists:", fs.existsSync(cssEntry));
      console.log("CSS contents:\n", fs.readFileSync(cssEntry, "utf8"));

      const cssResult = bundle({
        filename: cssEntry,
        minify: true,
      });
      fs.writeFileSync("src/client/dist/css/styles.css", cssResult.code);
    } else {
      console.warn(`⚠️ CSS entry not found at: ${cssEntry}`);
    }

    // Find all .js files inside src/client/js and minify each to src/client/dist/js/
    if (fs.existsSync("src/client/js")) {
      const jsFiles = fs.globSync("src/client/js/**/*.js");
      for (const file of jsFiles) {
        // Strip "src/client" so it outputs to "src/client/dist/js/..."
        const relPath = path.relative("src/client", file);
        const outPath = path.join("src/client/dist", relPath);
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        const source = fs.readFileSync(file, "utf8");
        const result = minifySync(path.basename(file), source);
        fs.writeFileSync(outPath, result.code);
      }
    }
  });
}

export const config = {
  dir: {
    input: "src/client",       // Where templates live
    includes: "_includes",     // Looks inside src/client/_includes/base.njk
    output: "src/client/dist", // Where it saves ready-to-serve files
  },
};
