# Final Presentation with Images - Complete Summary

## Updated Slide Structure (14 slides)

### Slide 1: Title
- KARMA: Multi-Agent LLM Framework for Knowledge Graph Enrichment

### Slide 2: Overview
- Problem, Solution, Key Innovation, Domains

### Slide 3: Why KARMA?
- Challenges and Impact (7+ million articles annually)

### Slide 4: KARMA Architecture Flow **[WITH IMAGE!]🎨**
- ✅ **Integrated**: `Figure 2: System overview of the KARMA multi-agent architecture.png`
- Visual flow showing all 9 agents
- Color-coded explanation of the architecture

### Slide 5a: KARMA Agents Part 1
- IA, RA, SA, EEA, REA with detailed descriptions

### Slide 5b: KARMA Agents Part 2
- SAA, CRA, EA with detailed descriptions

### Slide 6: Quality Evaluation Framework
- Coverage, Connectivity, and Conflict Resolution with examples

### Slide 7: Examples: Extracted Knowledge **[MOVED!🔄]**
- ✅ **Moved from end** to before Results
- Genomics, Proteomics, Metabolomics examples with confidence scores

### Slide 8: Results - DeepSeek-v3 Performance **[WITH TABLE!]📊**
- ✅ **Integrated**: `Table 1: KARMA evaluation metrics across domains and models.png`
- Large metric cards: 38,230 ∆Cov, 0.831 RLC, 2.3× improvement
- Domain-specific results visible in table

### Slide 9: Results - Model Comparison
- DeepSeek-v3 vs GPT-4o vs GLM-4 comparison
- Side-by-side metrics with color coding

### Slide 10: Key Findings
- 4 key findings in color-coded boxes
- Multi-agent advantages, domain performance, LLM importance, conflict resolution

### Slide 11: Ablation Study **[WITH TABLE!]📊**
- ✅ **Integrated**: `Table 2: Ablation study results for KARMA.png`
- Table shows impact of removing each agent
- Explanations for Summarizer (-22.9%), Conflict Resolution (-4.9%), Evaluator (-9.7%)

### Slide 12: Limitations & Challenges **[IMPROVED!]✨**
- 3-column grid with colored boxes (orange, red, purple)
- Validation, Domain Variation, Cost & Scalability
- Each box includes impact/takeaway sections
- Much more visually appealing

### Slide 13: Future Directions **[IMPROVED!]✨**
- 2-column layout with 5 research directions
- Visual boxes with icons and color coding
- Hybrid, Coordination, Fine-tuning, Feedback, Cross-Domain

### Slide 14: Thank You
- Questions, Paper reference, Domain summary

## Images Integrated 🖼️

1. **Figure 2**: System overview of KARMA architecture (Slide 4)
   - `images/Figure 2: System overview of the KARMA multi-agent architecture.png`
   - Shows complete multi-agent pipeline

2. **Table 1**: KARMA evaluation metrics (Slide 8)
   - `images/Table 1: KARMA evaluation metrics across domains and models.png`
   - Complete metrics for Genomics, Proteomics, Metabolomics
   - Comparison across GLM-4, GPT-4o, DeepSeek-v3

3. **Table 2**: Ablation study results (Slide 11)
   - `images/Table 2: Ablation study results for KARMA.png`
   - Shows impact of removing each agent
   - Quality drops for Summarizer, Conflict Resolution, Evaluator

## Key Changes Made

1. ✅ **Integrated Figure 2** - System architecture overview on Slide 4
2. ✅ **Integrated Table 1** - Evaluation metrics on Slide 8
3. ✅ **Integrated Table 2** - Ablation study on Slide 11
4. ✅ **Added figure CSS** - Styling for images with captions
5. ✅ **Moved Examples slide** - From end (Slide 13) to before Results (Slide 7)
6. ✅Improved visual styling** - Table and figure containers with borders and captions
7. ✅ **Fixed slide numbering** - Now properly 1-14

## CSS Added for Images

```css
.figure-container {
    text-align: center;
    margin: 30px 0;
    padding: 20px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 8px;
    border: 1px solid rgba(79, 195, 247, 0.3);
}
.figure-container img {
    max-width: 100%;
    max-height: 500px;
    border-radius: 5px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}
.figure-caption {
    margin-top: 15px;
    font-size: 14px;
    color: #999;
    font-style: italic;
}
.table-container {
    text-align: center;
    margin: 30px 0;
    padding: 20px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 8px;
    border: 1px solid rgba(79, 195, 247, 0.3);
}
.table-container img {
    max-width: 100%;
    max-height: 450px;
    border-radius: 5px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}
```

## Visual Flow

1. **Architecture** (Slide 4) → Shows Figure 2 with system overview
2. **Examples** (Slide 7) → Concrete extracted knowledge triples
3. **Results** (Slide 8) → Table 1 with complete metrics
4. **Comparison** (Slide 9) → Model-by-model breakdown
5. **Key Findings** (Slide 10) → Summary of main takeaways
6. **Ablation** (Slide 11) → Table 2 showing agent importance

## To View Presentation

```bash
./start_presentation.sh
```

Open: **http://localhost:3030/presentation.html**

All images from the `images/` directory are now properly integrated with captions and professional styling!
