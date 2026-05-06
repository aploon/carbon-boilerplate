import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Chemin du fichier fr.json
const frFilePath = path.join(__dirname, "../../src/locales/fr.json");
const translations = JSON.parse(fs.readFileSync(frFilePath, "utf-8"));

function replaceTranslationsInFile(filePath) {
  let content = fs.readFileSync(filePath, "utf-8");

  content = content.replace(
    /_e\s*\(\s*['"`]([\s\S]+?)['"`]\s*(?:,\s*['"`]([\s\S]+?)['"`])?\s*\)/gs,
    (match, keyOrValue, value) => {
      const actualKey = keyOrValue;
      const translationValue = translations[actualKey];
      if (translationValue) {
        if (translationValue.includes("\n")) {
          return `_e(\`${translationValue}\`)`;
        } else {
          return `_e("${translationValue}")`;
        }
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