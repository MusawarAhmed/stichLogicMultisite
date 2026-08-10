const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'papers.txt');
const outputPath = path.join(__dirname, 'lib', 'current_papers.json');

const text = fs.readFileSync(inputPath, 'utf8');
const lines = text.split('\n');

const papersData = {};
let currentEntryLines = [];
let currentCourse = null;
let currentDate = "August 01, 2025";
let currentTerm = "final";

// Updated Course code pattern: allows 2 to 5 letters (e.g. CS201, MATH101, STATE301, ZOO403)
const courseRegex = /\b([A-Za-z]{2,5}\s*\d{3}[A-Za-z]?)\b/i;

function saveCurrentEntry() {
    if (currentCourse && currentEntryLines.length > 0) {
        let cleanCourse = currentCourse.replace(/\s+/g, '').toUpperCase();
        
        // Normalize common typos
        if (cleanCourse.startsWith('MATH')) cleanCourse = cleanCourse.replace('MATH', 'MTH');
        if (cleanCourse.startsWith('STATE')) cleanCourse = cleanCourse.replace('STATE', 'STA');
        if (cleanCourse.startsWith('STAT')) cleanCourse = cleanCourse.replace('STAT', 'STA');
        if (cleanCourse.startsWith('ENGG')) cleanCourse = cleanCourse.replace('ENGG', 'ENG');

        if (!papersData[cleanCourse]) {
            papersData[cleanCourse] = [];
        }
        
        const content = currentEntryLines.join('\n').trim();
        if (content) {
             papersData[cleanCourse].push({
                date: currentDate,
                term: currentTerm,
                content: content
            });
        }
    }
}

for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
        currentEntryLines.push('');
        continue;
    }
    
    // Heuristics for a new entry boundary
    const isDateLine = line.match(/Date\s*\|\s*Day/i) || line.match(/DATE:/i);
    const isSubjectLine = line.match(/Subject:/i);
    const isPaperLine = line.match(/^PAPER\s+([A-Za-z]{2,5}\s*\d{3})/i);
    
    const words = line.split(/\s+/);
    const m = line.match(courseRegex);
    
    // A short line with a course code is likely a new paper entry boundary
    const isShortCourseHeader = m && words.length <= 8 && !line.match(/Q\d|Question|mcq|ans/i);
    
    // Line starting directly with a course code
    const startsWithCourse = line.match(/^[A-Za-z]{2,5}\s*\d{3}[A-Za-z]?/i);

    const isBoundary = isDateLine || isSubjectLine || isPaperLine || isShortCourseHeader || startsWithCourse;
    
    if (isBoundary) {
        let foundCourseInHeader = null;
        if (isPaperLine) {
            foundCourseInHeader = isPaperLine[1];
        } else if (isSubjectLine) {
            const sm = line.match(/Subject:\s*.*?([A-Za-z]{2,5}\s*\d{3}[a-zA-Z]?)/i);
            if (sm) foundCourseInHeader = sm[1];
        } else if (isShortCourseHeader || startsWithCourse) {
             const sm = line.match(courseRegex);
             if (sm) foundCourseInHeader = sm[1];
        }
        
        // Save previous entry
        if (currentEntryLines.filter(l => l.trim().length > 0).length > 0) {
             saveCurrentEntry();
             currentEntryLines = [];
             
             if (foundCourseInHeader) {
                 currentCourse = foundCourseInHeader;
             } else {
                 currentCourse = null;
             }
        } else {
             if (foundCourseInHeader) {
                 currentCourse = foundCourseInHeader;
             }
        }
        
        // Extract date
        const dm = line.match(/Date.*?:\s*(.+)/i) || line.match(/^(\d{1,2}[\/\.-]\d{1,2}[\/\.-]\d{2,4})/);
        if (dm) {
            currentDate = dm[1].trim().replace(/‍/g, '').replace(/\|.*/, '').trim();
        }
    }
    
    currentEntryLines.push(line);
    
    if (!currentCourse) {
        const cm = line.match(courseRegex);
        if (cm) {
            currentCourse = cm[1];
        }
    }
}

// Save the last entry
saveCurrentEntry();

fs.writeFileSync(outputPath, JSON.stringify(papersData, null, 2));
console.log(`Parsed ${Object.keys(papersData).length} courses and saved to ${outputPath}`);
