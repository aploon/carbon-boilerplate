import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Chemin du fichier en.json
const enFilePath = path.join(__dirname, "../../src/locales/en.json");

// Remove TypeScript-only type alias and annotation
const translations = JSON.parse(fs.readFileSync(enFilePath, "utf-8"));

function replaceTranslationsInFile(filePath) {
  let content = fs.readFileSync(filePath, "utf-8");
  content = content.replace(
    /_e\s*\(\s*['"`]([\s\S]+?)['"`]\s*(?:,\s*['"`]([\s\S]+?)['"`])?\s*\)/gs,
    (match, keyOrValue, value) => {
      if (keyOrValue && value) return match;
      const actualValue = value || keyOrValue;
      const translationKey = Object.keys(translations).reverse().find((k) => translations[k] === actualValue);
      if (translationKey) {
        return `_e(\`${translationKey}\`, \`${translations[translationKey]}\`)`;
      }
      return match;
    }
  );

  fs.writeFileSync(filePath, content, "utf-8");
}

function processFilesInDirectory(directory) {
  const files = fs.readdirSync(directory);
  files.forEach((file) => {
    const fullPath = path.join(directory, file);
    if (fs.lstatSync(fullPath).isDirectory()) {
      processFilesInDirectory(fullPath);
    } else if (
      file.endsWith(".js") ||
      file.endsWith(".ts") ||
      file.endsWith(".tsx") ||
      file.endsWith(".jsx")
    ) {
      replaceTranslationsInFile(fullPath);
    }
  });
}

const projectDir = path.resolve(__dirname, "../../src");
processFilesInDirectory(projectDir);