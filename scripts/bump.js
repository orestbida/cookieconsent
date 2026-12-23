const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Get the version number provided as argument
let version = process.argv[2];

if (!version) {
    console.error('Please provide a version number to bump.');
    process.exit(1);
}

if (version.startsWith('v')) {
    version = version.slice(1)
}

const packageJsonPath = path.join(process.cwd(), 'package.json');
const packageJson = require(packageJsonPath);

packageJson.version = version;

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 4) + '\n');

console.log(`Version bumped to ${version} in package.json successfully.`);

const readmePath = path.join(process.cwd(), 'Readme.md');
let readmeContent = fs.readFileSync(readmePath, 'utf8');

const oldVersionRegex = /\/cookieconsent\/releases\/(tag\/)?v?\d+\.\d+\.\d+/g;
readmeContent = readmeContent.replace(oldVersionRegex, `/cookieconsent/releases/tag/v${version}`);

fs.writeFileSync(readmePath, readmeContent);

console.log(`Version updated to ${version} in Readme.md successfully.`);

const oldVersionRegex2 = /cookieconsent@(v?\d+\.\d+\.\d+)/g;

/**
 * @param {string} dir
 * @returns {string[]} markdown files, without node_modules and dot folders
 */
const findMarkdownFiles = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const entryPath = path.join(dir, entry.name);

    if (entry.isDirectory())
        return entry.name === 'node_modules' || entry.name.startsWith('.') ? [] : findMarkdownFiles(entryPath);

    return entry.name.endsWith('.md') ? [entryPath] : [];
});

const docFiles = findMarkdownFiles('docs');

const changedDocFiles = [];

for (const file of docFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const newContent = content.replace(oldVersionRegex2, `cookieconsent@${version}`);

    if (newContent !== content) {
        fs.writeFileSync(file, newContent);
        changedDocFiles.push(file);
        console.log(`Version updated to ${version} in ${file} successfully.`);
    }
}

/**
 * Run rollup directly: "pnpm run" can trigger an install first, which rewrites the lockfile.
 * Only the files changed above are committed.
 */
try {
    execSync('npx rollup --config ./rollup-full.config.mjs', { stdio: 'inherit' });
    execSync('npx rollup --config ./rollup-core.config.mjs', { stdio: 'inherit' });
    fs.rmSync(path.join(process.cwd(), 'src_tmp'), { recursive: true, force: true });
    execSync(`git add package.json Readme.md dist ${changedDocFiles.join(' ')}`);
    execSync(`git commit -m "build: bump version to ${version}"`);
} catch (error) {
    console.error('Error committing changes:', error.message);
}