

Text as Data: The Promise and Pitfalls of Automatic Content Analysis Methods for Political Texts 

Author(s): Justin Grimmer and Brandon M. Stewart 

Source: Political Analysis, Summer 2013, Vol. 21, No. 3 (Summer 2013), pp. 267-297 Published by: Cambridge University Press on behalf of the Society for Political Methodology 

Stable URL: https://www.jstor.org/stable/24572662 

Accessibility support: 

This file was last remediated 2026-07-27. If you experience accessibility issues with this file, report them here 

JSTOR is a not-for-profit service that helps scholars, researchers, and students discover, use, and build upon a wide range of content in a trusted digital archive. We use information technology and tools to increase productivity and .facilitate new forms of scholarship. For more information about JSTOR, please contact support@jstor.org 

Your use of the JSTOR archive indicates your acceptance of the Terms & Conditions of Use, available at https://about.jstor.org/terms 

and Cambridge University Press are collaborating with JSTOR to digitize, preserve and extend access to _Political Analysis_ 

- 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

political science research. Here lies the promise of automated text analysis: it substantially reduces the costs of analyzing large collections of text. We provide a guide to this exciting new area of research and show how, in many instances, the methods have already obtained part of their promise. But there are 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

<!-- Start of picture text -->
 268 Justin Grimmer and Brandon M. Stewart<br> Acquire Documents ► Preprocess ► Research ObjectiveAcquire Documents ►Preprocess ► Research Objective<br> -Existing 'ESSS î -»g" Corpora  -Electronic text / -Undigitized t.p-vt<br> sources r  ^<br> y<br>Classification Ideological<br>Scaling<br>Supervised Unsupervised<br>(wordscores) (wordfish)<br>Known Categories Unknown Categories<br> Dictionary I Fully Computer Dictionary | Fully Computer<br>Methods J, Automated Assisted<br>Supervised Clustering Clustering<br>Methods<br>Single Mixed<br>Membership Membership<br>Individual Measuring Models Models<br>Classification Proportions<br>(ReadMe)<br>Document Level Date Level Author Level<br>Individual Ensembles (LDA) (Dynamic Multitopic (Expressed Agenda<br>Methods Model) Model)<br> Fig. 1 An overview of text as data methods.<br> analyzing massive collections of text has been essentially impossible for all but the most well-funded<br> projects.<br> We show how automated content methods can make possible the previously impossible in pol<br> itical science: the systematic analysis of large-scale text collections without massive funding<br> support. Across all subfields of political science, scholars have developed or imported methods<br> that facilitate substantively important inferences about politics from large text collections. We<br> provide a guide to this exciting area of research, identify common misconceptions and errors,<br> and offer guidelines on how to use text methods for social scientific research.<br> We emphasize that the complexity of language implies that automated content analysis methods<br> will never replace careful and close reading of texts. Rather, the methods that we profile here are<br> best thought of as amplifying and augmenting careful reading and thoughtful analysis. Further,<br> automated content methods are incorrect models of language. This means that the performance of<br> any one method on a new data set cannot be guaranteed, and therefore validation is essential when<br> applying automated content methods. We describe best practice validations across diverse research<br> objectives and models.<br> Before proceeding we provide a road map for our tour. Figure 1 provides a visual overview of<br> automated content analysis methods and outlines the process of moving from collecting texts to<br> applying statistical methods. This process begins at the top left of Fig. 1, where the texts are initially<br> collected. The burst of interest in automated content methods is partly due to the proliferation of<br> easy-to-obtain electronic texts. In Section 3, we describe document collections which political sci<br> entists have successfully used for automated content analysis and identify methods for efficiently<br> collecting new texts.<br> With these texts, we overview methods that accomplish two broad tasks: classification and<br> scaling. Classification organizes texts into a set of categories. Sometimes researchers know the<br> categories beforehand. In this case, automated methods can minimize the amount of labor<br> needed to classify documents. Dictionary methods, for example, use the frequency of key words<br> to determine a document's class (Section 5.1). But applying dictionaries outside the domain for<br> which they were developed can lead to serious errors. One way to improve upon dictionaries are<br><!-- End of picture text -->

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

> **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

diversity of language to a manageable set of features. 

> **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

approach to word simplif 

their content, they used only the counts of function words or stopwords. Thus, their entire analysis 

Although these are fundamentally similar ways of describing the same basic feature set (the list of unordered unigrams), sometimes the problem calls for a completely different approach. Spirling (2012), for example, analyzes treaties between the Native Americans and the U.S. government. In this case, discarding word order would mask information on land negotiations. In order to preserve word order information, Spirling (2012) uses sub-string kernels. The sub-string portion means that each feature is a small sequence of letters (e.g., five) that can span multiple words. Since using this feature space would be unimaginably large, Spirling (2012) uses technology from Lodhi 

(Ansolabehere and Iyengar 1995), if legislation is about the environment or some other issue area (Adler and Wilkerson 2011), if international statements are belligerent or peaceful (Schrodt 2000), 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

dictionary method. Perhaps the simplest coding rule would assign all documents with U > 0 to a 

also relatively easy. There are a variety of widely used off-the-shelf dictionaries that provide key words for a variety of categories (e.g., Bradley and Lang 1999; Hart 2000; Pennebaker, Francis, and Booth 2001; Turney and Littman 2003). And if scholars have documents already coded into categories, dictionaries can be produced using existing methods. Monroe, Colaresi, and Quinn 

> **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

connotation in other contexts, like tax, cost, crude (oil), or cancer, may have a positive 

Dictionaries, therefore, should be used with substantial caution, or at least coupled with explicit validation. When applying dictionaries, scholars should directly establish that word lists created in other contexts are applicable to a particular domain, or create a problem-specific dictionary. In either instance, scholars must validate their results. But measures from dictionaries are rare 

scholars could treat measures from dictionaries similar to how validations from unsupervised 

The idea of supervised learning is simple: human coders categorize a set of documents by hand. The 

This approach to classification has two major advantages over dictionary methods. First, it is necessarily domain specific and therefore avoids the problems of applying dictionaries outside of their intended area of use. Applying supervised learning methods requires scholars to develop coding rules for the particular quantities of interest. The model is then trained using a sample of documents from the corpus that is to be classified. This also forces scholars to develop coherent definitions of concepts for particular applications, which leads to clarity in what researchers are 

We outline each of the steps here—how to construct a training set, training and applying stat 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

category is represented by Yj e [C\,C2 

> **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

modify the recipe described in Section 4, including an indicator of whether a word occurred in a 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

|**Machine Restrain**<br>**Activis**|**ed 111 31 28**<br>**t 10 17 0**|
|---|---|

the output of machine coding to the output of hand coding. The ideal validation p 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC All use subject to https://about.jstor.org/terms 

|**Activis**|**t 25 (0.34) 32 (0.14)**|
|---|---|
|**Neutra**|**l 22 (0.30) 74 (0.33)**|
|**Test set Restrained**|**870 (0.41) 3550 (0.62)**|
|**Activis**|**t 500 (0.24) 260 (0.04)**|

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

contribute a new coding s 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

document's cluster assignment and C = (Ci, C2,..., Cjv) will represent a partition (clustering) of 

the documents that minimizes the squared Euclidean distance within clusters. To obtain this goal, 

Distance: Standard A'-means assumes the distance of a document W, from a cluster center /ik 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

a topic is a probability mass function over words. For a topic k (k = 1,..., K), we represent this probability distribution over words with an M x 1 vector 6k where 6mk describes the probability the 

Second, the models share a basic hierarchical structure. The top of the model contains a prior 

> **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

<!-- Start of picture text -->
LDA D ynamic Multiynamic Mul t opic Modelitopic Model Expressed Agenda Model<br>Prior Prior Prior<br>Mixed<br> Member Doc. 1 •• • Doc. N Member Doc. 1 •• • D°P- N . Day  1 ■ ■ ■ Day N 1 ■ ■ ■ Day N Sen.  1 ■ ■■ Se 1 ■■■ Se n. N<br> Wordn \ Word1ATWordn \ Word1Ar<br>Ind. S peech iiSs^Speechipeech iiS^Speechi P ressnx^ PressiAressii\^ Press i ^N<br>Classi fy Wordjwi WordA/iVfy Wordjwi Word mn S peechj^i Speechjv/jvpeechj^i Speechjv/jv Pres sjvfi PressMSMi PressM Ar<br><!-- End of picture text -->

The first and most widely used topic model, latent Dirichlet allocation (LDA), is one example of 

LDA assumes that each document is a mixture of topics. For each document, i represent the proportion of the document dedicated to topic k as iand collect the proportions across topics to be m = (7T/|, it 12,..., 7T,k). We will suppose that each document's proportions are drawn from 

that a document contains N{ total words (j = 1,..., Ni). LDA assumes that a two-step process 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC All use subject to https://about.jstor.org/terms 

models can facilitate the production of substantively interesting and new models. Situating the models in a data-generating process makes including additional structure straightforward. For example, we could combine the dynamic topic model and the expressed agenda model to model how senators' attention to topics vary over time. More generally, we could include other problem specific information, like the order of speeches made in the Senate in any one day, the sequence of ideas exchanged during a press conference, or covariates about the authors of texts. But requiring political scientists to tune each model to their task is a daunting task. The result is that only a few models are likely to be used for analyzing texts. Further, while the statistical structure allows for the 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC All use subject to https://about.jstor.org/terms 

itions, others allocate much more attention to credit claiming, and still others adopt a more evenly 

supervised methods in their own work. For a more comprehensive review of validity and t 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

**Iraq War Iraq, iraqi, troop, war, sectarian** 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

<!-- Start of picture text -->
 Iraq War<br> Iraq Study Group<br> urge Announcement<br> al-Zarqawi's Death<br> I 1 1 1 1 I I<br> 1 Jan2005 2JUI2005 1Jan2006 2Jul2006 1Jan2007 2Jul2007 1Jan2008<br> Date<br> Honorary<br> Death of Death of Coretta Scott King<br> Pope Jopn Paul II Death of Gerald Ford<br> 9/11/06<br> Death of<br> Craig Thomas (R-WY)<br> o o<br> o <n<br> I 1 1 1 I I I<br> 1Jan2005 2Jul2005 1Jan2006 2Jul2006 1Jan2007 2Jul2007 1Jan2008<br> Date<br><!-- End of picture text -->

> **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

<!-- Start of picture text -->
 energi ■ ■ * ■: I,.,. . Environment<br> energi ' '<br> iraq  ArmedService<br> iraq  Foreign<br> land  Energy<br> land  Approp.lnterior<br> patient  HELP.<br> price  Energy<br> court  Judiciary<br> crime  Judiciary<br> crime  Approp.CSJ<br> liheap<br> worker  HELP<br> consum  HELP<br> HELP<br> coverag<br> farm  Agriculture<br> farm  Agriculture<br> border  Homeland<br> loan  Banking<br> weapon  Foreign<br> weapon  Energy<br> broadband  Commerce<br> homeland firefight  Approp.CJS Homeland<br> airlin  Commerce<br> veteran  VA<br> immigr . . —•— . Judiciary<br> militari * . * VA<br> militari ' * * —- ArmedServices<br> diseas ^ Approp.Labor<br> diseas _i=r»— HELP<br> justic ■ * , Approp.CJS<br> student I - •' HELP<br> student . Approp.Labor<br> budget —»—! Budget<br> water » * Approp.Energy<br> epa T* . ——• Environ.<br> health ; . «* — Approp.Labor<br> construct V-^* Approp.MilCons'<br> transport \ * * . Approp.Transp<br> I I I 1 1 1 1<br> -0.05 0 0.05 0.1 0.15 0.2 0.25<br> (Average Attention, Leaders) - (Average Attention, Other Senators)<br> Fig. 5 Predictive validity of expressed priorities. This figure compares the attention that Senate committee<br> leaders—chairs or ranking members—dedicate to topics under their committee jurisdictions to the attention<br> allocated by the rest of the Senate. The solid black dots represent the expected difference, the thick lines<br> are 80% credible intervals, and the thin lines are 95% intervals. Along the left-hand vertical axis, the topics<br> are listed, and, on the right-hand side, the corresponding committee names are listed. As this figure clearly<br> illustrates, committee leaders allocate substantially more attention to issues under their jurisdiction than<br> other members of Congress.<br><!-- End of picture text -->

The expressed agenda model also produces a measure of senators' expressed priorities: how senators divide their attention over the topics. This too requires rigorous validation—a demon stration that the estimated priorities measure the concept claimed. We apply two tests to the ex pressed priorities from Grimmer (2012). First, we show that they satisfy one test of predictive validity. Second, we show that the measures have convergent validity with supervised learning methods created after observing the categorization scheme from the unsupervised method. Predictive Validity. Grimmer (2010) argues that the leaders of Senate committees—committee chairs and ranking members—should allocate more attention to issues that fall under the jurisdic tion of their committee than other senators. This straightforward expectation provides a test of the predictive validity of the estimated priorities. Figure 5 carries out this comparison. In Fig. 5, committee leaders' average attention dedicated to an issue under their committee's jurisdiction is compared with the average attention among the other ninety-eight senators for forty committee 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC All use subject to https://about.jstor.org/terms 

<!-- Start of picture text -->
 o<br> o -, CO<br> 0 o<br> 1 S<br> Q)<br> Q_<br> R o<br> CD<br> C<br> • %<br> I I<br> o<br> 0<br> -O<br> E<br>1 1 1<br>100 200 300<br>Numbe<br><!-- End of picture text -->

> **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

we would attach to using the estimates from the supervised method can also be attached to the unsupervised method. We caution that this validation does not obviate the need for unsupervised methods. The validation using the supervised method is possible only after the unsupervised method suggests a classification scheme. It does, however, provide one direct test to ensure that the output from an unsupervised method is just as valid, reliable, and useful as the categorization schemes from supervised methods. It also serves to underscore the point that future work based on a categorization scheme developed by an unsupervised method may well use supervised classification 

reliable (Spirling and McLean 2007). And other political actors—presidents, bureaucrats, and 

based on their words. A second method is an unsupervised method for locating actors in space 

this, several recent papers have offered important technical contributions that improve the methods used to perform the scalings (Martin and Vanberg 2007; Lowe 2008; Lowe et al. 2011). These papers are important, but we think that the scaling literature would benefit from a clearer articulation of its goals. Recent papers have implicitly equated the goal of scaling methods as replicating expert opinion (Benoit, Laver, and Mikhaylov 2009; Mikhaylov, Laver, and Benoit 2010) or well-validated scalings made using nontext data (Beauchamp 2011). Certainly plausibility of measures is important, but if the goal is to replicate expert opinion, or already existent scalings, 

This content downloaded from **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

Wordscores is a special case of the dictionary methods that we presented in Section 5.1. The first 

use (see Lowe 2008 for an extended critique). By defining "liberal" and "conservative" using only reference texts, Laver, Benoit, and Garry (2003) conflate ideological language with stylistic differ ences across authors and impose the ideological dominance assumption on the texts. The result is that every use of wordscores will depend strongly on the reference texts that are used, in part 

Slapin and Proksch (2008), introduce statistical models based on item response theory (IRT) to automatically estimate the spatial location of the parties. Politicians are assumed to reside in a low-dimensional political space, which is represented by the parameter Qt for politician i. A polit ician's (or party's) position in this space is assumed to affect the rate at which words are used in 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

<!-- Start of picture text -->
 Text as Data 293<br>Wordfish and German Platforms Wordfish and Senate Press Releases<br> n 1 1 1 r~<br> -10 12 3<br> Wordfish Scaling<br> 0 1<br> Wordfish ScalingWordfish Scaling<br> Fig. 7 Wordfish algorithm: performance varies across context.<br> loquaciousness (a,), the frequency word j is used (i/rj), the extent to which a word discriminates the<br> underlying ideological space (ßj), and the politician's underlying position (0,),<br> hj = exp(«, + x/fj + ßj x Oj).<br> The next section applies this model to political texts from two different contexts, demonstrating<br> conditions when the model is able to reliably retrieve underlying policy positions.<br> 7.3 Applying Unsupervised Methods to Political Texts<br> Both the strength and limitations of IRT methods for scaling are the lack of supervision. When the<br> model works well it provides reliable estimates of political actors' spatial locations with little<br> resource investment. But the lack of supervision and the use of an IRT model implies that the<br> model will seize upon the primary variation in language across actors. This might be ideological.<br> Or, the differences across actors may be about their focus on policy or pork, the style in which the<br> essays were written, or the tone of the statements. Because the model does not include supervision<br> explicitly, it is difficult to guarantee that the output of the model will reliably identify the revealed<br> ideological locations of political actors. It is worth emphasizing that this is not a shortcoming of<br> wordfish. In fact, we will show below that non-ideological locations that wordfish identifies are<br> quite useful. But this does suggest that one should not assume that wordfish output measures an<br> ideological location without careful validation.<br> When the ideological dominance assumption fits the data the model can reliably retrieve<br> valid ideological dimensions from political texts. Take, for example, the left-hand plot of Fig. 7.<br> This replicates a plot in Fig. 1 of Slapin and Proksch (2008), who apply the wordfish algorithm<br> to German party platforms. As Slapin and Proksch (2008) show, the estimates in the left-hand<br> plot separate the German parties and replicate expert assessments of German party movement<br> over time.<br> But when ideological dominance assumption fails to fit the data, wordfish fails to retrieve<br> underlying policy dimensions. The right-hand plot applies the wordfish algorithm to Senate<br> press-release data introduced in Grimmer (2012). The bottom right-hand plot in Fig. 7 is a<br> density of the Democrats (black line) and Republican (gray line) positions from the wordfish<br> algorithm. The model clearly fails to separate Democrat and Republican senators—a necessity<br> for any valid scaling in the now polarized Senate.<br> The wordfish scaling is meaningful substantively, but it does not correspond to standard policy<br> space. The top plot shows that the wordfish algorithm reproduces the spectrum Grimmer (2012)<br><!-- End of picture text -->

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC All use subject to https://about.jstor.org/terms 

This exemplifies when scaling methods are likely to recover an ideological position. When political actors are engaging in heavily ideological speech—as in German party plat forms—unsupervised methods appear to retrieve reliable position estimates. But when political actors can avoid ideological speech—as in Senate press releases—scaling methods retrieve some other, nonideological scaling. Therefore when applying scaling algorithms, careful validation is needed to confirm that the intended space has been identified. And an essential future area of future research will simultaneously isolate ideological statements and then employ those ideological 

Bayesian statistical models, determining fast and reliable computational methods for a 

New Frontiers: New Texts and New Questions: Beyond methodological innovation, there are vast 

This content downloaded from **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC All use subject to https://about.jstor.org/terms 

Ansolabehere, Stephen, and Shanto Iyengar. 1995. Going negative: How political advertisements shrink and polarize the 

Berinsky, Adam, Greg Huber, and Gabriel Lenz. 2012. Using mechanical turk as a subject recruitment tool for experi 

Cleveland, William S. 1979. Robust locally weighted regression and scatterplots. Journal of the American Statis 

Clinton, Joshua, Simon Jackman, and Douglas Rivers. 2004. The statistical analysis of roll call data. American Pol 

This content downloaded from **�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

All use subject to https://about.jstor.org/terms 

Laver, Michael, Kenneth Benoit, and John Garry. 2003. Extracting policy positions from political texts using words as 

Maron, M. E., and J. L. Kuhns. 1960. On relevance, probabilistic indexing, and information retrieval. Journal of the 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC 

This content downloaded from 

All use subject to https://about.jstor.org/terms 

Pang, B., L. Lee, and S. Vaithyanathan. 2002. Thumbs up?: Sentiment classification using machine learning techniq Proceedings of the ACL-02 Conference on Empirical Methods in Natural Language Processing 10:79-86. 

Schrodt, Philip. 2000. Pattern recognition of international crises using Hidden Markov Models. In Political complexi Nonlinear models of politics, ed. Diana Richards, 296-328. Ann Arbor, MI: University of Michigan Press. Schrodt, Philip A. 2006. Twenty years of the Kansas event data system project. Political Methodologist 14( 1 ):2—6. Slapin, Jonathan, and Sven-Oliver Proksch. 2008. A scaling model for estimating time-series party positions from texts. 

Wallach, Hanna, Lee Dicker, Shane Jensen, and Katherine Heller. 2010. An alternative prior for nonparametric Bayes 

This content downloaded from 

**�** 101.10.170.209 on Thu, 29 Oct 2026 06:49:49 UTC All use subject to https://about.jstor.org/terms 

