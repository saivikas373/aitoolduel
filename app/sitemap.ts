import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.aitoolduel.com'

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/compare/chatgpt-vs-claude`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/gemini-vs-chatgpt`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/github-copilot-vs-cursor`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/midjourney-vs-dalle`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/perplexity-vs-google`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/claude-vs-gemini`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/chatgpt-vs-google`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/cursor-vs-github-copilot`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/elevenlabs-vs-adobe-firefly`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/canva-ai-vs-adobe-firefly`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/claude-code-vs-codex`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/grok-vs-chatgpt`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/deepseek-vs-chatgpt`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/claude-opus-47-vs-gpt54`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/llama-vs-chatgpt`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/gpt-4o-vs-claude-sonnet-4`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/chatgpt-vs-meta-ai`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/perplexity-vs-chatgpt`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/best-ai-tools`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/quiz`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/prompt-generator`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/ai-detector`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },    { url: `${baseUrl}/compare/gemini-vs-grok`, lastModified: new Date() },    { url: `${baseUrl}/news/ai-tools-weekly-roundup-june-29-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/claude-vs-gpt-4o`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/notion-ai-vs-chatgpt`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/copilot-vs-chatgpt`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/perplexity-vs-claude`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/runway-vs-pika`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/jasper-vs-chatgpt`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/gemini-3-ultra-release-june-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/grammarly-vs-chatgpt`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/gemini-2-5-ultra-release-june-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/adobe-firefly-vs-midjourney`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/anthropic-claude-4-opus-release-june-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/stable-diffusion-vs-midjourney`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/google-bard-vs-chatgpt`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/bing-ai-vs-chatgpt`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/character-ai-vs-chatgpt`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/claude-vs-copilot`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/gemini-vs-copilot`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/chatgpt-vs-wolfram-alpha`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/notion-ai-vs-jasper`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/writesonic-vs-jasper`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/copy-ai-vs-jasper`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/claude-vs-mistral`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/gpt-4o-mini-vs-claude-haiku`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/chatgpt-vs-google-docs`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/claude-vs-cursor`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/sora-vs-runway`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/midjourney-vs-canva-ai`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/anthropic-claude-sonnet-5-agentic-model-launch-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-5-6-sol-terra-luna-preview-2026-07-02`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/xai-grok-4-5-private-beta-spacex-tesla-2026-07-02`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/meituan-longcat-2-open-source-moe-coding-model-2026-07-02`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/gpt-5-release-august-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/gpt-5-release-august-5-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/gpt-5-omni-release-august-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/gemini-ultra-2026-breaks-speed-accuracy-record-august-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/claude-4-release-august-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/google-ai-amie-research-model-2026-08-13`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/gemini-ultra-2-0-release-2026-08-24`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/openai-gpt5-release-august-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/lfm-2-5-release-august-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/openai-jalapeno-model-launch-2026-08-28`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/gpt-5-launch-september-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/anthropic-claude-4-opus-launch-september-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/openai-gpt-6-astra-launch-2026-09-05`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/google-amie-enterprise-knowledge-base-model-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/chatgpt-images-2-5-launch-2026-09-08`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/cognition-swe-2-2026-09-10`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-live-1-voice-model-2026-09-12`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/claude-4-release-september-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/chatgpt-vs-notion`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-launches-astra-for-law-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/github-copilot-vs-tabnine`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-6-sol-luna-launch-2026-09-23`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/gpt-5-1-openai-update-september-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/gpt-5-release-september-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/claude-vs-gemini-advanced`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/lfm-3.0-launch-2026-industry-news`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/openai-higgsfield-longer-videos-2026-10-13`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/google-gemini-4-argon-launch-2026-10-13`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/nexus-9-release-october-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/openai-o3-vs-claude-opus`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-rosalind-academic-launch-2026-10-17`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/mistral-timestral-2026-10-19`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/google-gemini-3-ultra-release-2026-10-19`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/elevenlabs-vs-murf-ai`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-6-1-terminal-x-eval-2026-10-20`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/synthesia-vs-heygen`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-6-1-sol-launch-2026-10-29`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt5-release-october-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/otter-ai-vs-fireflies-ai`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/claude-4-opus-release-november-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/openai-gpt-6-cyber-launch-2026-11-05`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-images-2-6-nov2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/undefined`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/chatpdf-vs-claude`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/google-gemini-omni-1-2-flash-video-model-release-2026-11-05`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/zapier-ai-vs-make-ai`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/google-gemini-ultra-2-0-launch-2026-11-30`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/claude-vs-llama-3`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-5-5-orion-release-december-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/compare/gpt-4o-vs-gemini-1.5-pro`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/google-ai-nano-banana-3-search-image-creation-2026-12-10`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/google-nano-banana-3-best-image-model-search-2026-12-10`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-6-3-astra-announced-2026-12-13`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/cursor-vs-windsurf`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/claude-4-5-release-december-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },    { url: `${baseUrl}/news/google-ai-launches-gemini-titanium-frontier-cyber-defense-2026-12-16`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/embeddinggemma-biomedical-embedding-model-2026-12-18`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/perplexity-vs-you.com`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-voyager-next-generation-ai-model-2026-12-21`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/compare/adobe-express-vs-canva`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-6-2-cyber-daybreak-release-2026-12-22`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-gpt-live-1-2-2026-12-18`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/openai-launches-gpt-ada-for-physics-breakthroughs`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },    { url: `${baseUrl}/news/anthropic-claude-4-opus-december-2026`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },








































































































  ]
}
