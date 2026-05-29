import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const currentFilePath = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFilePath);
const openApiPath = path.resolve(currentDir, '../../../docs/openapi.yaml');

const openApiDocument = YAML.parse(fs.readFileSync(openApiPath, 'utf8'));

export default openApiDocument;
