// Verificação para garantir que o build correto está sendo executado
const fs = require('fs');
const path = require('path');

const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));

if (packageJson.name !== 'iphone-lp') {
  console.error('❌ ERRO: Este não é o projeto correto!');
  console.error(`   Esperado: iphone-lp`);
  console.error(`   Encontrado: ${packageJson.name}`);
  process.exit(1);
}

if (!packageJson.dependencies || !packageJson.dependencies.next) {
  console.error('❌ ERRO: Next.js não encontrado nas dependências!');
  process.exit(1);
}

console.log('✅ Projeto correto detectado: iphone-lp');
console.log('✅ Next.js encontrado nas dependências');
console.log('✅ Iniciando build do Next.js...');

