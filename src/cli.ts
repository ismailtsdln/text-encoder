#!/usr/bin/env node
import { Command } from 'commander';
import { toBase64, fromBase64 } from './encoders/base64.js';
import { urlEncode, urlDecode } from './encoders/url.js';
import { htmlEntityEncode, htmlEntityDecode } from './encoders/html.js';
import { toHex, fromHex } from './encoders/hex.js';
import { md5, sha1, sha256, sha512 } from './encoders/hashing.js';
import { rot13, caesar } from './encoders/ciphers.js';
import { decodeJWT } from './encoders/jwt.js';
import { defang, refang } from './encoders/ioc.js';
import { analyzeString } from './encoders/analysis.js';
import { toBinary, fromBinary } from './encoders/binary.js';
import { toBase32, toBase58 } from './encoders/advanced-base.js';
import { detectFormat } from './encoders/heuristics.js';

const program = new Command();

program
    .name('text-encoder')
    .description('Developer-focused Text Encoder/Decoder & Security Tool')
    .version('1.0.0');

// Base64
program.command('base64 <text>')
    .option('-d, --decode', 'Decode input')
    .action((text, options) => {
        console.log(options.decode ? fromBase64(text) : toBase64(text));
    });

// URL
program.command('url <text>')
    .option('-d, --decode', 'Decode input')
    .action((text, options) => {
        console.log(options.decode ? urlDecode(text) : urlEncode(text));
    });

// HTML
program.command('html <text>')
    .option('-d, --decode', 'Decode input')
    .action((text, options) => {
        console.log(options.decode ? htmlEntityDecode(text) : htmlEntityEncode(text));
    });

// Hex
program.command('hex <text>')
    .option('-d, --decode', 'Decode input')
    .action((text, options) => {
        console.log(options.decode ? fromHex(text) : toHex(text));
    });

// Binary
program.command('binary <text>')
    .option('-d, --decode', 'Decode input')
    .action((text, options) => {
        console.log(options.decode ? fromBinary(text) : toBinary(text));
    });

// Advanced Bases
program.command('base32 <text>')
    .action((text) => {
        console.log(toBase32(text));
    });

program.command('base58 <text>')
    .action((text) => {
        console.log(toBase58(text));
    });

// Heuristics
program.command('detect <text>')
    .description('Detect likely encoding format')
    .action((text) => {
        const results = detectFormat(text);
        if (results.length === 0) {
            console.log('No specific format detected.');
        } else {
            results.forEach(r => {
                console.log(`${r.format}: ${(r.confidence * 100).toFixed(0)}% confidence`);
            });
        }
    });

// Hashing
program.command('hash <method> <text>')
    .description('Hash text (md5, sha1, sha256, sha512)')
    .action((method, text) => {
        switch (method.toLowerCase()) {
            case 'md5': console.log(md5(text)); break;
            case 'sha1': console.log(sha1(text)); break;
            case 'sha256': console.log(sha256(text)); break;
            case 'sha512': console.log(sha512(text)); break;
            default: console.error('Unknown hash method');
        }
    });

// Ciphers
program.command('rot13 <text>')
    .action((text) => {
        console.log(rot13(text));
    });

program.command('caesar <text> <shift>')
    .action((text, shift) => {
        console.log(caesar(text, parseInt(shift)));
    });

// Security
program.command('jwt <token>')
    .description('Decode JWT header and payload (no verification)')
    .action((token) => {
        const decoded = decodeJWT(token);
        if (decoded) {
            console.log(JSON.stringify(decoded, null, 2));
        } else {
            console.error('Invalid JWT');
        }
    });

program.command('defang <text>')
    .description('Defang IOCs (URLs, IPs)')
    .action((text) => {
        console.log(defang(text));
    });

program.command('refang <text>')
    .description('Refang IOCs')
    .action((text) => {
        console.log(refang(text));
    });

program.command('analyze <text>')
    .description('Analyze string entropy and char distribution')
    .action((text) => {
        console.log(JSON.stringify(analyzeString(text), null, 2));
    });

program.parse();
