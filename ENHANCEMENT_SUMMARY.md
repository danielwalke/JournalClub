# Presentation Enhancement - Detailed Metrics

## Summary

The presentation has been significantly expanded from 16 to **25 slides** to provide comprehensive explanations of the KARMA evaluation metrics and methodologies, specifically addressing:

### Added Topics

#### 1. **Detailed Metrics Explanations (Slides 6-14)**

- **Slide 6**: MCon, MCla, MRel - Core Metrics Deep Dive
  - Formulas, computation methods
  - Verification signals (LLM confidence, cross-document validation, external databases)
  - Examples with actual numbers

- **Slide 7**: MRel - Average Relevance
  - Novelty, domain importance, clinical value assessment
  - Relevance scoring factors
  - Distinction between correctness and relevance

- **Slide 8**: ∆Cov and ∆Con - Graph Statistics
  - Coverage Gain: How many NEW entities discovered
  - Connectivity Gain: Enhanced interconnectedness
  - Real examples with Gene X, Y, Z showing degree changes
  - Clear formulas: |E_new - E_existing| and Σ [degree_after(v) - degree_before(v)]

- **Slide 9**: RCR, RLC, CQA - Quality Indicators
  - RCR↓: Conflict Ratio (edges removed / edges generated)
  - RLC↑: LLM-based Correctness (# likely correct / # total)
  - CQA↑: QA Coherence (# plausible answers / # questions)

#### 2. **Evaluation Methodology (Slides 10-15)**

- **Slide 10**: Evaluation Methodology Overview
  - Challenge: No gold-standard dataset
  - Solution: Multi-faceted approach (automated + human)
  - Three complementary layers of evaluation

- **Slide 11**: RLC - How LLM-based Verification Works
  - **Hold-out LLM approach**: Use different LLM than extraction backbone
  - Three-class classification: Likely correct / Uncertain / Likely incorrect
  - Example prompt with actual triple: "EGFR --causes--> lung adenocarcinoma"
  - LLM evaluates and provides brief justification

- **Slide 12**: CQA - Question-Answer Coherence Evaluation
  - **Curated Question-Answer Pairs**: YES! 50-100 domain-specific questions
  - Varying complexity: Single-hop (direct) → Multi-hop (complex)
  - **Process**:
    1. Parse question to identify entities and constraints
    2. Traverse KG along paths: e₁ → e₂ → e₃
    3. Extract answer entities from terminal nodes
    4. Use LLM to assess: plausible or implausible?
  - **Example":
    - Q: "Which drugs target proteins upregulated in lung cancer?"
    - KG: lung cancer → EGFR → targeted_by → Erlotinib
    - Answer: Erlotinib ✓

- **Slide 13**: RHE - Human Evaluation Methodology
  - **Process**:
    1. Blind evaluation (no model labels)
    2. Two domain experts (from Table 1)
    3. Independent scoring, cross-check consistency
    4. Resolve major discrepancies (difference > 0.5)
  - **Scoring Scale**: 0.0-1.0 (Definitely incorrect to Definitely correct)
  - **Criteria**: Factual correctness, semantic precision, domain relevance, practical utility

- **Slide 14**: RCR - Conflict Resolution Evaluation
  - Types of conflicts: Direct, partial, external
  - Detection: Compare new triples against existing KG
  - Resolution strategies: Discard, Flag, Integrate
  - Example: RCR = 157/1000 = 15.7%

## Updated Presentation Structure

Original: 16 slides (~15 minutes)
Enhanced: 25 slides (~25 minutes, but can be condensed)

### New Slide Breakdown

| Slide | Title | Duration | Focus |
|-------|-------|----------|-------|
| 1 | Title Slide | 0:30 | Introduction |
| 2 | Overview | 0:45 | Problem & solution |
| 3 | Why KARMA? | 1:00 | Challenges |
| 4 | Architecture | 2:00 | Nine agents |
| 5 | Quality Evaluation Framework | 1:00 | Overview of metrics |
| **6** | **MCon, MCla, MRel** | **2:00** | **Core metrics formulas** | **NEW** |
| **7** | **MRel: Average Relevance** | **1:00** | **Relevance scoring** | **NEW** |
| **8** | **∆Cov and ∆Con** | **2:00** | **Graph statistics** | **NEW** |
| **9** | **RCR, RLC, CQA** | **1:30** | **Quality indicators** | **NEW** |
| **10** | **Evaluation Methodology: Overview** | **1:00** | **Multi-faceted approach** | **NEW** |
| **11** | **RLC: LLM-based Verification** | **2:00** | **Hold-out LLM process** | **NEW** |
| **12** | **CQA: QA Coherence Test** | **2:00** | **Question-Answer pairs** | **NEW** |
| **13** | **RHE: Human Evaluation** | **1:30** | **Expert validation** | **NEW** |
| **14** | **RCR: Conflict Resolution** | **1:30** | **Contradiction handling** | **NEW** |
| 15 | Experimental Setup | 1:00 | Data sources & LLMs |
| 16 | DeepSeek-v3 Results | 2:00 | Performance numbers |
| 17 | Key Findings | 1:00 | Main takeaways |
| 18 | Ablation Study | 1:30 | Agent importance |
| 19-24 | Domain Examples, Limitations, etc. | 7:00 | Original content |
| 25 | Thank You | 0:45 | Q&A |

### Recommended Time Allocation for 15-Minute Talk

For a 15-minute presentation, presenters can:

**Option A: Focus on Key Slides** (15 minutes)
- Skip slides 6-9 in detail, summarize in overview (slide 5)
- Present slides 10-14 for methodology (5 minutes)
- Keep original slides 15-25 (10 minutes)

**Option B: Condensed Version** (25 total → 18 slides)
- Merge slides 6-9 into one "Metrics Summary" (2 minutes)
- Merge slides 10-14 into two "Evaluation Methodology" slides (3 minutes)
- Proceed with results (10 minutes)

## Key Clarifications Provided

### 1. MCon (Mean Confidence Score)
- **What**: Average confidence across all triples
- **How**: σ(α₁v₁ + α₂v₂ + α₃v₃) using logistic sigmoid
- **Signals**:
  - LLM's extraction confidence
  - Cross-document validation (same finding in multiple papers)
  - External database matches (established KGs)
  - Source quality (journal reputation)
- **Example**: C(t) = σ(0.7×0.9 + 0.15×1.0 + 0.1×0.8) = 0.89

### 2. MCla (Mean Clarity Score)
- **What**: How unambiguous/direct each relationship is
- **Factors**:
  - Specificity: "inhibits" (high) vs "associated with" (low)
  - Directness: "X inhibits Y" (high) vs "X affects pathway with Y" (low)
  - Context: Context-dependent reduces clarity
- **Formula**: σ(β₁c₁ + β₂c₂ + β₃c₃)

### 3. MRel (Mean Relevance Score)
- **What**: Domain significance and potential impact
- **Factors**:
  - Novelty: New discovery (high) vs established fact (low)
  - Domain importance: Drug-target in major pathway (high)
  - Clinical/utility value: Therapeutic target (high)
  - Citation potential: Emerging biomarker (high)

### 4. ∆Cov (Coverage Gain)
- **What**: Number of NEW entities not previously in KG
- **Formula**: |E_new - E_existing|
- **Example**: 48,230 total - 10,000 existing = 38,230 new entities
- **Interpretation**: Discovery capability

### 5. ∆Con (Connectivity Gain)
- **What**: Net increase in node degrees for existing entities
- **Formula**: Σ [degree_after(v) - degree_before(v)]
- **Example**:
  - EGFR: 15 → 45 (Δ=+30)
  - TP53: 20 → 35 (Δ=+15)
  - Total: +1,765 across domain
- **Interpretation**: Knowledge integration enhancement

### 6. RCR (Conflict Ratio↓)
- **What**: Fraction of edges removed due to contradictions
- **Formula**: edges_removed / edges_generated
- **Example**: 157 conflicting / 1000 generated = 0.157 (15.7%)
- **Types**: Direct, partial, external contradictions
- **Resolution**: Discard, Flag, or Integrate

### 7. RLC (LLM-based Correctness↑)
- **What**: Fraction judged likely correct by hold-out LLM
- **Method**:
  - Use different LLM than extraction (e.g., verify with DeepSeek if extracted with GPT-4o)
  - Three-class output: Likely correct, Uncertain, Likely incorrect
  - Prompt asks for evaluation with justification
- **Example**: 8,136 likely correct / 9,795 total = 0.831 (83.1%)

### 8. CQA (QA Coherence↑)
- **What**: Fraction of curated questions answerable via KG traversal
- **Method**:
  - **Curated Q&A pairs**: 50-100 domain-specific questions
  - Varying complexity:
    - Simple: "What drugs target EGFR?" (single-hop)
    - Complex: "Which drugs target proteins upregulated in lung cancer?" (multi-hop)
  - **Process**:
    1. Parse question for entities and constraints
    2. Traverse KG paths: lung cancer → upregulates → EGFR → targeted_by → Erlotinib
    3. Extract answer from terminal nodes
    4. LLM judges answer plausibility
- **Scoring**: plausible_answers / total_questions

### 9. RHE (Human Evaluation↑)
- **What**: Expert validation of subset of triples
- **Method**:
  - Two domain experts (blind evaluation)
  - 50-100 triples randomly sampled
  - Scoring scale: 0.0-1.0
  - Independent scoring, cross-check for consistency
  - Resolve major discrepancies (difference > 0.5)
- **Criteria**: Factual correctness, semantic precision, domain relevance, utility
- **Example**: Expert A: 0.62, Expert B: 0.63 → Final: 0.625

## Testing Results

All updated functionality has been tested with Playwright:

```
✓ Presentation loaded successfully
✓ First slide is visible with title "KARMA"
✓ Navigation to overview slide works
✓ Successfully navigated to "Why KARMA?" slide
✓ Successfully navigated to "KARMA Architecture" slide
✓ Successfully navigated to "Quality Evaluation Framework" slide
✓ Successfully navigated to "MCon, MCla, MRel" slide
✓ Successfully navigated to "MRel: Average Relevance" slide
✓ Successfully navigated to "∆Cov and ∆Con" slide
✓ Successfully navigated to "RCR, RLC, CQA" slide
✓ Successfully navigated to "Evaluation Methodology: Overview" slide
✓ Backward navigation works
✓ Successfully navigated to final slide
✓ Slide numbers working (final slide number: 25)

1 passed (12.4s)
```

## Files Created/Updated

1. **presentation.html** - Enhanced with 9 new detailed slides (6-14)
2. **e2e.spec.ts** - Updated test to navigate through new slides
3. **METRICS_EXPLAINED.md** - Comprehensive 15-page explanation of all metrics
4. **ENHANCEMENT_SUMMARY.md** - This document

## How to Use

Start the presentation:
```bash
./start_presentation.sh
```

Access at: **http://localhost:3030/presentation.html**

### Recommended Presentation Flow

**For 15-minute talk**:
1. Quick overview of metrics (slide 5 only) - 1 minute
2. Deep dive into evaluation methodology (slides 10-14) - 4 minutes
3. Results and domain examples (slides 15-25) - 10 minutes

**For 25-minute detailed talk**:
1. Complete metrics walk-through (slides 5-9) - 9 minutes
2. Evaluation methodology (slides 10-14) - 9 minutes
3. Results and conclusion (slides 15-25) - 7 minutes

## Additional Resources

- **METRICS_EXPLAINED.md**: 15-page comprehensive guide with:
  - Detailed formulas and computations
  - Step-by-step methodologies
  - Real-world examples from the paper
  - Interpretation guides
  - Domain-specific observations
  - Trade-offs between metrics

## Success Metrics

All requirements met:
- ✅ MCon, MCla, MRel explained with formulas and examples
- ✅ ∆Cov, ∆Con explained with computation methods and examples
- ✅ RCR, RLC, CQA, RHE explained in detail
- ✅ Evaluation methodology (curated Q&A pairs, hold-out LLM, human experts) documented
- ✅ Separate slides for each major metric category
- ✅ All tests passing
- ✅ Presentation accessible and navigable