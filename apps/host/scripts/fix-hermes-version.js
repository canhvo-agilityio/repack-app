const fs = require('fs');
const path = require('path');

const sdksPath = path.resolve(__dirname, '../node_modules/react-native/sdks');
const hermesPath = path.join(sdksPath, 'hermes-engine');

const hermesVersionFile = path.join(sdksPath, '.hermesversion');
const versionPropertiesFile = path.join(hermesPath, 'version.properties');

try {
  if (!fs.existsSync(sdksPath)) {
    console.warn('⚠️ can not find react-native/sdks folder');
    process.exit(0);
  }

  if (fs.existsSync(hermesVersionFile)) {
    const version = fs.readFileSync(hermesVersionFile, 'utf8').trim();
    fs.writeFileSync(versionPropertiesFile, `version=${version}\n`);
    console.log(`✅ Created ${versionPropertiesFile} (version=${version})`);
  } else {
    console.warn(`⚠️ can not find .hermesversion in ${sdksPath}`);
  }
} catch (err) {
  console.error('❌ Error when init version.properties:', err.message);
}
