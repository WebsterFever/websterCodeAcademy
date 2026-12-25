const {existsSync, copyFileSync} = require('node:fs');
if (!existsSync('.env') && !process.env.VERCEL && !process.env.RAILWAY_ENVIRONMENT) copyFileSync('.env.example','.env');
