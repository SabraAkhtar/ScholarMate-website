const fs = require('fs');

const extract = (filePath, outPath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    // Extract hrefs
    let links = [...content.matchAll(/href=["'](http[^"']+)["']/g)].map(m => m[1]);
    let uniqueLinks = [...new Set(links)];
    
    // Remove scripts and styles
    content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    content = content.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '');
    
    // Remove HTML tags
    let text = content.replace(/<[^>]+>/g, ' ');
    // Clean up whitespace
    text = text.replace(/\s+/g, ' ').trim();
    
    fs.writeFileSync(outPath, "=== TEXT ===\n" + text + "\n\n=== LINKS ===\n" + uniqueLinks.join('\n'));
}

extract('C:\\Users\\UK Institute Peshawa\\.gemini\\antigravity\\brain\\90572dfd-28f6-4d65-9967-2454e1c40b4c\\.system_generated\\steps\\153\\content.md', 'home_data.txt');
extract('C:\\Users\\UK Institute Peshawa\\.gemini\\antigravity\\brain\\90572dfd-28f6-4d65-9967-2454e1c40b4c\\.system_generated\\steps\\154\\content.md', 'services_data.txt');
extract('C:\\Users\\UK Institute Peshawa\\.gemini\\antigravity\\brain\\90572dfd-28f6-4d65-9967-2454e1c40b4c\\.system_generated\\steps\\155\\content.md', 'contact_data.txt');
