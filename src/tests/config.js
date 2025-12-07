const fs = require('fs');
const yaml = require('js-yaml');

const config = yaml.load(fs.readFileSync('./src/tests/userAccounts.yaml', 'utf-8'));

const userAccounts = config.users;

module.exports = { userAccounts };
