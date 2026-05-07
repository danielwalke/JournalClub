---
theme: default
background: https://source.unsplash.com/collection/94734566/1920x1080
class: text-center
highlighter: shiki
lineNumbers: false
info: |
  ## KARMA: A Multi-Agent LLM Framework for Knowledge Graph Enrichment
  Bioinformatics Group Presentation
drawings:
  persist: false
transition: slide-left
title: KARMA
mdc: true
---

# KARMA
## Multi-Agent LLM Framework for Knowledge Graph Enrichment

Bioinformatics Group Presentation

15 Minutes

<div class="pt-12">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    Press Space for next page <carbon:arrow-right class="inline"/>
  </span>
</div>

---
transition: fade-out
---

# Overview

<v-clicks>

- **Problem**: Scientific literature grows exponentially - knowledge graphs (KGs) need automated enrichment
- **Solution**: KARMA - **K**nowledge **A**ugmentation framework with **R**obust **M**ulti-agent **A**rchitecture
- **Key Innovation**: Specialized LLM agents for extraction, validation, and conflict resolution
- **Domains**: Genomics, Proteomics, Metabolomics

</v-clicks>

---
layout: two-cols
---

# Why KARMA?

::left::

<v-clicks>

- **Scale**: Manual curation impossible
- **Accuracy**: LLMs need specialized guidance
- **Conflicts**: Contradictory findings in literature
- **Verification**: Multi-source validation needed

</v-clicks>

::right::

<v-clicks>

- **58.5 articles/day** average new publications in biomedicine
- **Complex relationships** (gene-protein-disease interactions)
- **Domain-specific ontologies** (UMLS, MeSH, SNOMED)

</v-clicks>

---
layout: two-cols
---

# The Nine Agents of KARMA

<v-clicks>

**Ingestion Agents (IA)**: Retrieve and normalize input documents (8.3)
- Processes multiple document formats (LaTeX, HTML, PDF, plain text)
- Extracts and structures raw content
- Handles document metadata and citations

**Reader Agents (RA)**: Parse and segment relevant text sections (8.4)
- Identifies key sections (abstract, methods, results, discussion)
- Filters irrelevant content (acknowledgements, funding)
- Segments text into manageable chunks for downstream processing

**Summarizer Agents (SA)**: Condense relevant sections into shorter domain-specific summaries (8.5)
- Preserves essential information while reducing context length
- Domain-aware summarization (genomics, proteomics, metabolomics)
- Maintains scientific accuracy and precision

**Entity Extraction Agents (EEA)**: Identify and normalize topic-related entities (8.6)
- Extracts named entities (genes, proteins, metabolites, diseases)
- Normalizes entity names using standard ontologies
- Handles abbreviations, synonyms, and variations

**Relationship Extraction Agents (REA)**: Infer relationships between entities (8.7)
- Detects causal, associative, and regulatory relationships
- Identifies interaction types (activate, inhibit, bind, treat)
- Links entities with confidence scores

**Schema Alignment Agents (SAA)**: Align entities and relations to KG schemas (8.8)
- Maps extracted knowledge to standard KG predicates
- Ensures consistency with existing ontology structures
- Validates edge types and constraints

**Conflict Resolution Agents (CRA)**: Detect and resolve logical inconsistencies with existing knowledge (8.9)
- Identifies contradictory facts between new and existing triples
- Weighs evidence quality and source credibility
- Makes informed integration decisions

**Evaluator Agents (EA)**: Aggregate multiple verification signals and decide on final integration (8.10,8.11,8.12)
- Combines confidence, clarity, and relevance scores
- Assesses novelty and redundancy
- Makes final acceptance/rejection decisions

</v-clicks>

---
layout: center
---

# Metrics and Coverage

<v-clicks>

**Coverage Gain**: Number of new entities added to the knowledge graph
- Example: Adding BRCA1 gene to a breast cancer KG

**Connectivity Gain**: New relationships created between existing entities
- Example: Linking BRCA1 to TP53 through regulatory networks

**Example Integration**:
```
Existing knowledge:
BRCA1 --is_a--> tumor suppressor

New extraction:
BRCA1 --associated_with--> DNA repair

Result: KG enriched with additional relationship
```

</v-clicks>

---
layout: center
---

# Ablation Study: Each Agent Matters

<v-clicks>

**Without Summarizer Agent**:
- Quality drops 22.9%
- Example: Extracting from raw 1000-word sections vs. 100-word summaries

**Without Conflict Resolution Agent**:
- Correctness drops 4.9%
- Example: Contradictory drug interactions not detected

**Without Evaluator Agent**:
- Usability drops 9.7%
- Example: Low-confidence triples accepted without proper scoring

</v-clicks>

---
layout: two-cols
---

# Experimental Setup

::left::

**Data Sources:**
- Genomics: 720 papers
- Proteomics: 360 papers
- Metabolomics: 120 papers

**Total: 1,200 papers from PubMed**

::right::

**LLM Backbones Tested:**
- GLM-4 (9B params)
- GPT-4o (72.4 MMLU)
- DeepSeek-v3 (37B MoE)

---

# Example: Extracted Knowledge

<v-clicks>

**Genomics** - EGFR variants in lung cancer:
```
EGFR --causes--> lung adenocarcinoma
  Conf: 0.75 | Rel: 0.40 | Clr: 0.60

Drug treatment example:
MTX-531 --treats--> HNSCC
  Conf: 0.99 | Rel: 0.80 | Clr: 0.50
```

**Proteomics** - Protein-protein interactions:
```
p53 --induces--> apoptosis
  Conf: 0.95 | Rel: 0.70 | Clr: 0.85

MDM2 --interacts_with--> p53
  Conf: 0.95 | Rel: 0.20 | Clr: 0.90
```

**Metabolomics** - Metabolic pathways:
```
G6PD --activates--> NADPH production
  Conf: 0.75 | Rel: 0.80 | Clr: 0.50
```

</v-clicks>

---
layout: two-cols
---

# Limitations

::left::

<v-clicks>

- **Validation**: Primarily LLM-based metrics, limited human expert validation
- **Domain variation**: Metabolomics shows 12% lower QA coherence
- **Cost**: Processing time increases with complexity

</v-clicks>

::right:)

<v-clicks>

- **Sparse relationships**: Rare metabolic pathways difficult to model
- **Clinical threshold**: Expert verification needed before clinical use
- **Scalability**: Large corpora require significant compute resources

</v-clicks>

---
layout: center
class: text-center
---

# Future Directions

<v-clicks>

- Hybrid neuro-symbolic approaches
- Optimized agent coordination protocols
- Domain-specific fine-tuning
- Real-time expert feedback integration
- Cross-domain knowledge transfer

</v-clicks>

---
layout: center
class: text-center
---

# Takeaways

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="text-left p-4 border rounded">

**Multi-Agent Advantage**
- Specialized agents outperform single models
- Conflict resolution improves accuracy
- Scalable to multiple domains

</div>

<div class="text-left p-4 border rounded">

**Practical Impact**
- Automated KG enrichment from literature
- Support for clinical decision systems
- Foundation for AI-driven research

</div>

</div>

---
layout: center
class: text-center
---

# Thank You!

## Questions?

<div class="mt-8 text-sm text-gray-600">

Paper: "KARMA: Knowledge Augmentation Framework with Robust Multi-agent Architecture"

</div>

<div class="mt-4 text-xs text-gray-500">

Evaluation across genomics, proteomics, and metabolomics domains using GLM-4, GPT-4o, and DeepSeek-v3 backbones.

</div>