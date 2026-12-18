import React, { useId } from 'react';
import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

export function Page({ children }: PropsWithChildren) {
  return <main className="site-main">{children}</main>;
}

export function PageHeader({ title, fact, intro }: { title: string; fact: string; intro: string }) {
  return <header className="site-hero"><p className="site-date">{fact}</p><h1>{title}</h1><p>{intro}</p></header>;
}

export function Section({ title, children }: PropsWithChildren<{ title: string }>) {
  const id = useId();
  return <section className="site-section" aria-labelledby={id}><h2 id={id}>{title}</h2>{children}</section>;
}

export function Caption({ children }: PropsWithChildren) {
  return <p className="site-caption">{children}</p>;
}

export function Paragraph({ children }: PropsWithChildren) {
  return <p className="site-paragraph">{children}</p>;
}

export function Closing({ children }: PropsWithChildren) {
  return <footer className="site-footer">{children}</footer>;
}

export function Callout({ title, children }: PropsWithChildren<{ title: string; tone?: 'warning' }>) {
  return <aside className="site-callout"><strong>{title}</strong><p>{children}</p></aside>;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean; pill?: boolean; variant?: 'ghost' | 'secondary' };
export function Button({ selected, pill, variant, className, ...props }: ButtonProps) {
  const classes = ['site-button', pill && 'site-pill', variant && `site-button-${variant}`, className].filter(Boolean).join(' ');
  return <button type="button" className={classes} data-selected={selected || undefined} {...props} />;
}

export function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label className="site-field"><span>{label}</span><input type="search" value={value} onChange={event => onChange(event.currentTarget.value)} /></label>;
}

export function SourceLink({ href, children }: PropsWithChildren<{ href: string }>) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
