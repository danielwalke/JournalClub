# KARMA Metrics Quick Reference

## Core Metrics (Triple Quality)

### MCon↑ (Mean Confidence)
**What**: Average confidence score for extracted triples
**Formula**: Mean of C(t) where C(t) = σ(Σ αᵢvᵢ)
**Signals**: LLM confidence, cross-doc validation, external DB, source quality
**Example**: 0.846 (DeepSeek-v3 genomics)

### MCla↑ (Mean Clarity)
**What**: How unambiguous/direct each relationship is
**Formula**: Mean of Cl(t) = σ(Σ βᵢcᵢ)
**Factors**: Specificity ("inhibits" vs "associated"), directness, context dependency
**Example**: 0.667 (DeepSeek-v3 genomics)

### MRel↑ (Mean Relevance)
**What**: Domain significance and potential impact
**Formula**: Mean of R(t) = σ(Σ γᵢrᵢ)
**Factors**: Novelty, domain importance, clinical value, citation potential
**Example**: 0.754 (DeepSeek-v3 genomics)

---

## Graph Statistics (Structural Impact)

### ∆Cov↑ (Coverage Gain)
**What**: Number of NEW entities discovered
**Formula**: |E_new - E_existing|
**Example**: 38,230 entities (DeepSeek-v3 genomics)
**Means**: Massive expansion of knowledge coverage

### ∆Con↑ (Connectivity Gain)
**What**: Net increase in node degrees for existing entities
**Formula**: Σ [degree_after(v) - degree_before(v)]
**Example**: 1,765 connections (DeepSeek-v3 genomics)
**Means**: Better integration with existing knowledge

---

## Quality Indicators (Reliability & Usability)

### RCR↓ (Conflict Ratio)
**What**: Fraction of edges removed due to contradictions
**Formula**: edges_removed / edges_generated
**Example**: 0.148 (14.8%) for genomics
**Types**: Direct, partial, external contradictions
**Resolution**: Discard, Flag, or Integrate

### RLC↑ (LLM-based Correctness)
**What**: Fraction judged likely correct by hold-out LLM
**Formula**: # likely correct / # total triples
**Method**: Different LLM than extraction backbone
**Classification**: Likely correct / Uncertain / Likely incorrect
**Example**: 0.831 (83.1% for genomics)

### CQA↑ (QA Coherence)
**What**: Fraction of curated questions answerable via KG traversal
**Formula**: plausible_answers / total_questions
**Method**:
  - 50-100 curated Q&A pairs
  - Varying complexity (single-hop → multi-hop)
  - KG traversal to find answers
  - LLM assesses plausibility
**Example**: 0.612 (61.2% for genomics)

### RHE↑ (Human Evaluation Score)
**What**: Expert validation of subset of triples
**Formula**: Σ expert_score / total_triples
**Method**:
  - Two domain experts (blind evaluation)
  - 50-100 random samples
  - Scale: 0.0-1.0 (Def incorrect → Def correct)
  - Criteria: Factual correctness, semantic precision, domain relevance, utility
**Example**: 0.625 (Genomics experts)

---

## Key Formulas Summary

```
C(t) = σ(α₁v₁ + α₂v₂ + α₃v₃ + ...)
Cl(t) = σ(β₁c₁ + β₂c₂ + β₃c₃ + ...)
R(t) = σ(γ₁r₁ + γ₂r₂ + γ₃r₃ + ...)

∆Cov = |E_new - E_existing|
∆Con = Σ [degree_after(v) - degree_before(v)]

RCR↓ = edges_removed / edges_generated
RLC↑ = # likely correct / # total
CQA↑ = plausible_answers / total_questions
```

Where σ(x) = 1/(1+e⁻ˣ) is the logistic sigmoid function.

---

## Evaluation Methodology

### Automated Metrics
- **LLM-based Verification**: Hold-out LLM judges each triple
- **Graph Analysis**: Structural statistics (∆Cov, ∆Con)
- **Conflict Detection**: Compare against existing KG

### Human Evaluation
- **Expert Review**: Two domain experts
- **Blind Scoring**: No model labels
- **Consensus Building**: Cross-check, resolve disagreements

### Practical Testing
- **QA Coherence**: Curated Q&A pairs requiring KG traversal
- **Range**: Simple lookups to complex multi-hop queries

---

## Performance by Domain & Model

### Genomics (720 papers)

| Metric | Single-Agent | GLM-4 | GPT-4o | DeepSeek-v3 |
|--------|--------------|-------|--------|-------------|
| MCon↑ | - | 0.729 | 0.843 | **0.846** |
| MCla↑ | - | 0.804 | 0.744 | 0.754 |
| MRel↑ | - | 0.716 | 0.640 | 0.667 |
| ∆Cov↑ | - | 4,384 | 4,969 | **38,230** |
| ∆Con↑ | - | 1.083 | 1.131 | **1.765** |
| RCR↓ | - | 0.493 | 0.623 | **0.148** |
| RLC↑ | - | 0.320 | 0.445 | 0.510 |
| CQA↑ | - | 0.472 | 0.589 | 0.612 |
| RHE↑ | - | 0.600 | 0.485 | **0.625** |

### Proteomics (360 papers)

| Metric | Single-Agent | GLM-4 | GPT-4o | DeepSeek-v3 |
|--------|--------------|-------|--------|-------------|
| MCon↑ | - | 0.731 | 0.823 | **0.845** |
| MCla↑ | - | 0.752 | 0.797 | **0.825** |
| MRel↑ | - | 0.609 | 0.613 | **0.682** |
| ∆Cov↑ | - | 5,002 | 6,832 | **7,008** |
| ∆Con↑ | - | 1.150 | 1.173 | **1.468** |
| RCR↓ | - | 0.638 | 0.720 | **0.612** |
| RLC↑ | - | 0.415 | 0.500 | 0.550 |
| CQA↑ | - | 0.547 | 0.583 | **0.613** |
| RHE↑ | - | 0.610 | 0.525 | **0.625** |

### Metabolomics (120 papers)

| Metric | Single-Agent | GLM-4 | GPT-4o | DeepSeek-v3 |
|--------|--------------|-------|--------|-------------|
| MCon↑ | - | 0.701 | 0.802 | 0.790 |
| MCla↑ | - | 0.790 | 0.730 | 0.746 |
| MRel↑ | - | 0.762 | 0.726 | 0.767 |
| ∆Cov↑ | - | 485 | 703 | **1,752** |
| ∆Con↑ | - | 1.077 | 1.159 | **1.811** |
| RCR↓ | - | 0.527 | 0.617 | 0.668 |
| RLC↑ | - | 0.455 | **0.485** | 0.535 |
| CQA↑ | - | 0.537 | 0.471 | 0.480 |
| RHE↑ | - | 0.555 | 0.545 | **0.580** |

**Key**:
- Bold indicates best performance
- ↑ means higher is better
- ↓ means lower is better

---

## Quick Interpretation Guide

| Value | Interpretation |
|-------|---------------|
| MCon 0.8+ | Very reliable extractions |
| MCla 0.8+ | Very clear, direct relationships |
| MRel 0.7+ | High domain significance |
| ∆Cov 10K+ | Massive entity discovery |
| ∆Con 1.0+ | Strong knowledge integration |
| RCR < 0.2 | Good internal consistency |
| RLC 0.8+ | High factual correctness |
| CQA 0.6+ | Good practical utility |
| RHE 0.6+ | Expert-validated quality |

---

## Key Takeaways

1. **No gold standard**: Multi-faceted evaluation (automated + human) needed
2. **Domains matter**: Performance varies significantly (genomics > proteomics > metabolomics)
3. **Trade-offs exist**: Coverage (∆Cov↑) vs Precision (RLC↑)
4. **Model choice matters**: DeepSeek-v3 best for coverage, GPT-4o for precision
5. **Multi-agent wins**: Outperforms single-agent in all metrics
6. **Conflict critical**: RCR important for consistency (15-20% conflicts typical)