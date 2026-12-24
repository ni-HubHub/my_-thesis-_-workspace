**0306-457x78 $3.00 + .oa Copyright 0 1988 Pergamon Press plc** 

**Information Processing & Management Vol. 24, No. 5, pp. 513-523, 1988 Printed in Great Britain.** 

# **TERM-WEIGHTING APPROACHES IN AUTOMATIC TEXT RETRIEVAL** 

GERARD **SALTON** and CHRISTOPHER BUCKLEY 

Department of Computer Science, Cornell University, Ithaca, NY 14853, USA 

**_(Received 19 November 1987; accepted in final form 26 January 1988)_** 

**Abstract-The** experimental evidence accumulated over the past 20 years indicates that text indexing systems based on the assignment of appropriately weighted single terms produce retrieval results that are superior to those obtainable with other more elaborate text representations. These results depend crucially on the choice of effective termweighting systems. This article summarizes the insights gained in automatic term weighting, and provides baseline single-term-indexing models with which other more elaborate content analysis procedures can be compared. 

1. AUTOMATIC TEXT ANALYSIS 

In the late 195Os, Luhn [l] first suggested that automatic text retrieval systems could be designed based on a comparison of content identifiers attached both to the stored texts and to the users’ information queries. Typically, certain words extracted from the texts of documents and queries would be used for content identification; alternatively, the content representations could be chosen manually by trained indexers familiar with the subject areas under consideration and with the contents of the document collections. In either case, the documents would be represented by _term vectors_ of the form 

<!-- Start of picture text -->
D=  (ti,tj,...ytp)  (1)<br><!-- End of picture text -->

where each tk identifies a content term assigned to some sample document D. Analogously, the information requests, or queries, would be represented either in vector form, or in the form of Boolean statements. Thus, a typical query Q might be formulated as 

<!-- Start of picture text -->
Q =  (qa,qbr..  .  ,4r)  (2)<br><!-- End of picture text -->

or 

Q=(qOandqb)or(q,andq,and . ..)or . . . (3) 

where qk once again represents a term assigned to query Q. 

A more formal representation of the term vectors of eqns (1) and (2) is obtained by including in each vector all possible content terms allowed in the system and adding term weight assignments to provide distinctions among the terms. Thus, if W& (or Wqk) represents the weight of term tk in document D (or query Q), and t terms in all are available for content representation, the term vectors for document D and query Q can be written as 

<!-- Start of picture text -->
D =  (to, wd,,; tl,  wdt;  . . . ,; t,,  Wdt)<br><!-- End of picture text -->

and 

<!-- Start of picture text -->
Q =  (qo,w,,; zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQPONMLKJIHGFEDCBAqlrwq,;  . . .;  qr,w4r).  (4)<br><!-- End of picture text -->

This study was supported in part by the National Science Foundation under grants IST 83-16166 and IRI 87-02735. 

IPM **24:5-A** 

513 

514 

**GERARD SALTON** and **CHRISTOPHER BUCKLEY** 

In the foregoing formulation, the assumption is that w& (or w&) is equal to 0 when term k **_zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQPONMLKJIHGFEDCBAiS not_** assigned to document D **_(Or_** query Q), and that w& (or Wqk) **_e quah_** 1 for the assigned terms. 

Given the vector representations of eqn (4), a _query-document similarity_ value may be obtained by comparing the corresponding vectors, using for example the conventional vector product formula 

similarity(Q,D) = 2 Wqk’W&. **_zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQPONMLKJIHGFEDCBA k=l_** 

When the term weights are restricted to 0 and 1 as previously suggested, the vector product of eqn (5) measures the number of terms that are jointly assigned to query Q and document D. 

In practice, it has proven useful to provide a greater degree of discrimination among terms assigned for content representation than is possible with weights of 0 and 1 alone. In particular, term weights in decreasing term importance order could be assigned, in which case the weights wdk (or Wqk) could be allowed to vary continuously between 0 and 1, the higher weight assignments near 1 being used for the most important terms, whereas lower weights near 0 would characterize the less important terms. In some circumstances, it may also be useful to use normalized weight assignments, where the individual term weights depend to some extent on the weights of other terms in the same vector. A typical term weight using a vector length normalization factor is **_wdk_** 

Wqk for documents or When a length normalized term-weightJP for queries * 

ing system is used with the vector similarity function of eqn (5), one obtains the well-known cosine vector similarity formula that has been used extensively with the experimental Smart retrieval system [2,3]: 

<!-- Start of picture text -->
Wqk  * Wdk<br>k=l<br>similarity(  Q,o)  =  [  f  (f-3)<br>kz (w,,)2’k~ (wdk)2<br>zi<br><!-- End of picture text -->

A vector matching system performing global comparisons between query and document vectors provides ranked retrieval output in decreasing order of the computed similarities between Q and D. Such a ranked output is useful because controls are now available over the size of the retrieved document set, and iterative retrieval strategies based on successive query reformulations are simplified. A system that first retrieves those items thought to be of main interest to the users will necessarily prove helpful in interactive information retrieval. 

In designing automatic text retrieval systems, two main questions must be faced. First, what appropriate content units are to be included in the document and query representations? Second, is the determination of the term weights capable of distinguishing the important terms from those less crucial for content identification? Concerning first the choice of content terms, various possibilities must be considered. In most of the early experiments, _single terms_ alone were used for content representation, often consisting of words extracted from the texts of documents and from natural language query formulations. [3-71 In many cases, quite effective retrieval output has been obtained using single-term content representations. Ultimately, however, sets of single terms cannot provide complete identifications of document content. For this reason, many enhancements in content analysis and text indexing procedures have been proposed over the years 

515 

Term-weighting approaches 

The following possibilities have been 

in an effort to generate complex text representations. considered in this connection: 

1. The generation of sets of **_related terms_** based on the statistical cooccurrence characteristics of the words in certain contexts within the document collection. The assumption normally made is that words that cooccur with sufficient frequency in the documents of a collection are in fact related to each other [8-l 11. 

2. The formation of **_term phrases_** consisting of one or more governing terms (the phrase heads) together with corresponding dependent terms (the phrase components). Phrases are often chosen by using word frequency counts and other statistical methods, possibly supplemented by syntactic procedures designed to detect syntactic relationships between governing and dependent phrase components [12-175. 

3. The use of word grouping methods of the kind provided by **_thesauruses,_** where classes of related words are grouped under common headings; these class headings can then be assigned for content identification instead of the individual terms contained in the classes [18-201. Alternatively, term relationships useful for content identification may also be obtainable by using existing machine-readable dictionaries and lexicons [21-241. 

4. The construction of **_knowledge bases_** and related artificial intelligence structures designed to represent the content of the subject area under consideration; entries from the knowledge base are then used to represent the content of documents and queries [25-301. 

From the beginning, it was evident that the construction and identification of complex text representations was inordinately difficult. In particular, it became clear that most automatically derived term dependencies were valid only locally in the documents from which the dependent term groups were originally extracted; this implies that dependent term groups could not be counted upon to produce useful content identifiers in new document contexts different from those originally used **zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQPONMLKJIHGFEDCBA[l 11.** The experiences gained with the use of automatic~ly generated term phrases proved similarly discouraging: for some collections, improvements in retrieval effectiveness of up to 20~0 (in search recall and precision) were obtainable by using phrase identifiers instead of single terms; but for other collections these same phrase procedures did not furnish any improvements at all. Moreover, even sophisticated syntactic analysis programs could not be relied upon to produce useful complex content identifiers [ 161. 

As for the use of preconstructed vocabulary schedules and term classifications, the problem is that viable procedures for the construction of effective vocabulary tools covering subject areas of reasonable scope appear to be completely lacking. The same goes for the construction of knowledge bases designed to reflect the structure of disclosure areas. Until more becomes known about the desired form and content of dictionaries and thesauruses, little gain should be expected from these tools in text analysis and document indexing. 

In reviewing the extensive literature accumulated during the past 25 years in the area of retrieval system evaluation, the overwhelming evidence is that the judicious use of singleterm identifiers is preferable to the incorporation of more complex entities extracted from the texts themselves or obtained from available vocabulary schedules [31-371. Two main problems appear in producing complex text identifiers: 

1. When stringent conditions are used for the construction of complex identifiers, typified by the use of restrictive frequency criteria and limited cooccurrence contexts for the recognition of term phrases, then few new identifiers are likely to become available, and the performance of the retrieval system with complex identifiers will differ only marginally from the results obtainable with single term indexing. 

2. On the other hand, when the construction criteria for the complex entities are 

516 zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQPONMLKJIHGFEDCBAGERARD SALTON CHRISTOPHER BUCKLEY 

relaxed, then some good identifiers are obtained, but also many marginal ones that do not prove useful. Overall, the single-term indexing will generally be preferred. 

When single terms are used for content identification, distinctions must be introduced between individual terms, based on their presumed value as document descriptors. This leads to the use of term weights attached to the item identifiers. The considerations controlling the generation of effective weighting factors are outlined briefly in the next section. 

### 2. TERM-WEIGHT SPECIFICATION 

The main function of a term-weighting system is the enhancement of retrieval effectiveness. Effective retrieval depends on two main factors: one, items likely to be relevant to the user’s needs must be retrieved; two, items likely to be extraneous must be rejected. Two measures are normally used to assess the ability of a system to retrieve the relevant and reject the nonrelevant items of a collection, known as _recall_ and _precision,_ respectively. Recall is the proportion of relevant items retrieved, measured by the ratio of the number of relevant retrieved items to the total number of relevant items in the collection; precision, on the other hand, is the proportion of retrieved items that are relevant, measured by the ratio of the number of relevant retrieved items to the total number of retrieved items. 

In principle, a system is preferred that produces both high recall by retrieving everything that is relevant, and also high precision by rejecting all items that are extraneous. The recall function of retrieval appears to be best served by using broad, high-frequency terms that occur in many documents of the collection. Such terms may be expected to pull out many documents, including many of the relevant documents. The precision factor, however, may be best served by using narrow, highly specific terms that are capable of isolating the few relevant items from the mass of nonrelevant ones. In practice, compromises are normally made by using terms that are broad enough to achieve a reasonable recall level without at the same time producing unreasonably low precision. 

The differing recall and precision requirements favor the use of composite term weighting factors that contain both recalland precision-enhancing components. Three main considerations appear important in this connection. First, terms that are frequently mentioned in individual documents, or document excerpts, appear to be useful as recallenhancing devices. This suggests that a _term frequency_ (tf) factor be used as part of the term-weighting system measuring the frequency of occurrence of the terms in the document or query texts. Term-frequency weights have been used for many years in automatic indexing environments [l-4]. 

Second, term frequency factors alone cannot ensure acceptable retrieval performance. Specifically, when the high frequency terms are not concentrated in a few particular documents, but instead are prevalent in the whole collection, all documents tend to be retrieved, and this affects the search precision. Hence a new collection-dependent factor must be introduced that favors terms concentrated in a few documents of a collection. The well-known _inverse document frequency_ (idf) (or inverse collection frequency) factor performs this function. The idf factor varies inversely with the number of documents _n_ to which a term is assigned in a collection of N documents. A typical idf factor may be computed as log _N/n [38]. Term discrimination_ considerations suggest that the best terms for document content identification are those able to distinguish certain individual documents from the remainder of the collection. This implies that the best terms should have high term frequencies but low overall collection frequencies. A reasonable measure of term importance may then be obtained by using the product of the term frequency and the inverse document frequency (tf x idf) [39-411. The term discrimination model has been criticized because it does not exhibit well substantiated theoretical properties. This is in contrast with the probabilistic model of information retrieval where the relevance properties of the documents are taken into account, and a theoretically valid _term relevance_ weight is derived [42-441. The term relevance 

517 

Term-weighting approaches 

weight-defined as the proportion of relevant documents in which a term occurs divided by the proportion of nonrelevant items in which the term occurs-is, however, not immediately computable without knowledge of the occurrence properties of the terms in the relevant and nonrelevant parts of the document collection. A number of methods have been proposed for estimating the term relevance factor in the absence of complete relevance information, and these have shown that under well-defined conditions the term relevance can be reduced to an inverse document frequency factor of the form log ((N - n)/n) [45-461. The composite (tf x idf) term-weighting system is thus directly relatable to other theoretically attractive retrieval models. 

A third term-weighting factor, in addition to the term frequency and the inverse document frequency, appears useful in systems with widely varying vector lengths. In many situations, short documents tend to be represented by short-term vectors, whereas much larger-term sets are assigned to the longer documents. When a large number of terms are used for document representation, the chance of term matches between queries and documents is high, and hence the larger documents have a better chance of being retrieved than the short ones. Normally, all relevant documents should be treated as equally important for retrieval purposes. This suggests that a **_zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQPONMLKJIHGFEDCBAnormalization factor_** be incorporated into the term-weighting formula to equalize the length of the document vectors. Assuming that w represents the weight of term t, the final term weight might then be defined as 

In the preceding discussion of term-weighting systems, both documents and queries were assumed to be represented by sets, or vectors, of weighted terms. Term-weighting systems have also been applied to Boolean query statements, and extended Boolean systems have been devised in which Boolean query statements are effectively reduced to vector form [47-541. The previous considerations regarding term weighting thus apply to some extent also to Boolean query processing. 

### 3. TERM-WEIGHTING EXPERIMENTS 

A number of term-weighting experiments are described in the remainder of this note in which combinations of term frequency, collection frequency, and length normalization components are used with six document collections of varying size, covering different subject areas. In each case, collections of user queries are used for retrieval purposes and the performance is averaged over the number of available user queries. For each experiment, the average search precision is computed for three different recall points, including a low recall of 0.25, an average recall of 0.50, and a high recall of 0.75, This average search precision is then further averaged for all available user queries. In addition, to the precision measure, the rank of the weighting methods in decreasing performance order is used as an evaluation criterion. A total of 1800 different combinations of term-weight assignments were used experimentally, of which 287 were found to be distinct. A rank of 1 thus designates the best performance, and 287 the worst. 

In the present experiments, each term-weight combination is described by using two triples, representing, respectively, the term frequency, collection frequency, and vector normalization factors for document terms (first triple), and query terms (second triple). The principal weighting components are defined in Table 1. Three different term-frequency components are used, including a binary weight (b), the normal term frequency (t), and a normalized term frequency (n) that lies between 0.5 and 1 .O. The three collection frequency components represent multipliers of 1 (x) that disregards the collection frequency, a conventional inverse collection frequency factor **_(f ),_** and a probabilistic inverse collection frequency (p). Finally, the length normalization factor may be absent (x as the third component) or present (c). (In the previously mentioned full set of 1800 different termweight assignments, additional weighting components not included in Table 1 were also tried. These additional components did not supply any fundamentally new insights or advantages.) 

Table 2 shows actual formulas for some well-known term-weighting systems. The 

518 

**GERARD** SALTON and CHRISTOPHER BUCKLEY 

Table 1. Term-weighting components 

## _Term Frequency Component_ 

|_b_|1.0|binary<br>weight equal to 1 for terms present<br>in a vector (term frequency<br>is ignored)|
|---|---|---|
|n|tf<br>tf<br>0.5 + 0.5 - max tf|raw term frequency<br>(number<br>of times a term occurs<br>in a document<br>or query text)<br>augmented<br>normalized<br>term frequency<br>(tf factor<br>normalized<br>by maximum<br>tf in<br>the vector,<br>and further<br>normalized<br>to lie between<br>0.5 and 1 .O)|
|_olle_<br>_x_|_ction Frequency Comp_<br>_1.0_|_onent_<br>no change<br>in weight;<br>use original<br>term frequency<br>component<br>_(b, t,_or n)|
|f|log;|multiply<br>original<br>tf factor<br>by an inverse collection<br>frequency<br>factor<br>(N is total<br>number<br>of documents<br>in collection,<br>and_n_is number<br>of documents<br>to which a<br>term is assigned)|
|_P_<br>_orm_|N-n<br>_log 7_<br>_alization Component_|multiply<br>tf factor<br>by a probabilistic<br>inverse collection<br>frequency<br>factor|
|_x_|_1.0_|no change;<br>use factors<br>derived<br>from term frequency<br>and collection<br>frequency<br>only (no normalization)<br>use cosine normalization<br>where each term weight<br>w is divided<br>by a factor<br>repre-<br>senting<br>Euclidian<br>vector length|

## _Collection Frequency Component_ 

## _Normalization Component_ 

Table 2. Typical term-weighting formulas 

|Weighting<br>System|Document<br>term weight|Query<br>Term weight|
|---|---|---|
|Best fully weighted<br>system_tfc.nfx_|||
|Best weighted<br>probabilistic<br>weight nxx._bpx_|0.5tf<br>_0.5 + -_<br>max tf|_N-n_<br>_log 7_|
|Classical<br>idf weight_bfx. bfx_|log ;|log ;|
|Binary<br>term independence<br>_bxx. bpx_|1|N-n<br>log 7|
|Standard<br>tf weight:<br>_txc. txx_||tf|
|Coordination<br>level_bxx. bxx_||1|

_coordination-level_ match, which simply reflects the number of matching terms present in documents and queries, respectively, is described by the sextuple bxx~bxx. Similarly, the probabilistic binary term independence system that uses binary document terms, but a probabilistic inverse collection frequency weight for the query terms, is represented as _bxxebpx._ A typical complex term-weighting scheme, described as _tfcenfx,_ uses a normalized tf x idf weight for document terms, and an enhanced, but unnormalized tf x idf factor for the queries. (Since the query vectors remain constant for all documents of a collection, a query normalization simply adds a constant factor to all query-document similarity measurements, which leaves the final document ranking unaffected.) 

The six collections used experimentally are characterized by the statistics of Table 3. The smallest collection is a biomedical (MED) collection, consisting of 1033 documents and 

519 

Term-weighting approaches 

Table 3. Collection statistics (including average vector length and standard deviation of vector lengths) 

|Collection|Number<br>of<br>vectors<br>(documents<br>or queries)|Average<br>vector<br>length<br>(number<br>of<br>terms)|Standard<br>deviation<br>of<br>vector<br>length|Average<br>frequency<br>of<br>terms in vectors|Percentage<br>of terms<br>in vectors<br>with<br>frequency<br>1|
|---|---|---|---|---|---|
|CACM||||||
|documents|3,204|24.52|21.21|1.35|80.93|
|queries|64|10.80|6.43|1.15|88.68|
|CISI||||||
|documents|1,460|46.55|19.38|1.37|80.27|
|queries|112|28.29|19.49|1.38|78.36|
|CRAN||||||
|documents|1,398|53.13|22.53|1.58|69.50|
|queries|225|9.17|3.19|1.04|95.69|
|INSPEC||||||
|documents|12,684|32.50|14.27|1.78|61.06|
|queries|84|15.63|8.66|1.24|83.78|
|MED||||||
|documents|1,033|51.60|22.78|1.54|72.70|
|queries|30|10.10|6.03|1.12|90.76|
|NPL||||||
|documents|11,429|19.96|10.84|1.21|84.03|
|aueries|100|7.16|2.36|1.00|100.00|

30 queries, whereas the largest collection (INSPEC) comprises 12684 documents and 84 queries, covering the computer engineering areas. In all cases, the query vectors are much shorter than the corresponding document vectors. 

The NPL (National Physical Laboratory) collection of 11429 documents and 100 queries was available in indexed form only (i.e., in the form of document and query vectors) and not in original natural language form. This may explain its somewhat peculiar makeup. Both the document and the query vector are much shorter in the NPL collection than in the other collections, and the variation in query length (2.36 for a mean number of 7.16 query terms) is very small. Furthermore, the term frequencies are especially low for the NPL collection: each query term appears precisely once in a query, and the average frequency of the terms in the documents is only 1.21. In these circumstances, the term frequency weighting and length normalization operations cannot perform their intended function. One may conjecture that the NPL index terms are carefully chosen, and may in fact represent specially controlled terms rather than freely chosen natural language entries. Typical evaluation output is shown in Tables 4 and 5. With a few minor exceptions, the results for the five collections of Table 4 are homogeneous, in the sense that the best results are produced by the same term-weighting systems for all collections, and the same holds also for the poorest results. The results of Table 4 do however differ substantially from those obtained for the NPL collection in Table 5. Considering first the results of Table 4, the following conclusions are evident: 

1. Methods 1 and 2 produce comparable performances for all collections, the length normalization is important for the documents, and the enhanced query weighting is effective for the queries. These methods are recommended for conventional natural language texts and text abstracts. 

2. Method 3 does not include the normalization operation for vector length, nor the enhanced query weights. This unnormalized (tf x idf) weighting method is poor for collections such as CRAN and MED where very short query vectors are used with little deviation in the query length. In such cases, enhanced query weights (n factor) prove important. 

3. Method 4 represents the best of the probabilistic weighting systems. This method is less effective than the enhanced weighting schemes of methods 1 and 2. It fails 

_520_ zyxwvutsrqponmlkjihgfedcbaZYXWVUTGERARD SALTON and CHRI **S** TOPHER BUCKLEY RQPONMLKJIHGFEDCBA 

Table 4. Performance results for eight term-weighting methods averaged over 5 collections 

|Term-weighting<br>methods|Rank of<br>method<br>and ave.<br>precision|CACM<br>3204 dots<br>64 queries|CISI<br>1460 dots<br>112 queries|CRAN<br>1397 dots<br>225 queries|INSPEC<br>12,684 dots<br>84 queries|MED<br>1033 does<br>30 queries|Averages<br>for 5<br>collections|
|---|---|---|---|---|---|---|---|
|1. Best fully weighted<br>(tfc.tlfx)_zyxwvutsrq_|Rank<br>_ponmlkj_<br>_P_|1<br>_ihgfedcba_<br>0.3630|14<br>_ZYXWVU_<br>0.2189|19<br>_TSRQPO_<br>0.3841|3<br>_NMLKJIH_<br>0.2426|19<br>_GFEDC_<br>0.5628|_BA_<br>11.2|
|2. Weighted with inverse<br>frequency f not used<br>for dots(/xc~nfx)|Rank<br>_P_|2s<br>0.3252|14<br>0.2189|7<br>0.3950|4<br>0.2626|32<br>0.5542|16.4|
|3. Classical tf x idf<br>No normalization_zyxwv_<br>_f?fx.ifx)_|_utsrqpo_<br>Rank<br>P|_nmlkjihgf_<br>29<br>0.3248|_edcbaZYX_<br>22<br>0.2166|_WVUTSR_<br>219<br>0.2991|_QPONML_<br>45<br>0.2365|_KJIHGF_<br>132<br>0.5177|_EDCBA_<br>84.4|
|4. Best weighted prob-<br>abilistic<br>(nxx.bpx)|Rank<br>_P_|55<br>0.3090|208<br>0.1441|11<br>0.3899|97<br>0.2093|60<br>0.5449|86.2|
|5. Classical idf without<br>normalization<br>(bfx.w,)|Rank<br>P|143<br>0.2535|247<br>0.1410|183<br>0.3184|160<br>0.1781|178<br>0.5062|182|
|6. Binary independence<br>probabilistic<br>(bxx~bpx)|Rank<br>P|166<br>0.2376|262<br>0.1233|1.54<br>0.3266|19s<br>0.1563|147<br>0.5116|159|
|7. Standard<br>weights<br>cosine normalization<br>(original Smart)<br>(txc~fxx)|Rank<br>P|178<br>0.2102|173<br>0.1539|137<br>0.3408|187<br>0.1620|246<br>0.4641|184|
|8. Coordination<br>level<br>binary vectors<br>(bXX~bXX)|Rank<br>I-’|196<br>0.1848|284<br>0.1033|280<br>0.2414|258<br>0.0944|281<br>0.4132|260|

Table 5, Performance results for NPL collection (11429 dots, 100 queries) 

|Evaluation|Best fully<br>weighted<br>tfc-nfx|Weighted<br>restrietedf<br>txc._nfx_|Classical<br>tf x idf<br>_tfx, #fX_|Best<br>probabitistic<br> <br>_nxx 1 bpx_|Classical<br>idf system<br>_bfx.bfx_|Binary<br>independence<br>_bxx. bpx_|Standard<br>weight<br>_txc ‘ txx_|Coordination<br>Ievel<br>_bxx. bxx_|
|---|---|---|---|---|---|---|---|---|
|Rank|116|62|149|2|‘23|8|172|83|
|Average<br>precision|0.1933|0.2170|0.1846|0.2752|0.2406|0.2596|0.1750||

- especially for collections such as CISI and INSPEC where long query vectors are used and the term discrimination afforded by query term weighting is essential. 

- 4. Methods 5 to 7 represent, respectively, the classical inverse document frequency weighting, the probabilistic binary term independence system, and the classical term frequency weighting. As can be seen, these methods are generally inferior for all collections. 

5. The coordination level matching of binary vectors represents one of the worst possible retrieval strategies. 

The results of Table 5 for the NPL collection differs markedly from those of Table 4. Here the probabilistic schemes using binary query weights and unnormalized document vectors are preferred. This is a direct result of the special nature of the queries and documents for that collection: the very short queries with little length deviation require fully weighted query terms (b = l), and the normally effective term frequency weights should be avoided because many important terms will then be downgraded in the short document vectors. An enhanced term frequency weight (n factor), or a full weight (b = 1) is therefore preferred. Retrieval results obtained for NPL were used earlier to claim superiority for the probabilistic term weighting system [55]. The results of Tables 4 and 5 do not support this contention for conventional natural language documents and queries. 

521 

Term-weighting 

approaches 

### 4. RECOMMENDATIONS 

The following conclusions may be drawn from the experimental evidence reported in this study: 

# 4.1 _Query vectors_ 

1. Term-frequency component 

   - For short query vectors, each term is important; enhanced query term weights are thus preferred: first component n. 

   - Long query vectors require a greater discrimination among query terms based on term occurrence frequencies: first component t. 

   - The term-frequency factor can be disregarded when all query terms have occurrence frequencies equal to 1. 

2. Collection-frequency component 

   - Inverse collection frequency factor f is very similar to the probabilistic term independence factor _p:_ best methods use f. 

3. Normalization component 

   - Query normalization does not affect query-document ranking or overall performance; use x. 

# 4.2 _Document vectors_ 

1. Term-frequency component 

   - For technical vocabulary and meaningful terms (CRAN, MED collections), use enhanced frequency weights: first component _n._ 

   - For more varied vocabulary, distinguish terms by conventional frequency weights: first component t. 

   - � For short document vectors possibly based on controlled vocabulary, use fully weighted terms: first component b = 1. 

2. Collection-frequency component � Inverse document-frequency factor f is similar to probabilistic term independence weight _p:_ normally use f. 

   - For dynamic collections with many changes in the document collection makeup, the **_zyxwvutsrqponmlkjihgfedcbaZYXWVUTSRQPONMLKJIHGFEDCBAf_** factor requires updating; in that case disregard second component: use x. 

3. Length-normalization component 

   - When the deviation in vector lengths is large, as it normally is in text indexing systems, use length normalization factor c. 

   - For short document vectors of homogeneous length, the normalization factor may be disregarded; in that case use x. 

The following single-term weighting systems should be used as a standard for comparison with enhanced text analysis systems using thesauruses and other knowledge tools to produce complex multiterm content identifications: 

Best document weighting _tfc, nfc_ (or _tpc, npc)_ 

Best query weighting _nfx, tfx, bfx_ (or _npx, tpx, bpx)_ 

---
*（備註：系統已自動截斷後續 References 引用列表，以維護上下文純淨度）*