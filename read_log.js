const fs = require('fs');
try {
    const data = fs.readFileSync('d:/still/server_error.log', 'utf8');
    console.log(data);
} catch (err) {
    console.error(err);
}
