const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src/pages');
const distDir = path.join(__dirname, '../dist');
const partialsDir = path.join(__dirname, '../src/partials');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Regex to find partial includes: <!-- include: "partials/header.html" -->
    const includePattern = /<!-- include: "(.+)" -->/g;

    content = content.replace(includePattern, (match, partialPath) => {
        const fullPartialPath = path.join(__dirname, '../src', partialPath);
        if (fs.existsSync(fullPartialPath)) {
            return fs.readFileSync(fullPartialPath, 'utf8');
        } else {
            console.error(`Partial not found: ${fullPartialPath}`);
            return `<!-- Error: Partial ${partialPath} not found -->`;
        }
    });

    const fileName = path.basename(filePath);
    fs.writeFileSync(path.join(distDir, fileName), content);
    console.log(`Compiled: ${fileName}`);
}

function build() {
    console.log('Building HTML...');
    const files = fs.readdirSync(srcDir);

    files.forEach(file => {
        if (path.extname(file) === '.html') {
            processFile(path.join(srcDir, file));
        }
    });
    console.log('Build complete.');
}

build();
