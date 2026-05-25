#!/usr/bin/env node
/**
 * mod-helper.js
 * 
 * 모드 jar 파일의 MD5와 파일 크기를 계산해서
 * distribution.json에 넣을 모듈 JSON을 자동 생성해주는 스크립트입니다.
 * 
 * 사용법:
 *   node mod-helper.js <모드파일.jar> <모드ID> <모드이름> <GitHub Pages URL>
 * 
 * 예시:
 *   node mod-helper.js ./mods/sodium-1.21.1.jar "com.jellysquid3:sodium:1.21.1" "Sodium" "https://YOUR_ID.github.io/SuhyeonForestDist"
 */

const fs = require('fs')
const crypto = require('crypto')
const path = require('path')

const [,, jarPath, modId, modName, baseUrl] = process.argv

if (!jarPath || !modId || !modName || !baseUrl) {
    console.log('사용법: node mod-helper.js <jar파일경로> <모드ID> <모드이름> <BaseURL>')
    console.log('예시: node mod-helper.js ./mods/sodium.jar "com.example:sodium:1.0" "Sodium" "https://yourname.github.io/SuhyeonForestDist"')
    process.exit(1)
}

if (!fs.existsSync(jarPath)) {
    console.error(`파일을 찾을 수 없습니다: ${jarPath}`)
    process.exit(1)
}

const fileBuffer = fs.readFileSync(jarPath)
const md5 = crypto.createHash('md5').update(fileBuffer).digest('hex')
const size = fs.statSync(jarPath).size
const fileName = path.basename(jarPath)

const module = {
    "id": modId,
    "name": modName,
    "type": "FabricMod",
    "required": {
        "def": true
    },
    "artifact": {
        "size": size,
        "MD5": md5,
        "url": `${baseUrl}/mods/${fileName}`
    }
}

console.log('\n✅ distribution.json의 modules 배열에 아래 항목을 추가하세요:\n')
console.log(JSON.stringify(module, null, 4))
console.log('\n')
