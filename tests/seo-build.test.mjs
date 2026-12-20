// Run after next build. Pass EXPECTED_SITE_URL for a configured production build.
import { test } from "node:test";
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = ".next/server/app";
const read = path => readFileSync(join(dir, path), "utf8");
const origin = process.env.EXPECTED_SITE_URL;
const paths = new Map();
for (const file of globSync("**/*.html", { cwd: dir })) {
  if (file.startsWith("_") || file.includes("[")) continue;
  const status = JSON.parse(read(file.replace(/\.html$/, ".meta"))).status;
  if (status >= 300) continue;
  paths.set("/" + file.replaceAll("\\", "/").replace(/(?:index)?\.html$/, ""), read(file));
}

test("built pages have unique metadata, one H1, valid structured data and internal links", () => {
  const titles = new Set();
  const descriptions = new Set();
  const listed = [...read("sitemap.xml.body").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.ok(paths.size >= 16);
  assert.equal([...paths.keys()].filter(p => p.startsWith("/services/")).length, 6);
  if (!origin) assert.deepEqual(listed, []);
  for (const [path, html] of paths) {
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="(.*?)"/)?.[1];
    assert.ok(title && title.replaceAll("&amp;", "&").length <= 60 && !titles.has(title), path);
    assert.ok(description && description.replaceAll("&amp;", "&").length <= 155 && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
    if (path === "/") {
      assert.ok(schema.some(s => s["@graph"]?.some(n => n["@type"] === "WebSite")));
    } else if (origin) {
      assert.ok(schema.some(s => s["@type"] === "BreadcrumbList"), path);
    }
    if (path.startsWith("/blog/")) assert.ok(schema.some(s => s["@type"] === "Article" && s.author.name && s.datePublished));
    const noindex = html.includes('name="robots" content="noindex');
    if (origin) {
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      assert.equal(new URL(canonical).href, new URL(path, origin).href);
      assert.ok(html.includes('property="og:image" content="' + origin + '/'), path);
      assert.ok(html.includes('property="og:url" content="' + canonical + '"'), path);
      assert.equal(listed.includes(new URL(path, origin).href), !noindex, path);
    } else {
      assert.ok(noindex, path);
      assert.doesNotMatch(html, /rel="canonical"|property="og:(url|image)"/);
    }
    for (const [, href] of html.matchAll(/<a\b[^>]*?href="([/#][^"]*)"/g)) {
      const link = new URL(href, "https://audit.invalid" + path);
      const destination = paths.get(link.pathname.replace(/\/$/, "") || "/");
      assert.ok(destination, path + " → " + href);
      if (link.hash) assert.ok(destination.includes('id="' + link.hash.slice(1) + '"'), href);
    }
  }
  for (const url of listed) assert.ok(paths.has(new URL(url).pathname), url);
});
