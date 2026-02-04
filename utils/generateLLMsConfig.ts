import { readFile, readdir, writeFile } from 'fs/promises';
import { dirname, join } from 'path';

const OUTPUT_FILE = 'ai-docs/llms-full.txt';

async function getLlmsFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  const items = await readdir(dir, { withFileTypes: true });

  for (const item of items) {
    const res = join(dir, item.name);
    if (item.isDirectory()) {
      // Skip common non-documentation folders
      if (!['node_modules', '.git', 'dist', '.next'].includes(item.name)) {
        files.push(...(await getLlmsFiles(res)));
      }
    } else if (item.name === 'llms.txt' && dir !== '.') {
      files.push(res);
    }
  }
  return files;
}

async function mergeLlms() {
  let combinedContent = `# Consolidated Project Documentation (llms-full.txt)\n> Generated on ${new Date().toLocaleString()}\n\n`;
  const toolFiles = await getLlmsFiles('.');

  for (const file of toolFiles) {
    const content = await readFile(file, 'utf-8');
    const toolName =
      dirname(file).split('/').pop()?.toUpperCase() || 'UNKNOWN TOOL';

    combinedContent += `## Tool: ${toolName}\n${content}\n\n---\n\n`;
    console.log(`✅ Included: ${file}`);
  }

  await writeFile(OUTPUT_FILE, combinedContent);
  console.log(`\n🚀 Successfully generated ${OUTPUT_FILE}`);
}

mergeLlms().catch(console.error);
