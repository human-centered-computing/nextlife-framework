const fs = require("fs");
const zlib = require("zlib");

const dashboardRoot = "/usr/share/opensearch-dashboards";

function pluginPublicDirectories(pluginRoot) {
  if (!fs.existsSync(pluginRoot)) {
    return [];
  }

  return fs
    .readdirSync(pluginRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => `${pluginRoot}/${entry.name}/target/public`)
    .filter((directory) => fs.existsSync(directory));
}

const searchRoots = [
  `${dashboardRoot}/src/core/target/public`,
  ...pluginPublicDirectories(`${dashboardRoot}/src/plugins`),
  ...pluginPublicDirectories(`${dashboardRoot}/plugins`),
];

let replacementCount = 0;
let changedFileCount = 0;

const brandingReplacements = [
  ["OpenSearch Dashboards", "NextSearch Dashboards"],
  ["OpenSearch Plugins", "NextSearch Plugins"],
];

function findJavaScriptBundles(directory) {
  if (!fs.existsSync(directory)) {
    return [];
  }

  const bundles = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = `${directory}/${entry.name}`;
    if (entry.isDirectory()) {
      bundles.push(...findJavaScriptBundles(entryPath));
    } else if (entry.name.endsWith(".js") && !entry.name.endsWith(".map.js")) {
      bundles.push(entryPath);
    }
  }
  return bundles;
}

for (const bundlePath of searchRoots.flatMap(findJavaScriptBundles)) {
  const original = fs.readFileSync(bundlePath, "utf8");
  if (!brandingReplacements.some(([source]) => original.includes(source))) {
    continue;
  }

  let branded = original;
  let bundleReplacementCount = 0;

  for (const [source, target] of brandingReplacements) {
    const replacements = branded.split(source).length - 1;
    branded = branded.replaceAll(source, target);
    bundleReplacementCount += replacements;
  }

  replacementCount += bundleReplacementCount;
  changedFileCount += 1;

  fs.writeFileSync(bundlePath, branded);
  if (fs.existsSync(`${bundlePath}.gz`)) {
    fs.writeFileSync(`${bundlePath}.gz`, zlib.gzipSync(branded));
  }
  if (fs.existsSync(`${bundlePath}.br`)) {
    fs.writeFileSync(
      `${bundlePath}.br`,
      zlib.brotliCompressSync(branded, {
        params: {
          [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
        },
      }),
    );
  }
}

if (replacementCount === 0) {
  throw new Error("No OpenSearch Dashboards branding strings were found.");
}

const packagePath = `${dashboardRoot}/package.json`;
const packageMetadata = JSON.parse(fs.readFileSync(packagePath, "utf8"));
packageMetadata.build.number += 1000001;
fs.writeFileSync(packagePath, `${JSON.stringify(packageMetadata, null, 2)}\n`);

console.log(
  `Replaced ${replacementCount} branding strings in ${changedFileCount} files. ` +
    `Asset build number is ${packageMetadata.build.number}.`,
);
