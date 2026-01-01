import { useState, useMemo } from 'react'
import { Copy, RefreshCw, Moon, Sun } from 'lucide-react'
import * as Encoder from 'text-encoder'

type Method = 'base64' | 'url' | 'html' | 'hex' | 'md5' | 'sha256' | 'rot13' | 'defang' | 'jwt' | 'analysis' | 'binary' | 'base32' | 'base58' | 'detect';

export default function App() {
  const [input, setInput] = useState('')
  const [method, setMethod] = useState<Method>('base64')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [dark, setDark] = useState(true)

  const output = useMemo(() => {
    if (!input) return '';
    try {
      if (mode === 'decode') {
        switch (method) {
          case 'base64': return Encoder.fromBase64(input);
          case 'url': return Encoder.urlDecode(input);
          case 'html': return Encoder.htmlEntityDecode(input);
          case 'hex': return Encoder.fromHex(input);
          case 'binary': return Encoder.fromBinary(input);
          case 'rot13': return Encoder.rot13(input);
          case 'defang': return Encoder.refang(input);
          case 'jwt': return JSON.stringify(Encoder.decodeJWT(input), null, 2);
          case 'analysis': return JSON.stringify(Encoder.analyzeString(input), null, 2);
          case 'detect': return JSON.stringify(Encoder.detectFormat(input), null, 2);
          default: return 'Decryption not supported for this method';
        }
      } else {
        switch (method) {
          case 'base64': return Encoder.toBase64(input);
          case 'url': return Encoder.urlEncode(input);
          case 'html': return Encoder.htmlEntityEncode(input);
          case 'hex': return Encoder.toHex(input);
          case 'binary': return Encoder.toBinary(input);
          case 'base32': return Encoder.toBase32(input);
          case 'base58': return Encoder.toBase58(input);
          case 'md5': return Encoder.md5(input);
          case 'sha256': return Encoder.sha256(input);
          case 'rot13': return Encoder.rot13(input);
          case 'defang': return Encoder.defang(input);
          case 'jwt': return JSON.stringify(Encoder.decodeJWT(input), null, 2);
          case 'analysis': return JSON.stringify(Encoder.analyzeString(input), null, 2);
          case 'detect': return JSON.stringify(Encoder.detectFormat(input), null, 2);
          default: return '';
        }
      }
    } catch (e) {
      return 'Error: ' + (e instanceof Error ? e.message : String(e));
    }
  }, [input, method, mode]);

  const secrets = useMemo(() => {
    if (!input) return [];
    return Encoder.detectSecrets(input);
  }, [input]);

  const autoDetect = () => {
    const findings = Encoder.detectFormat(input);
    if (findings.length > 0) {
      setMethod(findings[0].format as Method);
      setMode('decode');
    }
  };

  const exportResult = (format: 'json' | 'txt') => {
    const content = format === 'json'
      ? JSON.stringify({ input, method, mode, output }, null, 2)
      : output;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `text-encoder-result.${format}`;
    a.click();
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className={`min-h-screen ${dark ? 'dark' : ''} transition-colors duration-300`}>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen text-slate-900 dark:text-slate-100 flex flex-col font-sans">
        {/* Header */}
        <header className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center backdrop-blur-md sticky top-0 z-10 bg-opacity-80 bg-slate-50 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">TE</div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Text Encoder</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={autoDetect}
              disabled={!input}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-sm font-semibold transition shadow-md"
            >
              Auto-Detect
            </button>
            <button onClick={() => setDark(!dark)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition">
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        {/* Secret Alerts */}
        {secrets.length > 0 && (
          <div className="max-w-6xl w-full mx-auto px-4 mt-6">
            {secrets.map((s, i) => (
              <div key={i} className="p-4 mb-2 bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                <span className="text-amber-600 dark:text-amber-400 font-bold">⚠️ {s.type}:</span>
                <span className="text-amber-800 dark:text-amber-200 text-sm">{s.description}</span>
              </div>
            ))}
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-8 grid md:grid-cols-2 gap-8">

          {/* Input Section */}
          <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Input</h2>
              <div className="flex bg-slate-200 dark:bg-slate-800 rounded-lg p-1">
                <button
                  onClick={() => setMode('encode')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition ${mode === 'encode' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >Encode</button>
                <button
                  onClick={() => setMode('decode')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition ${mode === 'decode' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >Decode</button>
              </div>
            </div>

            <div className="relative group">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type or paste content here..."
                className="w-full h-96 p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none font-mono text-sm shadow-sm transition-all focus:shadow-md"
                spellCheck={false}
              />
              {input && (
                <button onClick={() => setInput('')} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 opacity-0 group-hover:opacity-100 transition">
                  <RefreshCw size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Output Section */}
          <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Output</h2>

              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as Method)}
                className="bg-slate-200 dark:bg-slate-800 border-none rounded-lg py-1 px-3 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                <optgroup label="Basic">
                  <option value="base64">Base64</option>
                  <option value="url">URL</option>
                  <option value="html">HTML Entities</option>
                  <option value="hex">Hex</option>
                  <option value="binary">Binary</option>
                  <option value="base32">Base32</option>
                  <option value="base58">Base58</option>
                </optgroup>
                <optgroup label="Security">
                  <option value="defang">IOC Defang</option>
                  <option value="md5">MD5 (Hash)</option>
                  <option value="sha256">SHA256 (Hash)</option>
                  <option value="rot13">ROT13</option>
                  <option value="jwt">JWT (Debug)</option>
                </optgroup>
                <optgroup label="Intelligence">
                  <option value="analysis">Analysis</option>
                  <option value="detect">Detect Format</option>
                </optgroup>
              </select>
            </div>

            <div className="relative group h-96">
              <div className="w-full h-full p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-auto font-mono text-sm break-all relative">
                {output || <span className="text-slate-400 italic">Result will appear here...</span>}
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => exportResult('json')}
                  className="px-2 py-1 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-500 hover:text-blue-600 transition"
                >
                  JSON
                </button>
                <button
                  onClick={copyToClipboard}
                  className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition transform hover:scale-105"
                  title="Copy to Clipboard"
                >
                  <Copy size={18} />
                </button>
              </div>
            </div>
          </div>

        </main>

        <footer className="p-6 text-center text-slate-500 text-sm">
          <p>Text Encoder &copy; 2026. Built for security professionals.</p>
        </footer>
      </div>
    </div>
  )
}
