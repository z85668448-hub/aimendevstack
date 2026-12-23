import {
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import * as runtime from 'react/jsx-runtime';
import { evaluate } from '@mdx-js/mdx';
import type { MDXComponents } from 'mdx/types';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { CodeBlock } from '@/components/CodeBlock';
import { getDictionary } from '@/lib/i18n';
import type { MdxCustomComponents } from '@/types/blog';
import type { CodeBlockDictionary, Locale } from '@/types/i18n';

export interface MdxContentProps {
  source: string;
  locale: Locale;
  customComponents?: MdxCustomComponents;
}

interface CodeElementProps {
  className?: string;
  children?: ReactNode;
}

function extractTextContent(node: ReactNode): string {
  if (typeof node === 'string') {
    return node;
  }

  if (typeof node === 'number') {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map((child: ReactNode) => extractTextContent(child)).join('');
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractTextContent(node.props.children);
  }

  return '';
}

function extractLanguageFromClassName(className?: string): string | undefined {
  if (!className) {
    return undefined;
  }

  const match = /language-([^\s]+)/.exec(className);
  return match?.[1];
}

function buildMdxComponents(
  codeBlockDict: CodeBlockDictionary,
  customComponents?: MdxCustomComponents
): MDXComponents {
  const baseComponents: MDXComponents = {
    h1: ({ className = '', ...props }: ComponentPropsWithoutRef<'h1'>) => (
      <h1 className={`scroll-mt-24 ${className}`.trim()} {...props} />
    ),
    h2: ({
      id,
      children,
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'h2'>) => (
      <h2
        id={id}
        className={`group scroll-mt-24 ${className}`.trim()}
        {...props}
      >
        {children}
        {id ? (
          <a
            href={`#${id}`}
            aria-hidden="true"
            className="ms-2 inline-block text-sm font-normal text-[var(--accent-link)] no-underline opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100"
          >
            #
          </a>
        ) : null}
      </h2>
    ),
    h3: ({
      id,
      children,
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'h3'>) => (
      <h3
        id={id}
        className={`group scroll-mt-24 ${className}`.trim()}
        {...props}
      >
        {children}
        {id ? (
          <a
            href={`#${id}`}
            aria-hidden="true"
            className="ms-2 inline-block text-sm font-normal text-[var(--accent-link)] no-underline opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100"
          >
            #
          </a>
        ) : null}
      </h3>
    ),
    a: ({ href, className = '', ...props }: ComponentPropsWithoutRef<'a'>) => {
      const isExternal =
        typeof href === 'string' && /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className={`text-[var(--accent-link)] underline decoration-[var(--accent-link)]/35 underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-link-hover)] hover:decoration-[var(--accent-link-hover)] ${className}`.trim()}
          {...props}
        />
      );
    },
    code: ({ className = '', ...props }: ComponentPropsWithoutRef<'code'>) => (
      <code
        dir="ltr"
        className={`rounded-md border border-[var(--border-inline-code)] bg-[var(--bg-inline-code)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--text-inline-code)] ${className}`.trim()}
        {...props}
      />
    ),
    pre: ({
      children,
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'pre'>) => {
      if (isValidElement<CodeElementProps>(children)) {
        const codeProps = children.props;
        const rawCode = extractTextContent(codeProps.children);
        const language = extractLanguageFromClassName(codeProps.className);

        return (
          <CodeBlock
            code={rawCode}
            language={language}
            copyLabel={codeBlockDict.copy}
            copiedLabel={codeBlockDict.copied}
            copyAriaLabel={codeBlockDict.copyAriaLabel}
            languageFallback={codeBlockDict.languageFallback}
          />
        );
      }

      return (
        <pre
          dir="ltr"
          className={`my-6 overflow-x-auto rounded-xl border border-[var(--border-code)] bg-[var(--bg-code)] p-4 font-mono text-sm text-[#F8FAFC] ${className}`.trim()}
          {...props}
        >
          {children}
        </pre>
      );
    },
    blockquote: ({
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'blockquote'>) => (
      <blockquote
        className={`my-6 rounded-e-xl border-s-2 border-[var(--accent-cta)] bg-[var(--bg-blockquote)] py-3 ps-4 pe-4 text-[var(--text-body-strong)] ${className}`.trim()}
        {...props}
      />
    ),
    table: ({
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'table'>) => (
      <div className="my-6 w-full overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <table
          className={`w-full border-collapse text-start text-sm ${className}`.trim()}
          {...props}
        />
      </div>
    ),
    details: ({
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'details'>) => (
      <details
        className={`my-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-start ${className}`.trim()}
        {...props}
      />
    ),
    summary: ({
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'summary'>) => (
      <summary
        className={`flex min-h-11 cursor-pointer items-center font-semibold text-[var(--text-heading)] transition-colors duration-150 hover:text-[var(--accent-cta-text)] ${className}`.trim()}
        {...props}
      />
    ),
    img: ({
      alt = '',
      className = '',
      ...props
    }: ComponentPropsWithoutRef<'img'>) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt={alt}
        loading="lazy"
        className={`my-6 block h-auto w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] ${className}`.trim()}
        {...props}
      />
    ),
  };

  if (!customComponents) {
    return baseComponents;
  }

  const mergedComponents: MDXComponents = {
    ...baseComponents,
  };

  if (customComponents.ProductPromoCard) {
    mergedComponents.ProductPromoCard = customComponents.ProductPromoCard;
  }

  if (customComponents.AdSlot) {
    mergedComponents.AdSlot = customComponents.AdSlot;
  }

  return mergedComponents;
}

export async function MdxContent({
  source,
  locale,
  customComponents,
}: MdxContentProps) {
  const dictionary = getDictionary(locale);
  const { default: CompiledMdx } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });

  const components = buildMdxComponents(dictionary.codeBlock, customComponents);

  return (
    <div className="mdx-prose">
      <CompiledMdx components={components} />
    </div>
  );
}
