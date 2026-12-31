const fs=require('fs'),path=require('path');
fs.copyFileSync('node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-700-normal.woff2','www/fonte.woff2');
let h=fs.readFileSync('www/index.html','utf8').replace(/<link href="https:\/\/fonts\.googleapis[^>]*>/,"<style>@font-face{font-family:'Pixelify Sans';font-weight:700;src:url(fonte.woff2)}</style>");
fs.writeFileSync('www/index.html',h);
const R='android/app/src/main/res';
fs.cpSync('res',R,{recursive:true});
for(const d of fs.readdirSync(R)){const f=path.join(R,d,'splash.png');if(fs.existsSync(f))fs.copyFileSync('splash.png',f)}
fs.writeFileSync(R+'/values/ic_launcher_background.xml','<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#2468D8</color></resources>\n');
const m='android/app/src/main/AndroidManifest.xml';
let x=fs.readFileSync(m,'utf8');
if(!x.includes('screenOrientation'))x=x.replace('<activity','<activity android:screenOrientation="sensorLandscape"').replace('<application','<uses-permission android:name="android.permission.VIBRATE" />\n    <application');
fs.writeFileSync(m,x);
