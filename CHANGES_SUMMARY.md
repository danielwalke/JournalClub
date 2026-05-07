# Presentation Changes Summary

## Modified Files
- **presentation.html** - Completely rebuilt with new structure
- **start_presentation.sh** - Kept as-is (uses HTTP server)
- **slides.md** - Modified but not used in the actual presentation (kept for reference)

## Slide-by-Slide Changes

### Slide 4a & 4b: KARMA Agents (Split from Slide 4)
**What Changed:**
- Split into 2 slides for better readability
- Removed the image and agent flow visualization
- Added individual boxes for each agent with details:
  - **Ingestion Agents (IA)**: Retrieve and normalize input documents (8.3)
  - **Reader Agents (RA)**: Parse and segment relevant text sections (8.4)
  - **Summarizer Agents (SA)**: Condense sections into domain-specific summaries (8.5)
  - **Entity Extraction Agents (EEA)**: Identify and normalize topic-related entities (8.6)
  - **Relationship Extraction Agents (REA)**: Infer relationships between entities (8.7)
  - **Schema Alignment Agents (SAA)**: Align entities and relations to KG schemas (8.8)
  - **Conflict Resolution Agents (CRA)**: Detect and resolve logical inconsistencies (8.9)
  - **Evaluator Agents (EA)**: Aggregate verification signals (8.10-8.12)

**Layout:**
- Slide 4a: First 5 agents in a 2-column layout with boxes
- Slide 4b: Last 3 agents in a 3-column grid layout with boxes

### Slide 5: Quality Evaluation Framework
**What Changed:**
- Removed the visual framework with all technical metrics
- Kept only 3 key metrics with examples:
  - **Coverage Gain (∆Cov)**: "Adding BRCA1 gene to breast cancer KG"
  - **Connectivity Gain (∆Con)**: "Linking BRCA1 to TP53 via regulatory networks"
  - **Conflict Resolution (RCR)**: "Contradictory drug interactions filtered"

**Layout:**
- 3-column grid layout with boxes for each metric
- Each box includes the metric name, description, and concrete example

### Slide 6: Experimental Setup
**What Changed:**
- No changes to content (kept as-is)
- Shows data sources and LLM backbones tested

### Slide 7: Examples: Extracted Knowledge
**What Changed:**
- **Removed**: All numerical results, metrics values, and DeepSeek-v3 performance data
- **Added**: Only extracted knowledge examples:
  - **Genomics**: EGFR variants in lung cancer with confidence scores
  - **Proteomics**: Protein-protein interactions (p53, MDM2)
  - **Metabolomics**: Metabolic pathways (G6PD, NADPH)

**Layout:**
- 3-column grid layout with code blocks for each domain's examples

### Slide 8: Ablation Study
**What Changed:**
- **Removed**: The table/image visualization
- **Added**: Textual explanations with examples:
  - **Without Summarizer**: Quality drops -22.9% (0.612 → 0.472), example of raw 1000-word sections vs 100-word summaries
  - **Without Conflict Resolution**: Correctness drops -4.9% (0.831 → 0.790), contradictory drug interactions not detected
  - **Without Evaluator**: Usability drops -9.7% (0.668 → 0.603), low-confidence triples accepted without proper scoring

**Layout:**
- 3-column grid layout with boxes for each agent removal scenario

## Total Slides
- Reduced from 25+ slides to 12 slides
- More focused and concise
- Better visual hierarchy with boxes and grids

## Design Improvements
- Used `.agent-box` and `.metric-box` CSS classes for consistent styling
- Color-coded sections (info, success, warning, danger)
- Responsive layout with proper spacing
- Clear visual hierarchy with headers and examples

## How to View
```bash
./start_presentation.sh
```
Then open: http://localhost:3030/presentation.html
