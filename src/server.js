require('dotenv').config();

const app = require('./app');
const dictionaryLoader = require('./config/dictionaryLoader');
const bloomFilter = require('./services/bloomFilter');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        console.log('...Starting Spell Checker Engine Initialization...');

        await dictionaryLoader.load('../../data/dictionary.csv');

        const allWords = dictionaryLoader.getDictionaryArray();
        bloomFilter.build(allWords);

        const server = app.listen(PORT, () => {
            console.log(`\n...API successfully running in ${process.env.NODE_ENV || 'development'} mode.`);
            console.log(`...Listening for requests on port ${PORT}`);
            console.log('...Spell Checker Engine Initialization Complete...http://127.0.0.1:' + PORT + '/api/v1/check');
        });

        const shutdown = () => {
            console.log('\n...SIGTERM/SIGINT received. Shutting down gracefully...');
            server.close(() => {
                console.log('...HTTP server closed. Exiting process.');
                process.exit(0);
            });
        };

        process.on('SIGTERM', shutdown);
        process.on('SIGINT', shutdown);

    } catch (error) {
        console.error('...Critical Failure during Startup Phase:', error);
        process.exit(1); 
    }
}

process.on('unhandledRejection', (err) => {
    console.error('...UNHANDLED REJECTION! Shutting down...', err.name, err.message);
    process.exit(1);
});

process.on('uncaughtException', (err) => {
    console.error('...UNCAUGHT EXCEPTION! Shutting down...', err.name, err.message);
    process.exit(1);
});

startServer();