process.stdout.write(require('fs').readFileSync(0).map(x=>x^((x-65&223)<26)*32))
