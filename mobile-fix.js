const { spawn } = require('child_process');
const http = require('http');

// Check if port 3000 is available
const checkPort = () => {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:3000', (res) => {
      resolve(true);
    });
    
    req.on('error', () => {
      resolve(false);
    });
    
    setTimeout(() => {
      req.destroy();
      resolve(false);
    }, 2000);
  });
};

const startApp = async () => {
  console.log('🔍 Checking if React app is running...');
  
  const isRunning = await checkPort();
  
  if (!isRunning) {
    console.log('🚀 Starting React app...');
    spawn('npm', ['start'], { stdio: 'inherit', shell: true });
    
    // Wait 10 seconds for app to start to start app command :node mobile-fix.js
    setTimeout(() => {
      console.log('📱 Starting tunnel...');
      spawn('npx', ['localtunnel', '--port', '3000'], { stdio: 'inherit', shell: true });
    }, 10000);
  } else {
    console.log('✅ React app is running! Starting tunnel...');
    spawn('npx', ['localtunnel', '--port', '3000'], { stdio: 'inherit', shell: true });
  }
};

startApp();