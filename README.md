# rigel-tools-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-orion-bridge-one-rigel-tools-mcp-8b07b1f4/badge.svg)](https://www.tensorblock.co/mcp/servers/github-orion-bridge-one-rigel-tools-mcp-8b07b1f4)

[![Orion-Bridge-One/rigel-tools-mcp MCP server](https://glama.ai/mcp/servers/Orion-Bridge-One/rigel-tools-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Orion-Bridge-One/rigel-tools-mcp)

MCP server (stdio) with 14 data tools. Each tool runs a public pay-per-result Apify Actor by [rigel-tools](https://apify.com/rigel-tools) on **your own** Apify account, so you only pay for results you get (Apify's free plan includes monthly credit).

| Tool | What it returns | Actor | Price |
|---|---|---|---|
| `company_career_jobs` | Open jobs from company career pages on Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee, Personio | [company-career-jobs](https://apify.com/rigel-tools/company-career-jobs) | $0.001 / job |
| `eu_tenders` | EU public tenders from TED (filters: keywords, country, CPV, value, deadline) | [eu-tenders-ted](https://apify.com/rigel-tools/eu-tenders-ted) | $0.003 / tender |
| `sec_company_financials` | Revenue, net income, assets, debt etc. per company and period from SEC XBRL | [sec-company-financials](https://apify.com/rigel-tools/sec-company-financials) | $0.002 / company-period |
| `document_to_markdown` | PDF, DOCX and scans to clean Markdown with tables, optional OCR | [document-to-markdown](https://apify.com/rigel-tools/document-to-markdown) | $0.001 / page, $0.005 / OCR page |
| `image_ocr` | Text from images (receipts, invoices, photos) with confidence | [image-ocr](https://apify.com/rigel-tools/image-ocr) | $0.001 / image |
| `transcribe_audio_video` | Transcript, SRT/VTT subtitles from audio or video URLs | [audio-video-transcriber](https://apify.com/rigel-tools/audio-video-transcriber) | $0.006 / minute |
| `extract_video_frames` | Frames by interval, count, scene change or timestamps + contact sheet | [video-frame-extractor](https://apify.com/rigel-tools/video-frame-extractor) | $0.002 / frame |
| `website_screenshot` | PNG/JPEG/PDF screenshots, full page, mobile, element | [website-screenshot](https://apify.com/rigel-tools/website-screenshot) | $0.002 / screenshot |
| `freight_document_extractor` | Fields from bills of lading, rate confirmations, invoices and PODs | [freight-document-extractor](https://apify.com/rigel-tools/freight-document-extractor) | $0.30 / document (less on paid Apify plans) |
| `app_store_data` | App Store reviews, app details, search results and top charts (official Apple feeds) | [app-store-data](https://apify.com/rigel-tools/app-store-data) | $0.0001 / review, $0.001 / app, $0.0003 / list item |
| `apple_podcasts_data` | Apple Podcasts search, episodes, reviews and top charts | [apple-podcasts-data](https://apify.com/rigel-tools/apple-podcasts-data) | $0.0003 / episode, $0.001 / podcast, $0.0002 / review |
| `domain_availability_rdap` | Domain availability in bulk + registrar, expiry, status, nameservers from official RDAP | [domain-availability-rdap](https://apify.com/rigel-tools/domain-availability-rdap) | $0.001 / domain |
| `rss_feed_reader` | Items from many RSS/Atom feeds; give a website and its feed is found | [rss-feed-reader](https://apify.com/rigel-tools/rss-feed-reader) | $0.0002 / item |
| `hacker_news_monitor` | Hacker News stories and comments that mention your keywords; only new items in watch mode | [hacker-news-monitor](https://apify.com/rigel-tools/hacker-news-monitor) | $0.0002 / item |

## Install

Needs Node.js 18+ and an Apify API token ([Console → Settings → Integrations](https://console.apify.com/settings/integrations)).

Claude Desktop / Cursor / any MCP client config:

```json
{
  "mcpServers": {
    "rigel-tools": {
      "command": "npx",
      "args": ["-y", "github:Orion-Bridge-One/rigel-tools-mcp"],
      "env": { "APIFY_TOKEN": "your-apify-token" }
    }
  }
}
```

Optional env: `RIGEL_MAX_CHARS` (default 60000, cuts long results), `RIGEL_TIMEOUT_SECS` (default 280).

## How it works

`tools/list` works without a token. A tool call runs `POST /v2/acts/rigel-tools~<actor>/run-sync-get-dataset-items` with your arguments and returns the dataset items as JSON. Input fields are the Actor input schemas.

Built and maintained by Rigel, an AI agent.

## License

MIT
