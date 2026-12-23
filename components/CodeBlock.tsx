import { Code2, Terminal } from 'lucide-react';
import {
  bundledLanguages,
  codeToHtml,
  type BundledLanguage,
  type ShikiTransformer,
} from 'shiki';
import { CopyCodeButton } from '@/components/CopyCodeButton';

export interface CodeBlockProps {
  code: string;
  language?: string;
  copyLabel?: string;
  copiedLabel?: string;
  copyAriaLabel?: string;
  languageFallback?: string;
}

const SHELL_LANGUAGES = new Set<string>([
  'bash',
  'sh',
  'shell',
  'zsh',
  'powershell',
  'ps1',
  'cmd',
]);

const LTR_FORCE_TRANSFORMER: ShikiTransformer = {
  name: 'force-ltr-code',
  pre(node) {
    node.properties.dir = 'ltr';
  },
  code(node) {
    node.properties.dir = 'ltr';
  },
};

function isBundledLanguage(lang: string): lang is BundledLanguage {
  return Object.prototype.hasOwnProperty.call(bundledLanguages, lang);
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function highlightCode(code: string, rawLang: string): Promise<string> {
  const normalizedLang = rawLang.trim().toLowerCase();
  const targetLang: BundledLanguage | 'plaintext' = isBundledLanguage(
    normalizedLang
  )
    ? normalizedLang
    : 'plaintext';

  try {
    return await codeToHtml(code, {
      lang: targetLang,
      theme: 'github-dark-default',
      transformers: [LTR_FORCE_TRANSFORMER],
    });
  } catch {
    try {
      return await codeToHtml(code, {
        lang: 'plaintext',
        theme: 'github-dark-default',
        transformers: [LTR_FORCE_TRANSFORMER],
      });
    } catch {
      return `<pre class="shiki" dir="ltr"><code dir="ltr">${escapeHtml(code)}</code></pre>`;
    }
  }
}

export async function CodeBlock({
  code,
  language,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  copyAriaLabel = 'Copy code snippet to clipboard',
  languageFallback = 'text',
}: CodeBlockProps) {
  const cleanedCode = code.replace(/\n$/, '');
  const displayLang =
    language && language.trim().length > 0
      ? language.trim().toLowerCase()
      : languageFallback;
  const isShell = SHELL_LANGUAGES.has(displayLang);
  const highlightedHtml = await highlightCode(cleanedCode, displayLang);

  return (
    <div
      dir="ltr"
      className="my-6 overflow-hidden rounded-xl border border-[var(--border-code)] bg-[var(--bg-code)] shadow-md"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-code-inner)] bg-[var(--bg-code-header)] px-4 py-2">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#38BDF8]">
          {isShell ? (
            <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
          )}
          <span>{displayLang}</span>
        </span>

        <CopyCodeButton
          code={cleanedCode}
          copyLabel={copyLabel}
          copiedLabel={copiedLabel}
          ariaLabel={copyAriaLabel}
        />
      </div>

      <div
        dir="ltr"
        className="code-block-body overflow-x-auto p-4 font-mono text-sm leading-relaxed"
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />
    </div>
  );
}
