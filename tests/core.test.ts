import { describe, it, expect } from 'vitest';
import { toBase64, fromBase64 } from '../src/encoders/base64';
import { urlEncode, urlDecode } from '../src/encoders/url';
import { htmlEntityEncode, htmlEntityDecode } from '../src/encoders/html';
import { toHex, fromHex } from '../src/encoders/hex';
import { md5, sha256 } from '../src/encoders/hashing';
import { rot13, caesar } from '../src/encoders/ciphers';
import { defang, refang } from '../src/encoders/ioc';
import { analyzeString } from '../src/encoders/analysis';
import { toBinary, fromBinary } from '../src/encoders/binary';
import { toBase32, toBase58 } from '../src/encoders/advanced-base';
import { detectFormat } from '../src/encoders/heuristics';
import { detectSecrets } from '../src/encoders/secretbox';

describe('Text Encoder Library', () => {
    it('Base64', () => {
        const original = 'Hello World';
        const encoded = toBase64(original);
        expect(encoded).toBe('SGVsbG8gV29ybGQ=');
        expect(fromBase64(encoded)).toBe(original);
    });

    it('Base64 UTF-8', () => {
        const original = 'Merhaba Dünya';
        const encoded = toBase64(original);
        expect(fromBase64(encoded)).toBe(original);
    });

    it('URL', () => {
        const original = 'Hello World!';
        expect(urlEncode(original)).toBe('Hello%20World!');
        expect(urlDecode('Hello%20World!')).toBe(original);
    });

    it('HTML', () => {
        const original = '<div>Test</div>';
        const encoded = htmlEntityEncode(original);
        expect(encoded).toBe('&#60;div&#62;Test&#60;&#47;div&#62;');
        expect(htmlEntityDecode(encoded)).toBe(original);
    });

    it('Hex', () => {
        const original = 'ABC';
        const encoded = toHex(original);
        expect(encoded).toBe('414243');
        expect(fromHex(encoded)).toBe(original);
    });

    it('Hashing (MD5)', () => {
        expect(md5('hello')).toBe('5d41402abc4b2a76b9719d911017c592');
    });

    it('ROT13', () => {
        expect(rot13('ABC')).toBe('NOP');
        expect(rot13('NOP')).toBe('ABC');
    });

    it('IOC', () => {
        expect(defang('1.1.1.1')).toBe('1[.]1[.]1[.]1');
        expect(refang('1[.]1[.]1[.]1')).toBe('1.1.1.1');
        expect(defang('http://google.com')).toBe('hXXp://google[.]com');
    });

    it('Analysis', () => {
        const res = analyzeString('aaaaa');
        expect(res.entropy).toBe(0);
        const res2 = analyzeString('abcde');
        expect(res2.entropy).toBeGreaterThan(0);
    });

    it('Binary', () => {
        const text = 'A';
        const bin = toBinary(text);
        expect(bin).toBe('01000001');
        expect(fromBinary(bin)).toBe(text);
    });

    it('Base32', () => {
        const text = 'Hello';
        const encoded = toBase32(text);
        expect(encoded).toBe('JBSWY3DP');
    });

    it('Base58', () => {
        const text = 'Hello';
        const encoded = toBase58(text);
        expect(encoded).toBe('9Ajdvzr');
    });

    it('Heuristics', () => {
        const jwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
        const detection = detectFormat(jwt);
        expect(detection[0].format).toBe('jwt');
    });

    it('Secret Detector', () => {
        const awsKey = 'AKIAIOSFODNN7EXAMPLE';
        const secrets = detectSecrets(awsKey);
        expect(secrets.length).toBeGreaterThan(0);
        expect(secrets[0].type).toBe('Pattern Match');
    });
});
