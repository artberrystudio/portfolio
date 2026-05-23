const https = require('https');
const fs = require('fs');
const path = require('path');

const FB_URL = 'portfolio-19d44-default-rtdb.firebaseio.com';
const BACKUP_DIR = path.join(__dirname, 'backups');

if (!fs.existsSync(BACKUP_DIR)) fs.mkdirSync(BACKUP_DIR);

https.get('https://' + FB_URL + '/portfolio.json', res => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => {
    const date = new Date().toISOString().slice(0, 10);
    const file = path.join(BACKUP_DIR, `backup_${date}.json`);
    fs.writeFileSync(file, body);
    console.log('백업 완료:', file);

    // 30일 지난 백업 삭제
    const files = fs.readdirSync(BACKUP_DIR).filter(f => f.endsWith('.json')).sort();
    if (files.length > 30) {
      files.slice(0, files.length - 30).forEach(f => {
        fs.unlinkSync(path.join(BACKUP_DIR, f));
        console.log('오래된 백업 삭제:', f);
      });
    }
  });
}).on('error', e => console.error('백업 실패:', e.message));
