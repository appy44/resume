// Builds index.html from content/ (your text) and templates/ (the layout).
//   node build.js           build once
//   node build.js --watch   rebuild every time you save a file
const fs = require("fs");
const path = require("path");
const root = __dirname;
const at = (...p) => path.join(root, ...p);

function readJson(label) {
    const file = at(...label.split("/"));
    if (!fs.existsSync(file)) return {};
    let text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
    try { return JSON.parse(text); }
    catch (e) { throw new Error(`${label} has a mistake, often a missing comma or quote.\n  ${e.message}`); }
}

const readContent = (name) => readJson(`content/${name}.json`);

// every folder in eggs/ that is switched on
function readEggs(site) {
    if (!fs.existsSync(at("eggs"))) return [];
    return fs.readdirSync(at("eggs")).filter((name) => fs.existsSync(at("eggs", name, "egg.js"))).map((name) => {
        const { enabled, ...settings } = fill(readJson(`eggs/${name}/settings.json`), site);
        return { name, enabled, settings, css: fs.existsSync(at("eggs", name, "egg.css")) };
    }).filter((egg) => egg.enabled);
}

// make text safe for HTML
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// replace {{years}}, {{name}} and other values from site.json inside any text
function fill(value, site) {
    if (typeof value === "string") return value.replace(/\{\{(\w+)\}\}/g, (all, key) => typeof site[key] === "string" ? site[key] : all);
    if (Array.isArray(value)) return value.map((v) => fill(v, site));
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, site)]));
    return value;
}

function render(name, site) {
    const file = at("templates", name + ".js");
    if (!fs.existsSync(file) && !fs.existsSync(at("content", name + ".json"))) throw new Error(`Section "${name}" is listed in content/site.json, but content/${name}.json does not exist.`);
    const template = fs.existsSync(file) ? file : at("templates", "simple.js");   // new sections use the simple layout
    delete require.cache[require.resolve(template)];
    try { return require(template)(fill(readContent(name), site), { site, esc, name, eggs: name === "easter-eggs" ? readEggs(site) : [] }); }
    catch (e) { throw new Error(/^(content|eggs)\//.test(e.message) ? e.message : `Could not build the "${name}" section. Check content/${name}.json.\n  ${e.message}`); }
}

function build() {
    const raw = readContent("site");
    const site = fill(raw, raw);
    const parts = {
        head: render("head", site),
        sections: site.sections.map((name) => render(name, site)).join("\n\n"),
        footer: render("footer", site),
        hireMe: render("hire-me", site),
        protection: render("protection", site),
        easterEggs: render("easter-eggs", site)
    };
    const page = fs.readFileSync(at("templates", "page.html"), "utf8").replace(/<!-- (head|sections|footer|hireMe|protection|easterEggs) -->/g, (_, key) => parts[key]);
    fs.writeFileSync(at("index.html"), page);   // only reached when every section is fine
    console.log(`Built index.html (${site.sections.length} sections)`);
}

function run() {
    try { build(); return true; }
    catch (e) { console.error("\nNot built. index.html was left as it was.\n" + e.message + "\n"); return false; }
}

const ok = run();
if (process.argv.includes("--watch")) {
    let timer;
    for (const dir of ["content", "templates", "eggs"]) if (fs.existsSync(at(dir))) fs.watch(at(dir), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(run, 150); });
    console.log("Watching content/, templates/ and eggs/. Press Ctrl + C to stop.");
} else if (!ok) process.exit(1);
