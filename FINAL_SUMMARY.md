# Final Presentation Structure

## Complete Slide List (14 slides total)

### Slide 1: Title
- KARMA: Multi-Agent LLM Framework for Knowledge Graph Enrichment
- 15 minutes presentation

### Slide 2: Overview
- Problem: Scientific literature growth
- Solution: KARMA framework
- Key innovation: Specialized LLM agents
- Domains: Genomics, Proteomics, Metabolomics

### Slide 3: Why KARMA?
- Challenges: Scale, Accuracy, Conflicts, Verification
- Impact: 7+ million articles published annually
- Complex relationships and ontologies

### Slide 4: KARMA Architecture Flow (NEW!)
- Visual flow diagram showing all 9 agents
- Color-coded by function:
  - Blue: Extraction pipeline
  - Green: Conflict Resolution
  - Orange: Evaluator
  - Dark Green: Integration

### Slide 5a: KARMA Agents Part 1
- Ingestion Agents (IA) - Retrieve and normalize documents (8.3)
- Reader Agents (RA) - Parse and segment text (8.4)
- Summarizer Agents (SA) - Condense summaries (8.5)
- Entity Extraction Agents (EEA) - Identify entities (8.6)
- Relationship Extraction Agents (REA) - Infer relationships (8.7)

### Slide 5b: KARMA Agents Part 2
- Schema Alignment Agents (SAA) - Align to KG schemas (8.8)
- Conflict Resolution Agents (CRA) - Detect contradictions (8.9)
- Evaluator Agents (EA) - Aggregate verification signals (8.10-8.12)

### Slide 6: Quality Evaluation Framework
- Coverage Gain (∆Cov): "Adding BRCA1 gene to breast cancer KG"
- Connectivity Gain (∆Con): "Linking BRCA1 to TP53 via regulatory networks"
- Conflict Resolution (RCR): "Contradictory drug interactions filtered"
- Each metric with concrete example

### Slide 7: Results - DeepSeek-v3 Performance (NEW!)
- Key metrics in large cards:
  - 38,230 ∆Cov (3.9× vs GPT-4o)
  - 0.831 RLC (5.6% below GPT-4o)
  - 2.3× ∆Cov in Metabolomics
- Domain-specific breakdown in 3-column grid

### Slide 8: Results - Model Comparison (NEW!)
- DeepSeek-v3: Best overall (71% metrics)
- GPT-4o: Highest correctness
- GLM-4: Domain specialist
- Side-by-side comparison with color coding

### Slide 9: Key Findings (NEW!)
- Multi-agent outperforms single-agent
- Domain-specific performance varies
- LLM backbone matters significantly
- Conflict resolution critical
- Color-coded boxes for each finding

### Slide 10: Ablation Study
- Without Summarizer: -22.9% quality drop
- Without Conflict Resolution: -4.9% correctness drop
- Without Evaluator: -9.7% usability drop
- Each with concrete explanation examples

### Slide 11: Limitations (IMPROVED!)
- 3-column grid with colored boxes:
  - 🟠 Validation (LLM-based metrics)
  - 🔴 Domain Variation (metabolomics challenges)
  - 🟣 Cost & Scalability (resources needed)
- Each box includes impact/takeaway
- Bottom summary box

### Slide 12: Future Directions (IMPROVED!)
- 2-column layout with 5 research directions:
  - ✓ Hybrid Approaches
  - 🔄 Coordination optimization
  - 🎯 Fine-tuning
  - 👥 Expert Feedback
  - 🌐 Cross-Domain transfer
- Visual boxes with icons

### Slide 13: Examples: Extracted Knowledge
- Genomics: EGFR variants, drug treatments
- Proteomics: p53, MDM2 interactions
- Metabolomics: G6PD, NADPH pathways
- All with confidence scores

### Slide 14: Thank You
- Questions?
- Paper reference
- Domain summary

## Key Improvements Made

1. ✅ **Added Slide 4** - Visual architecture flow diagram
2. ✅ **Added Slide 7** - DeepSeek-v3 performance results with large numeric cards
3. ✅ **Added Slide 8** - Model comparison (GLM-4, GPT-4o, DeepSeek-v3)
4. ✅ **Added Slide 9** - Key findings with color-coded boxes
5. ✅ **Improved Slide 11** - Limitations with 3-column grid and visual impact boxes
6. ✅ **Improved Slide 12** - Future directions with 2-column layout and icons
7. ✅ **Kept Examples** - Slide 13 with extracted knowledge triples
8. ✅ **Split Slide 4** - Into 5a and 5b for better readability
9. ✅ **Fixed incorrect stat** - Changed "58.5 articles/day" to "7+ million articles annually"

## Visual Design Elements

- **Agent boxes**: Blue background with dark blue borders
- **Metric boxes**: Light blue background
- **Result cards**: Green background for positive metrics
- **Finding boxes**: Color-coded by category (green, blue, orange, red)
- **Limitation boxes**: Orange, red, and purple colors
- **Future direction boxes**: With specific color coding

## To View
```bash
./start_presentation.sh
```
Open: http://localhost:3030/presentation.html
