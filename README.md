# KARMA Presentation

A 15-minute bioinformatics presentation on the KARMA framework for knowledge graph enrichment using multi-agent LLM systems.

## Overview

This presentation covers a research paper on **KARMA** (Knowledge Augmentation framework with Robust Multi-agent Architecture), which addresses the challenge of automated knowledge graph enrichment from scientific literature.

### Key Topics

- Multi-agent LLM architecture for knowledge extraction
- Specialized agents: Ingestion, Reader, Summarizer, Entity Extraction, Relationship Extraction, Schema Alignment, Conflict Resolution, Evaluator, Integration
- Quality evaluation framework (confidence, clarity, relevance metrics)
- Performance across genomics, proteomics, and metabolomics domains
- Experimental results comparing GLM-4, GPT-4o, and DeepSeek-v3 backbones
- Ablation studies demonstrating the importance of each agent

## Starting the Presentation

### Quick Start

Simply run the provided shell script:

```bash
./start_presentation.sh
```

The presentation will be available at: **http://localhost:3030/presentation.html**

### Manual Start

Alternatively, start a simple HTTP server:

```bash
python3 -m http.server 3030
```

Then open your browser to: **http://localhost:3030/presentation.html**

## Presentation Controls

- **Arrow Right / Space**: Next slide
- **Arrow Left**: Previous slide
- **F**: Toggle fullscreen
- **ESC**: Exit fullscreen

The presentation includes **16 slides** designed for a 15-minute talk.

## Testing

End-to-end testing is implemented using Playwright:

```bash
# First, ensure the presentation server is running in one terminal:
python3 -m http.server 3030

# Then, in another terminal, run the tests:
npm run test:e2e
```

The test suite verifies:
- Presentation loads correctly
- Navigation between slides works
- All slides are accessible
- Slide numbers and controls function properly

## Project Structure

```
.
├── presentation.html      # The Reveal.js presentation
├── prompt.md              # Original project requirements
├── start_presentation.sh  # Shell script to start the presentation
├── e2e.spec.ts            # Playwright end-to-end tests
├── playwright.config.ts   # Playwright configuration
├── package.json           # NPM dependencies
└── sources/
    └── paper.pdf          # Original research paper (provided)
```

## Technologies Used

- **Reveal.js**: Modern HTML5 presentation framework
- **Playwright**: End-to-end testing framework
- **Node.js**: Package management and testing runtime
- **Python 3**: Simple HTTP server for presentation delivery

## Presentation Highlights

### Slide Breakdown

1. **Title Slide** - Introduction to KARMA
2. **Overview** - Problem, solution, and domains
3. **Why KARMA?** - Challenges and scale of the problem
4. **Architecture** - The nine-agent system
5. **Quality Evaluation** - Metrics framework
6. **Experimental Setup** - Data sources and LLM backbones
7. **DeepSeek-v3 Results** - Performance across domains
8. **Key Findings** - Main takeaways
9. **Ablation Study** - Impact of each agent
10. **Genomics Examples** - Gene-disease relationships
11. **Proteomics Examples** - Protein-protein interactions
12. **Metabolomics Examples** - Cellular pathways
13. **Limitations** - Current constraints
14. **Future Directions** - Next steps
15. **Takeaways** - Multi-agent advantage and practical impact
16. **Thank You** - Questions and references

### Target Audience

The presentation is designed for a **bioinformatics group** with:
- Familiarity with knowledge graphs and ontologies
- Understanding of LLMs and agent systems
- Interest in automated literature processing
- Focus on genomics, proteomics, and metabolomics

### Timing

- **Total duration**: 15 minutes
- **Average per slide**: ~1 minute
- **Key slides**: Architecture, Results, and Takeaways (allow 2-3 minutes each)

## Dependencies

Install dependencies if needed:

```bash
npm install
```

Required packages are listed in `package.json`:
- `reveal.js`: Presentation framework
- `@playwright/test`: End-to-end testing

## Customization

To customize the presentation:

1. Edit `presentation.html` directly
2. Modify slide content in the `<div class="slides">` section
3. Adjust styling in the `<style>` section
4. Update Reveal.js options in the `<script>` section

## Troubleshooting

### Presentation won't load

- Ensure the HTTP server is running on port 3030
- Check that `presentation.html` exists in the current directory
- Verify no other service is using port 3030

### Tests fail

- Ensure the presentation server is running before tests
- Install Playwright browsers: `npx playwright install chromium`
- Check browser compatibility (tests run on Chromium)

### Port conflicts

Change the port in `start_presentation.sh` or when running `python3 -m http.server`:

```bash
python3 -m http.server 8080
```

Then update the test URL accordingly.

## Reference

Based on the research paper:
**"KARMA: Knowledge Augmentation framework with Robust Multi-agent Architecture"**

Evaluating multi-agent LLM systems for knowledge graph enrichment in genomics, proteomics, and metabolomics domains using GLM-4, GPT-4o, and DeepSeek-v3 backbones.