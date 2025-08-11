import fs from 'fs';
import path from 'path';

const logFilePath = path.join(process.cwd(), 'app.log');

const formatLogMessage = (level: string, message: string): string => {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}]: ${message}\n`;
};

const writeLog = (level: string, content: any) => {
    let message: string;

    if (content instanceof Error) {
        message = `${content.message}\n${content.stack || ''}`;
    } else if (typeof content === 'object') {
        message = JSON.stringify(content, null, 2);
    } else {
        message = String(content);
    }

    const formattedMessage = formatLogMessage(level, message);

    fs.appendFile(logFilePath, formattedMessage, (err) => {
        if (err) {
            console.error('Failed to write to log file:', err);
            console.error('Original Log Message:', formattedMessage);
        }
    });
};

export const LoggerService = {
    info: (message: any) => writeLog('info', message),
    warn: (message: any) => writeLog('warn', message),
    error: (message: any) => writeLog('error', message),
};
