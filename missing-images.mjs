import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

export function missingImages() {
  return {
    name: "missing-images",
    enforce: "pre",
    resolveId(source, importer) {
      if (!importer || !/^\.{1,2}\/.*\.(png|jpe?g|webp|avif|gif|svg)$/i.test(source)) return;
      const file = importer.split("?")[0];
      if (existsSync(resolve(dirname(file), source))) return;
      const line = readFileSync(file, "utf8").split("\n").findIndex((l) => l.includes(source)) + 1;
      throw new Error(`Missing image: ${source}\nImported in: ${file}:${line}`);
    },
  };
}