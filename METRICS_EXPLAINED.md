# KARMA Evaluation Metrics - Detailed Explanation

## Overview

KARMA employs a comprehensive multi-faceted evaluation framework to assess the quality of enriched knowledge graphs. Since there is no gold-standard dataset for this task, the evaluation combines automated metrics, graph-level analysis, and human expert validation.

## Three Categories of Metrics

### 1. Core Metrics (Quality of Triples)

#### **MCon (Mean Confidence Score)**
- **Definition**: Average confidence scores across all newly added triples
- **Symbol**: MCon↑
- **Purpose**: Reflects the reliability of extracted knowledge
- **Computation**: Mean of confidence scores C(t) for all triples t

##### How Confidence is Calculated

For each extracted triple t, confidence C(t) combines multiple verification signals:

```
C(t) = σ(α₁·v₁ + α₂·v₂ + α₃·v₃ + ...)
```

Where:
- σ(x) = 1/(1+e⁻ˣ) is a logistic sigmoid function
- v₁, v₂, v₃ are verification signals from different sources
- α₁, α₂, α₃ are weights reflecting trustworthiness of each source

##### Verification Signals Include:
1. **LLM-based confidence**: The LLM's own confidence in the extraction
2. **Cross-document validation**: Same relationship found in multiple papers?
3. **External database validation**: Relationship exists in established KGs?
4. **Source quality**: Reputation of the journal/paper
5. **Recurrence**: Relationship mentioned multiple times in same paper

##### Example:
- Extracted triple: "EGFR(→) kinase activity"
- Verification:
  - LLM confidence: 0.9
  - External DB match: 1.0
  - Cross-paper evidence: 0.8
  - Source quality: 0.85
- Weighted sum: 0.7×0.9 + 0.15×1.0 + 0.1×0.8 + 0.05×0.85 = 0.89
- **MCon = 0.89** (high confidence)

---

#### **MCla (Mean Clarity Score)**
- **Definition**: Average clarity scores across all newly added triples
- **Symbol**: MCla↑
- **Purpose**: Measures how unambiguous or direct each relation is
- **Computation**: Mean of clarity scores Cl(t) for all triples t

##### What is Clarity?

Clarity assesses the precision and specificity of the relationship:
- **High clarity**: Direct, explicit, unambiguous relationships
- **Low clarity**: Vague, implicit, or context-dependent relationships

##### Clarity Factors:

1. ** specificity**: How specific is the relationship type?
   - "inhibits" → high clarity
   - "associated with" → low clarity

2. **Directness**: Is the relationship stated explicitly?
   - "Drug X inhibits Protein Y" → high clarity
   - "Drug X affects pathway involving Protein Y" → low clarity

3. **Context**: Is the relationship context-dependent?
   - "Drug X treats Disease Y under condition Z" → lower clarity
   - "Drug X treats Disease Y" → higher clarity

##### Formula:

```
Cl(t) = σ(β₁·c₁ + β₂·c₂ + β₃·c₃ + ...)
```

Where c₁, c₂ are signals for:
- Specificity of relation type
- Syntactic directness
- Context dependency

##### Example:
- "Gene activates protein" → Cl = 0.95 (high specificity, direct statement)
- "Gene associated with protein function" → Cl = 0.70 (vague relation)
- **MCla = 0.825** (average across genomics triples)

---

#### **MRel (Mean Relevance Score)**
- **Definition**: Average relevance scores across all newly added triples
- **Symbol**: MRel↑
- **Purpose**: Captures the domain significance and utility of each triple
- **Computation**: Mean of relevance scores R(t) for all triples t

##### What Makes a Triple "Relevant"?

Relevance measures the potential impact and importance of the knowledge:

1. **Novelty**: Is this new knowledge?
   - First discovery → high relevance
   - Well-established fact → lower relevance

2. **Domain importance**: How critical is this to the field?
   - Drug-disease relationship in major pathway → high relevance
   - Obscure metabolic byproduct → lower relevance

3. **Clinical/utility value**: Does this have practical applications?
   - Therapeutic target → high relevance
   - Theoretical insight → moderate relevance

4. **Citation potential**: Likely to drive future research?
   - Emerging biomarker → high relevance
   - Historical observation → lower relevance

##### Formula:

```
R(t) = σ(γ₁·r₁ + γ₂·r₂ + γ₃·r₃ + ...)
```

Where r₁, r₂ are signals for:
- Novelty detection
- Domain importance score
- Clinical applicability

##### Example:
- "Novel drug target for Alzheimer's" → Rel = 0.95 (high novelty, high clinical value)
- "Gene expresses protein X" → Rel = 0.45 (well-established, known)
- **MRel = 0.72** (average relevance across domain)

---

### 2. Graph Statistics (Structural Impact)

#### **∆Cov (Coverage Gain)**
- **Definition**: Number of newly introduced entities not previously in the KG
- **Symbol**: ∆Cov↑
- **Purpose**: Measures the expansion of knowledge scope
- **Computation**:

```
∆Cov = |E_new - E_existing|
```

Where:
- E_new = set of entities in enriched KG
- E_existing = set of entities in original KG

##### Interpretation:

Higher ∆Cov means the framework discovered many new concepts, indicating:
- Good extraction breadth
- Coverage of novel entities from literature
- Potential new research directions

##### Example:
- Original KG: 10,000 known genes
- After KARMA Genomics: 48,230 entities (includes genes, variants, drugs, diseases)
- **∆Cov = 38,230** new entities

---

#### **∆Con (Connectivity Gain)**
- **Definition**: Net increase in node degrees, summed over all existing entities
- **Symbol**: ∆Con↑
- **Purpose**: Measures enhanced interconnectedness and knowledge integration
- **Computation**:

```
∆Con = Σ [degree_after(v) - degree_before(v)] for all v ∈ V_existing
```

Where degree(v) = number of edges connected to entity v

##### Interpretation:

Higher ∆Con means:
- Existing entities now have more connections
- Better integration of new knowledge with existing
- More pathways and relationships discovered

##### Example:
After KARMA + DeepSeek-v3 on Genomics:

| Entity | Before | After | Change |
|--------|--------|-------|--------|
| EGFR | 15 connections | 45 connections | +30 |
| TP53 | 20 connections | 35 connections | +15 |
| KRAS | 12 connections | 28 connections | +16 |

**∆Con = 30 + 15 + 16 + ... = 1,765**

---

### 3. Quality Indicators (Reliability and Usability)

#### **RCR (Conflict Ratio)**
- **Definition**: Fraction of newly extracted edges removed due to contradictions
- **Symbol**: RCR↓ (lower is better)
- **Purpose**: Measures internal consistency and conflict resolution effectiveness
- **Computation**:

```
RCR = edges_removed_by_ConflictResolutionAgent / edges_generated
```

##### Types of Conflicts Detected:

1. **Direct Contradictions**:
   - "Drug X treats Disease Y" vs "Drug X causes Disease Y"
   - "Gene activates Protein Z" vs "Gene inhibits Protein Z"

2. **Partial Contradictions**:
   - Same entity pair with context-dependent opposite relationships
   - Different doses or subpopulations

3. **External Contradictions**:
   - New triple conflicts with established knowledge in the existing KG

##### Resolution Process:

1. ConflictResolutionAgent uses LLM debate
2. Evaluates evidence from multiple sources
3. Makes one of three decisions:
   - **Discard**: Remove contradicting triple
   - **Flag**: Mark for expert review
   - **Integrate**: Keep both with contextual notes

##### Example:
- Generated: 1,000 triples for Genomics
- Conflicting: 186 triples (detected by ConflictResolutionAgent)
- Removed: 157 triples
- Flagged for review: 29 triples
- **RCR = 157 / 1,000 = 0.157** (15.7% conflict rate)

---

#### **RLC (LLM-based Correctness)**
- **Definition**: Fraction of triples judged as likely correct by a hold-out LLM
- **Symbol**: RLC↑
- **Purpose**: Automated assessment of factual correctness
- **Computation**:

```
RLC = #(likely correct triples) / #(all new triples)
```

##### Methodology:

1. **Separation**: Use a different LLM than the extraction backbone
   - If extracted with GPT-4o, verify with DeepSeek-v3
   - Ensures independence and unbiased judgment

2. **Classification**:
   For each triple (head, relation, tail), the hold-out LLM outputs:
   - ✅ **Likely correct**: Confirmed relationship
   - ❓ **Uncertain**: Needs verification
   - ❌ **Likely incorrect**: Incorrect extraction

3. **Prompting Strategy**:
   ```
   "Evaluate the biomedical triple: 'EGFR --causes--> lung adenocarcinoma'
   Is this relationship likely correct?
   Respond: LIKELY_CORRECT, UNCERTAIN, or LIKELY_INCORRECT
   Brief justification required."
   ```

##### Strengths and Limitations:

**Strengths**:
- Scalable to large numbers of triples
- Leverages LLM's biomedical knowledge
- Quick automated verification

**Limitations**:
- Still subject to LLM biases
- May not catch subtle errors
- Requires domain expertise for calibration

##### Example:
- 9,795 new triples in Genomics (DeepSeek-v3)
- Verified by hold-out LLM
  - 8,136 likely correct
  - 965 uncertain
  - 694 likely incorrect
- **RLC = 8,136 / 9,795 = 0.831** (83.1% correctness)

---

#### **CQA (Question-Answer Coherence)**
- **Definition**: Fraction of domain-specific questions answerable via KG traversal
- **Symbol**: CQA↑
- **Purpose**: Tests practical utility and coherence of the KG
- **Computation**:

```
CQA = #(plausible answers) / #(total curated questions)
```

##### Methodology:

1. **Question Curation**:
   - 50-100 domain-specific questions created
   - Varying complexity:
     - Simple: "What drugs target EGFR?"
     - Multi-hop: "Which drugs target proteins upregulated in lung cancer?"
   - Requires KG traversal (not entity lookup)

2. **Answer Generation**:
   For each question:
   - Traverse the KG to find paths through triples
   - Collect all answer entities satisfying constraints
   - Use LLM to assess answer plausibility

3. **Evaluation**:
   - Answer labeled as:
     - ✅ **Plausible**: Correct answer from KG
     - ❌ **Implausible**: Incorrect or no path found

4. **Scoring**:

   ```
   For each question Q:
     1. Parse Q to identify entities and constraints
     2. Find paths in KG: e₁ --r₁--> e₂ --r₂--> ... --rₙ--> en
     3. Extract answer entities from terminal nodes
     4. Use LLM to judge: plausible or implausible?
   ```
   ```
   CQA = Σ(plausible) / Σ(total questions)
   ```

##### Example Question:

**Question**: "Which drugs target proteins that are upregulated in lung cancer?"

**KG Traversal**:
- lung cancer --upregulates--> EGFR
- lung cancer --upregulates--> KRAS
- EGFR --targeted_by--> Erlotinib
- EGFR --targeted_by--> Gefitinib
- KRAS --targeted_by--> Sotorasib

**Answer Extraction**:
- Erlotinib (via EGFR path)
- Gefitinib (via EGFR path)
- Sotorasib (via KRAS path)

**LLM Judgment**: Plausible ✓

##### Example Results (Genomics):
- 50 curated questions
- 31 questions with plausible answers
- **CQA = 31 / 50 = 0.62** (62% QA coherence)

---

#### **RHE (Human Evaluation Score)**
- **Definition**: Quality assessment by domain experts
- **Symbol**: RHE↑
- **Purpose**: Ultimate validation of knowledge quality
- **Computation**:

```
RHE = Σ(expert_score) / Σ(total triples evaluated)
```

##### Methodology:

1. **Expert Selection**:
   - Two domain experts (e.g., genomics researcher, clinical bioinformatician)
   - Expertise in relevant ontologies and domain knowledge

2. **Sampling**:
   - 50-100 triples randomly sampled per domain
   - Stratified sampling by confidence scores
   - Ensures representative sample

3. **Blind Evaluation**:
   - Evaluate without knowing which model extracted the triple
   - Independent scoring to avoid anchoring bias
   - Cross-check for consistency between experts

4. **Evaluation Criteria**:
   Each expert rates each triple on:
   - **Factual correctness**: Is the statement true?
   - **Semantic precision**: Is the relationship specified correctly?
   - **Domain relevance**: Is this important knowledge?
   - **Practical utility**: Would this be useful for research?

5. **Scoring Scale**:
   - 1.0: Definitely correct
   - 0.75: Likely correct
   - 0.5: Uncertain
   - 0.25: Likely incorrect
   - 0.0: Definitely incorrect

6. **Aggregation**:
   - Average scores across both experts
   - Resolve major discrepancies (difference > 0.5) via discussion
   - Final aggregate score per triple

##### Example Results (Genomics with DeepSeek-v3):
- 100 triples evaluated
- Expert A average: 0.62
- Expert B average: 0.63
- 2 triples with major discrepancy → resolved to 0.5
- Final **RHE = 0.625**

---

## Metric Interpretation Guide

### What High Values Mean

#### High MCon (0.8+)
- Extracted triples are reliable
- Strong consensus across verification signals
- Good LLM calibration

#### High MCla (0.8+)
- Relationships are explicit and direct
- Minimal ambiguity
- Good extraction specificity

#### High MRel (0.7+)
- Knowledge is domain-important
- Potential for clinical/research impact
- Novel, significant discoveries

#### High ∆Cov (thousands)
- Massive entity expansion
- Good coverage of literature
- Many new concepts discovered

#### High ∆Con (1.0+)
- Existing entities better connected
- Strong knowledge integration
- New insights into established relationships

#### Low RCR (< 0.2)
- Good internal consistency
- Few contradictions
- Effective conflict resolution

#### High RLC (0.8+)
- Most triples factually correct
- Good extraction accuracy
- Reliable automated verification

#### High CQA (0.6+)
- Practical utility demonstrated
- KG coherence validated
- Query-answering capability

#### High RHE (0.6+)
- Expert validation of quality
- Trustworthy for biomedical use
- Ready for downstream applications

---

## Trade-offs Between Metrics

### Coverage vs. Precision (∆Cov vs. RLC)

- **High Coverage** (∆Cov↑): Extracts many entities, but may include errors
- **High Precision** (RLC↑): Fewer but more correct triples

**Balance needed**: Real-world applications prioritize different aspects
- Drug discovery: Accept lower precision for high coverage
- Clinical decision support: Require very high RLC (> 0.9)

### Novelty vs. Relevance (∆Cov vs. MRel)

- **High Novelty**: Many new entities discovered
- **High Relevance**: Knowledge is significant to domain

**Trade-off**: Not all novel knowledge is equally useful
- Screening assays: Value high novelty even if lower relevance
- Therapeutic development: Prioritize high relevance

### Clarity vs. Complexity (MCla vs. Knowledge Depth)

- **High Clarity**: Explicit, direct relationships
- **Complex Knowledge**: Involves multi-hop, conditional relationships

**Goal**: Find sweet spot where knowledge is clear but not oversimplified

---

## Domain-Specific Observations

### Genomics
- **High ∆Cov**: Many gene variants, regulatory elements discovered
- **Moderate MCon**: Well-established evidence from many papers
- **RCR**: Moderate (some contradictory findings in literature)
- **Best MRel**: High impact on cancer research, drug targets

### Proteomics
- **Balanced metrics**: Good coverage with strong correctness
- **High MCla**: Protein interactions well-specified
- **Highest RLC**: Protein relationships more consistent
- **CQA**: Strong performance on pathway questions

### Metabolomics
- **Lower ∆Cov**: Fewer metabolites in literature
- **Variable MCon**: Sparse data makes verification harder
- **Higher RCR**: More contradictory metabolic pathway reports
- **Challenging CQA**: Complex multi-step pathways

---

## Summary Table

| Metric | Category | Direction | Good Range | What It Measures |
|--------|----------|-----------|------------|------------------|
| MCon | Core | ↑ | 0.75-0.90 | Reliability of extracted triples |
| MCla | Core | ↑ | 0.75-0.85 | Directness/unambiguity of relations |
| MRel | Core | ↑ | 0.65-0.80 | Domain significance and utility |
| ∆Cov | Graph Stats | ↑ | varies by domain | New entity discovery |
| ∆Con | Graph Stats | ↑ | 1.0-2.5 | Integration enhancement |
| RCR | Quality | ↓ | < 0.20 | Internal consistency |
| RLC | Quality | ↑ | 0.80-0.90 | Factual correctness |
| CQA | Quality | ↑ | 0.55-0.70 | Practical utility |
| RHE | Quality | ↑ | 0.60-0.70 | Expert-validated quality |

---

## Key Takeaways

1. **No Single Metric Suffices**: Multi-faceted approach needed for comprehensive evaluation
2. **Automated + Human**: Combine scalable automated metrics with expert validation
3. **Domain-Specific**: Performance varies significantly across genomics, proteomics, metabolomics
4. **Trade-offs Exist**: Optimize for target use case (research vs. clinical)
5. **Independent Verification**: Use hold-out LLMs and human experts to avoid bias
6. **Practical Testing**: QA coherence validates real-world utility