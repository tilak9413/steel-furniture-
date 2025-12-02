console.log('Wrapper starting');
try {
    require('./server.js');
} catch (e) {
    console.error(e);
}
