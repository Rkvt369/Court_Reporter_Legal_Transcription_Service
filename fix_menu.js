const fs = require('fs');

const dir = '.';
const files = fs.readdirSync(dir);
const htmlFiles = files.filter(f => f.endsWith('.html'));

htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    // Regex matches the tag with or without classes (e.g. class="active")
    let newContent = content.replace(/<a href="transcription-options\.html"(.*?)>Options<\/a>/g, '<a href="transcription-options.html"$1>Packages</a>');
    
    if(newContent !== content) {
        fs.writeFileSync(file, newContent);
        console.log(`Updated ${file}`);
    }
});
