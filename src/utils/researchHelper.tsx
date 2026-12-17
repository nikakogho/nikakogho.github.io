// src/utils/researchHelper.tsx

import fm from 'front-matter';
import { normalizeNoteName } from './markdownHelper';
import { generateMarkdownPreview } from './postCollectionHelper';

export interface ResearchPostFrontmatter {
  title: string;
  date: string;
  tags?: string[];
  cardImage?: string;
  url?: string;
  abstract?: string;
}

export interface ResearchPost {
  slug: string;
  frontmatter: ResearchPostFrontmatter;
  content: string;
  preview: string;
  externalUrl?: string;
  moduleKey: string;
}

const EXTERNAL_RESEARCH_ABSTRACTS: Record<string, string> = {
    'understanding-and-stress-testing-alignment-sft':
        'Investigating and stress-testing alignment finetuning (building on Teaching Claude Why): synthetic training data, SFT experiments, behavioral audits, and chat vs. agentic generalization.',
    'motivated-reasoning-can-transfer-through-supervised-distillation':
        'Testing whether motivated reasoning behaviors can transfer across models through supervised distillation.',
};

function extractExternalOnlyUrl(content: string, frontmatterUrl?: string): string | undefined {
    const trimmed = content.trim();
    if (!trimmed) return frontmatterUrl?.trim() || undefined;
    const bare = trimmed.match(/^<?(https?:\/\/[^\s<>]+)>?$/i);
    if (bare) return bare[1];
    const mdLink = trimmed.match(/^\[[^\]]+\]\(\s*<?(https?:\/\/[^\s<>)]+)>?\s*\)$/i);
    if (mdLink) return mdLink[1];
    return undefined;
}

function hasFrontmatter(obj: unknown): obj is { attributes: ResearchPostFrontmatter; body: string } {
    if (typeof obj !== 'object' || obj === null) return false;
    const candidate = obj as { attributes?: unknown; body?: unknown };
    return typeof candidate.attributes === 'object' && candidate.attributes !== null && typeof candidate.body === 'string';
}

// Read from /vaults/Research (aliased to repo vaults/ in journey.local and native in root).
const researchModules = import.meta.glob<string>('/vaults/Research/**/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
});

export function getAllResearchPosts(): ResearchPost[] {
    const posts: ResearchPost[] = [];

    for (const key in researchModules) {
        const rawContent = researchModules[key];
        if (!rawContent) continue;

        try {
            const parsedData = fm<ResearchPostFrontmatter>(rawContent);
            if (!hasFrontmatter(parsedData)) continue;

            const { attributes, body: markdownContent } = parsedData;

            if (!attributes.title || !attributes.date) continue;

            const parts = key.split('/');
            const filename = parts[parts.length - 1];
            const baseName = filename.replace('.md', '');
            const slug = normalizeNoteName(baseName);

            const tags = Array.isArray(attributes.tags)
                ? attributes.tags.map(String).map((tag) => tag.trim()).filter(Boolean)
                : [];

            const trimmedContent = markdownContent.trim();
            const externalUrl = extractExternalOnlyUrl(trimmedContent, attributes.url);
            const abstract = attributes.abstract?.trim() || EXTERNAL_RESEARCH_ABSTRACTS[slug];

            posts.push({
                slug: slug,
                frontmatter: { ...attributes, tags, ...(abstract ? { abstract } : {}) },
                content: trimmedContent,
                preview: externalUrl ? '' : generateMarkdownPreview(markdownContent),
                externalUrl,
                moduleKey: key,
            });
        } catch (error) {
            console.error(`Error processing research post ${key}:`, error);
        }
    }

    // Sort by date, most recent first
    posts.sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());

    return posts;
}

export function getResearchPostBySlug(slug: string): ResearchPost | undefined {
    const allPosts = getAllResearchPosts();
    return allPosts.find(post => post.slug === slug);
}
