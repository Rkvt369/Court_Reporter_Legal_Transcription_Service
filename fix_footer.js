const fs = require('fs');

function fixLayout(filename) {
    let content = fs.readFileSync(filename, 'utf8');
    
    let footerIndex = content.indexOf('<footer class="footer">');
    if (footerIndex === -1) return;
    
    let ctaIndex = content.lastIndexOf('<!-- CTA Section -->');
    let processIndex = content.lastIndexOf('<!-- Our Process -->');
    
    let insertStart = -1;
    if (processIndex > footerIndex) {
        insertStart = processIndex;
    } else if (ctaIndex > footerIndex) {
        insertStart = ctaIndex;
    }
    
    if (insertStart !== -1) {
        let bodyIndex = content.lastIndexOf('</body>');
        if (bodyIndex !== -1 && bodyIndex > insertStart) {
            let sectionToMove = content.substring(insertStart, bodyIndex);
            
            content = content.substring(0, insertStart) + content.substring(bodyIndex);
            
            content = content.replace('<footer class="footer">', sectionToMove + '\n    <footer class="footer">');
            
            fs.writeFileSync(filename, content);
            console.log(filename + ' fixed');
        }
    }
}

fixLayout('about.html');
fixLayout('services.html');
fixLayout('transcription-options.html');
