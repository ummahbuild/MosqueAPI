'use client';

import { useState, useCallback } from 'react';

const DOCS_BASE = 'https://docs.mosque.api';
const API_BASE = 'https://api.mosque.api';

function articleToMarkdown() {
  if (typeof document === 'undefined') return '';
  const article = document.querySelector('main article, main');
  if (!article) return '';
  const parts = [];
  const walk = (el) => {
    if (el.tagName === 'H1') parts.push('\n# ' + el.textContent.trim() + '\n');
    else if (el.tagName === 'H2') parts.push('\n## ' + el.textContent.trim() + '\n');
    else if (el.tagName === 'H3') parts.push('\n### ' + el.textContent.trim() + '\n');
    else if (el.tagName === 'P') parts.push(el.textContent.trim() + '\n\n');
    else if (el.tagName === 'PRE') parts.push('\n```\n' + el.textContent.trim() + '\n```\n\n');
    else if (el.tagName === 'UL' || el.tagName === 'OL') {
      const items = el.querySelectorAll(':scope > li');
      items.forEach((li) => parts.push('- ' + li.textContent.trim().replace(/\n/g, ' ') + '\n'));
      parts.push('\n');
    } else if (el.tagName === 'A' && el.href) parts.push('[' + el.textContent.trim() + '](' + el.href + ') ');
    else if (el.children.length) Array.from(el.children).forEach(walk);
    else if (el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE') parts.push(el.textContent || '');
  };
  walk(article);
  return parts.join('').replace(/\n{3,}/g, '\n\n').trim();
}

function getAiPrompt() {
  const url = typeof window !== 'undefined' ? window.location.href : DOCS_BASE;
  const title = typeof document !== 'undefined' ? document.title : 'Mosque.API Documentation';
  return `I'm building with Mosque.API (Islamic center & prayer times API). Base URL: ${API_BASE}

Documentation page: ${url}
Page title: ${title}

Use the documentation at the URL above to answer my question.`;
}

export default function DocActions() {
  const [copied, setCopied] = useState(null);

  const copy = useCallback(async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied('failed');
    }
  }, []);

  const handleCopyMarkdown = useCallback(() => {
    const md = articleToMarkdown();
    copy(md || '# No content', 'markdown');
  }, [copy]);

  const handleAskAi = useCallback(() => {
    copy(getAiPrompt(), 'ai');
  }, [copy]);

  const handleAskClaude = useCallback(() => {
    copy(getAiPrompt(), 'claude');
    window.open('https://claude.ai', '_blank', 'noopener,noreferrer');
  }, [copy]);

  const handleAskOpenAI = useCallback(() => {
    copy(getAiPrompt(), 'openai');
    window.open('https://chat.openai.com', '_blank', 'noopener,noreferrer');
  }, [copy]);

  return (
    <div className="doc-actions" role="toolbar" aria-label="Document actions">
      <button type="button" onClick={handleCopyMarkdown} className="doc-action-btn" title="Copy page as Markdown" aria-label="Copy markdown">
        <ClipboardIcon />
        <span>Copy markdown</span>
        {copied === 'markdown' && <span className="doc-action-done">Copied</span>}
      </button>
      <button type="button" onClick={handleAskAi} className="doc-action-btn" title="Copy prompt for any AI assistant" aria-label="Ask AI - copy prompt">
        <SparklesIcon />
        <span>Ask AI</span>
        {copied === 'ai' && <span className="doc-action-done">Copied</span>}
      </button>
      <button type="button" onClick={handleAskClaude} className="doc-action-btn" title="Open Claude and copy prompt" aria-label="Ask Claude">
        <ClaudeIcon />
        <span>Ask Claude</span>
        {copied === 'claude' && <span className="doc-action-done">Copied — paste in new tab</span>}
      </button>
      <button type="button" onClick={handleAskOpenAI} className="doc-action-btn" title="Open ChatGPT and copy prompt" aria-label="Ask OpenAI">
        <OpenAIIcon />
        <span>Ask OpenAI</span>
        {copied === 'openai' && <span className="doc-action-done">Copied — paste in new tab</span>}
      </button>
      {copied === 'failed' && <span className="doc-action-done" role="alert" aria-live="assertive">Copy failed</span>}
    </div>
  );
}

function ClipboardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="2" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5" />
    </svg>
  );
}
function SparklesIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
      <path d="M5 21l2.5-7.5L15 11l-7.5 2.5L5 21z" />
      <path d="M19 21l2.5-7.5L21 11l-7.5 2.5L19 21z" />
    </svg>
  );
}
function ClaudeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm-2.5 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z" />
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z" clipRule="evenodd" />
    </svg>
  );
}
function OpenAIIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
    </svg>
  );
}
