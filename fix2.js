const fs = require('fs');

const files = [
  'd:/Codes/RCU/src/components/StickyNote.jsx',
  'd:/Codes/RCU/src/components/Sidebar.jsx',
  'd:/Codes/RCU/src/components/Gallery.jsx',
  'd:/Codes/RCU/src/components/CalendarPanel.jsx',
  'd:/Codes/RCU/src/App.jsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\\`/g, '`');
  content = content.replace(/\\\$\{/g, '${');
  fs.writeFileSync(file, content, 'utf8');
});

console.log('Fixed files');
