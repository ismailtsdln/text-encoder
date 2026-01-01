import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useMemo } from 'react';
import { Copy, RefreshCw, Moon, Sun, Laptop } from 'lucide-react';
import * as Encoder from 'text-encoder';
export default function App() {
    const [input, setInput] = useState('');
    const [method, setMethod] = useState('base64');
    const [mode, setMode] = useState('encode');
    const [dark, setDark] = useState(true);
    const output = useMemo(() => {
        if (!input)
            return '';
        try {
            if (mode === 'decode') {
                switch (method) {
                    case 'base64': return Encoder.fromBase64(input);
                    case 'url': return Encoder.urlDecode(input);
                    case 'html': return Encoder.htmlEntityDecode(input);
                    case 'hex': return Encoder.fromHex(input);
                    case 'rot13': return Encoder.rot13(input); // rot13 is symmetric
                    case 'defang': return Encoder.refang(input);
                    case 'jwt': return JSON.stringify(Encoder.decodeJWT(input), null, 2);
                    case 'analysis': return JSON.stringify(Encoder.analyzeString(input), null, 2); // Analysis usually encode only
                    default: return 'Decryption not supported for this method';
                }
            }
            else {
                switch (method) {
                    case 'base64': return Encoder.toBase64(input);
                    case 'url': return Encoder.urlEncode(input);
                    case 'html': return Encoder.htmlEntityEncode(input);
                    case 'hex': return Encoder.toHex(input);
                    case 'md5': return Encoder.md5(input);
                    case 'sha256': return Encoder.sha256(input);
                    case 'rot13': return Encoder.rot13(input);
                    case 'defang': return Encoder.defang(input);
                    case 'jwt': return JSON.stringify(Encoder.decodeJWT(input), null, 2); // JWT decode is same
                    case 'analysis': return JSON.stringify(Encoder.analyzeString(input), null, 2);
                    default: return '';
                }
            }
        }
        catch (e) {
            return 'Error: ' + (e instanceof Error ? e.message : String(e));
        }
    }, [input, method, mode]);
    const copyToClipboard = () => {
        navigator.clipboard.writeText(output);
    };
    return (_jsx("div", { className: `min-h-screen ${dark ? 'dark' : ''} transition-colors duration-300`, children: _jsxs("div", { className: "bg-slate-50 dark:bg-slate-900 min-h-screen text-slate-900 dark:text-slate-100 flex flex-col font-sans", children: [_jsxs("header", { className: "p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center backdrop-blur-md sticky top-0 z-10 bg-opacity-80 bg-slate-50 dark:bg-slate-900", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30", children: "TE" }), _jsx("h1", { className: "text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400", children: "Text Encoder" })] }), _jsx("button", { onClick: () => setDark(!dark), className: "p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition", children: dark ? _jsx(Sun, { size: 20 }) : _jsx(Moon, { size: 20 }) })] }), _jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 md:p-8 grid md:grid-cols-2 gap-8", children: [_jsxs("div", { className: "flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsx("h2", { className: "text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400", children: "Input" }), _jsxs("div", { className: "flex bg-slate-200 dark:bg-slate-800 rounded-lg p-1", children: [_jsx("button", { onClick: () => setMode('encode'), className: `px-3 py-1 rounded-md text-sm font-medium transition ${mode === 'encode' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`, children: "Encode" }), _jsx("button", { onClick: () => setMode('decode'), className: `px-3 py-1 rounded-md text-sm font-medium transition ${mode === 'decode' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`, children: "Decode" })] })] }), _jsxs("div", { className: "relative group", children: [_jsx("textarea", { value: input, onChange: (e) => setInput(e.target.value), placeholder: "Type or paste content here...", className: "w-full h-96 p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none font-mono text-sm shadow-sm transition-all focus:shadow-md", spellCheck: false }), input && (_jsx("button", { onClick: () => setInput(''), className: "absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 opacity-0 group-hover:opacity-100 transition", children: _jsx(RefreshCw, { size: 14 }) }))] })] }), _jsxs("div", { className: "flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsx("h2", { className: "text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400", children: "Output" }), _jsxs("select", { value: method, onChange: (e) => setMethod(e.target.value), className: "bg-slate-200 dark:bg-slate-800 border-none rounded-lg py-1 px-3 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer", children: [_jsx("option", { value: "base64", children: "Base64" }), _jsx("option", { value: "url", children: "URL" }), _jsx("option", { value: "html", children: "HTML Entities" }), _jsx("option", { value: "hex", children: "Hex" }), _jsx("option", { value: "rot13", children: "ROT13" }), _jsx("option", { value: "defang", children: "IOC Defang" }), _jsx("option", { value: "md5", children: "MD5 (Hash)" }), _jsx("option", { value: "sha256", children: "SHA256 (Hash)" }), _jsx("option", { value: "jwt", children: "JWT (Debug)" }), _jsx("option", { value: "analysis", children: "Analysis" })] })] }), _jsxs("div", { className: "relative group h-96", children: [_jsx("div", { className: "w-full h-full p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-auto font-mono text-sm break-all relative", children: output || _jsx("span", { className: "text-slate-400 italic", children: "Result will appear here..." }) }), _jsx("button", { onClick: copyToClipboard, className: "absolute top-4 right-4 p-2 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition transform hover:scale-105", title: "Copy to Clipboard", children: _jsx(Copy, { size: 18 }) })] })] })] }), _jsx("footer", { className: "p-6 text-center text-slate-500 text-sm", children: _jsx("p", { children: "Text Encoder \u00A9 2026. Built for security professionals." }) })] }) }));
}
//# sourceMappingURL=App.js.map