const winston = require('winston');
const Logstash = require('winston-logstash');

const logger = winston.createLogger({
    level: 'info', 
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss:ms' }),
        winston.format.printf(info => `${info.level}: ${info.message} ${info.timestamp}`)
    ),

    transports: [
        new winston.transports.Console(),
        //     new Logstash({
        //       host: 'localhost',
        //       port: 5000,
        //     }),
    ],
});

module.exports = logger;