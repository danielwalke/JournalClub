# KARMA Presentation - Comprehensive Structure (29 Slides)

## Git Repository Status
✅ **Initialized**: Git repository with 3 commits
1. Initial commit: Gitignore and basic structure
2. Initial reorganization: Split agents into 3 slides
3. Comprehensive presentation: Final 29-slide version

## Complete Slide Structure

### 📋 INTRODUCTION (Slides 1-5)
1. **Title** - KARMA: Multi-Agent LLM Framework
2. **Overview** - Problem, Solution, Innovation, Domains
3. **Problem Scale** - 7M+ articles annually, 58.5 papers/day
4. **Challenges** - Scale, Accuracy, Conflicts, Verification
5. **Why KARMA?** - Solution and Innovation details

### 🏗️ AGENT STRUCTURE (Slides 6-12)
6. **Architecture Flow** - Figure 2 system overview
7. **Agents Flow Overview** - Visual flow: IA→RA→SA→EEA→REA→SAA→CRA→EA→Integration
8. **Agents Part 1** - Ingestion (IA) and Reader (RA) agents
9. **Agents Part 2** - Summarizer (SA) and Entity Extraction (EEA) agents
10. **Agents Part 3** - Relationship Extraction (REA) and Schema Alignment (SAA) agents
11. **Agents Part 4** - Conflict Resolution (CRA) agent with example
12. **Agents Part 5** - Evaluator (EA) agent with metrics breakdown

### 📊 METRICS (Slides 13-15)
13. **Metrics Overview** - Coverage, Connectivity, Conflict Ratio with formulas
14. **Metrics Examples** - Concrete examples: BRCA1, TP53, Warfarin
15. **Additional Metrics** - RLC, CQA, MCla with explanations

### 💡 EXAMPLES (Slide 16)
16. **Extracted Knowledge Examples** - Genomics, Proteomics, Metabolomics with confidence scores

### 🧪 EXPERIMENTAL SETUP (Slide 17)
17. **Experimental Setup** - Data sources and LLM backbones

### 📈 RESULTS (Slides 18-24)
18. **Results Overview** - DeepSeek-v3 with Table 1
19. **Genomics Results** - DeepSeek-v3 genometrics (38,230 ∆Cov, 0.831 RLC)
20. **Proteomics Results** - DeepSeek-v3 proteomics (0.845 MCon, 1.468 ∆Con)
21. **Metabolomics Results** - DeepSeek-v3 metabolomics (5,840 ∆Cov, 127% vs GPT-4o)
22. **Model Comparison Overview** - GLM-4 vs GPT-4o vs DeepSeek-v3
23. **Ablation Study Results** - Table 2 with agent removal impacts
24. **Ablation Details** - Summarizer (-22.9%), Conflict Resolution (-4.9%), Evaluator (-9.7%)

### 🎯 KEY FINDINGS (Slide 25)
25. **Key Findings** - 4 main takeaways in color-coded boxes

### ⚠️ LIMITATIONS (Slide 26)
26. **Limitations & Challenges** - Validation, Domain Variation, Cost & Scalability

### 🚀 FUTURE DIRECTIONS (Slide 27)
27. **Future Directions** - 5 research areas in 2-column layout

### ✅ TAKEAWAYS (Slide 28)
28. **Takeaways** - Multi-Agent Advantage and Practical Impact

### ❤️ CLOSING (Slide 29)
29. **Thank You** - Questions and paper reference

## 🎨 Design Consistency

### Agent Boxes
All agent slides use consistent `.agent-box` styling:
- **Blue border-left**: Extraction agents (IA, RA, SA, EEA, REA, SAA)
- **Green border-left**: Conflict Resolution (CRA)
- **Orange border-left**: Evaluator (EA)
-Same background, padding, box-shadow across all slides

### Metric Cards
Consistent styling for results and metrics:
- Light blue background with colored borders
- Large value in bold
- Label below value
- Used for all metrics domains

### Color Coding
- **Green** (#4caf50): Success, best performance
- **Blue** (#4fc3f7): Information, info icons
- **Orange** (#ff9800): Warning, second-best
- **Red** (#f44336): Danger, critical issues

## 📊 Images Integrated

1. **Figure 2** - System architecture (Slide 6)
2. **Table 1** - Evaluation metrics (Slide 18)
3. **Table 2** - Ablation study (Slide 23)

## 🎯 Key Improvements Made

1. ✅ **Split content** into 29 focused slides (no 15-slide limit)
2. ✅ **Separate architecture flow** from agents flow
3. ✅ **Consistent agent box styling** across all agent slides
4. ✅ **Split results** into 6 slides (overview + 3 domains + comparison + ablation)
5. ✅ **Detailed metrics coverage** with formulas and examples
6. ✅ **Comprehensive introduction** with 5 detailed slides
7. ✅ **All images integrated** with proper containers and captions

## 📝 How to Use

### Start Presentation:
```bash
./start_presentation.sh
```

### Navigation:
- **Space/→** - Next slide
- **←** - Previous slide
- **F** - Fullscreen
- **ESC** - Exit fullscreen

## 🔄 Git Workflow

All changes committed with descriptive messages:
- Commit 1: Initial setup
- Commit 2: Agent slides with consistent styling
- Commit 3: Expanded to 15 slides
- Commit 4: Final 29-slide comprehensive version

## ✅ Presentation Ready!

Total: **29 slides** covering introduction, agent structure, metrics, examples, results, and limitations comprehensively.

Estimated time: **20-25 minutes** for full presentation.
