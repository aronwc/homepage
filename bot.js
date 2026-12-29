// Turns source file names in the chat bot's answers into links.
// To add a document: "file name without .txt": ["title", "url"]
const SOURCES = {
	"2003-maximizing-cascades-in-social-networks": ["Maximizing cascades in social networks", "https://cs.tulane.edu/~aculotta/pubs/culotta03maximizing.pdf"],
	"2004-confidence-estimation-for-information-extraction": ["Confidence estimation for information extraction", "https://cs.tulane.edu/~aculotta/pubs/culotta04confidence.pdf"],
	"2004-dependency-tree-kernels-for-relation-extraction": ["Dependency tree kernels for relation extraction", "https://cs.tulane.edu/~aculotta/pubs/culotta04dependency.pdf"],
	"2004-extracting-social-networks-and-contact-information-from-email": ["Extracting social networks and contact information from email and the Web", "https://cs.tulane.edu/~aculotta/pubs/culotta04extracting.pdf"],
	"2004-interactive-information-extraction-with-constrained-conditional-random-fields": ["Interactive information extraction with constrained conditional random fields", "https://cs.tulane.edu/~aculotta/pubs/kristjannson04interactive.pdf"],
	"2005-a-conditional-model-of-deduplication-for-multi-type": ["A conditional model of deduplication for multi-type relational data", "https://cs.tulane.edu/~aculotta/pubs/culotta05conditional.pdf"],
	"2005-gene-prediction-with-conditional-random-fields": ["Gene prediction with conditional random fields", "https://cs.tulane.edu/~aculotta/pubs/culotta05gene.pdf"],
	"2005-joint-deduplication-of-multiple-record-types-in-relational": ["Joint deduplication of multiple record types in relational data", "https://cs.tulane.edu/~aculotta/pubs/culotta05joint.pdf"],
	"2005-learning-clusterwise-similarity-with-first-order-features": ["Learning clusterwise similarity with first-order features", "https://cs.tulane.edu/~aculotta/pubs/culotta05learning.pdf"],
	"2005-reducing-labeling-effort-for-structured-prediction-tasks": ["Reducing labeling effort for structured prediction tasks", "https://cs.tulane.edu/~aculotta/pubs/culotta05reducing.pdf"],
	"2006-corrective-feedback-and-persistent-learning-for-information-extraction": ["Corrective Feedback and Persistent Learning for Information Extraction", "https://cs.tulane.edu/~aculotta/pubs/culotta06corrective.pdf"],
	"2006-integrating-probabilistic-extraction-models-and-data-mining-to": ["Integrating probabilistic extraction models and data mining to discover relations and patterns in text", "https://cs.tulane.edu/~aculotta/pubs/culotta06integrating.pdf"],
	"2006-learning-field-compatibilities-to-extract-database-records-from": ["Learning field compatibilities to extract database records from unstructured text", "https://cs.tulane.edu/~aculotta/pubs/wick06learning.pdf"],
	"2006-practical-markov-logic-containing-first-order-quantifiers-with": ["Practical Markov logic containing first-order quantifiers with application to identity uncertainty", "https://cs.tulane.edu/~aculotta/pubs/culotta06practical.pdf"],
	"2006-tractable-learning-and-inference-with-high-order-representations": ["Tractable Learning and Inference with High-Order Representations", "https://cs.tulane.edu/~aculotta/pubs/culotta06tractable.pdf"],
	"2007-author-disambiguation-using-error-driven-machine-learning-with": ["Author Disambiguation using Error-driven Machine Learning with a Ranking Loss Function", "https://cs.tulane.edu/~aculotta/pubs/culotta07author.pdf"],
	"2007-canonicalization-of-database-records-using-adaptive-similarity-measures": ["Canonicalization of Database Records using Adaptive Similarity Measures", "https://cs.tulane.edu/~aculotta/pubs/culotta07canonicalization.pdf"],
	"2007-first-order-probabilistic-models-for-coreference-resolution": ["First-Order Probabilistic Models for Coreference Resolution", "https://cs.tulane.edu/~aculotta/pubs/culotta07first.pdf"],
	"2007-sparse-message-passing-algorithms-for-weighted-maximum-satisfiability": ["Sparse Message Passing Algorithms for Weighted Maximum Satisfiability", "https://cs.tulane.edu/~aculotta/pubs/culotta07sparse.pdf"],
	"2008-learning-and-inference-in-weighted-logic-with-application": ["Learning and inference in weighted logic with application to natural language processing", "https://cs.tulane.edu/~aculotta/pubs/culotta08learning.pdf"],
	"2009-an-entity-based-model-for-coreference-resolution": ["An entity-based model for coreference resolution", "https://cs.tulane.edu/~aculotta/pubs/wick09entity.pdf"],
	"2009-samplerank-learning-preferences-from-atomic-gradients": ["SampleRank: Learning preferences from atomic gradients", "https://cs.tulane.edu/~aculotta/pubs/wick09sample.pdf"],
	"2010-detecting-influenza-epidemics-by-analyzing-twitter-messages": ["Detecting influenza epidemics by analyzing Twitter messages", "https://cs.tulane.edu/~aculotta/pubs/culotta10detecting.pdf"],
	"2010-towards-detecting-influenza-epidemics-by-analyzing-twitter-messages": ["Towards detecting influenza epidemics by analyzing Twitter messages", "https://cs.tulane.edu/~aculotta/pubs/culotta10towards.pdf"],
	"2011-samplerank-training-factor-graphs-with-atomic-gradients": ["SampleRank: Training factor graphs with atomic gradients", "https://cs.tulane.edu/~aculotta/pubs/wick11sample.pdf"],
	"2012-a-demographic-analysis-of-online-sentiment-during-hurricane": ["A demographic analysis of online sentiment during Hurricane Irene", "https://cs.tulane.edu/~aculotta/pubs/mandel12demo.pdf"],
	"2013-framing-in-social-media-how-the-us-congress": ["Framing in Social Media: How the US Congress Uses Twitter Hashtags to Frame Political Issues", "https://cs.tulane.edu/~aculotta/pubs/hemphill13framing.pdf"],
	"2013-lightweight-methods-to-estimate-influenza-rates-and-alcohol": ["Lightweight methods to estimate influenza rates and alcohol sales volume from Twitter messages", "https://cs.tulane.edu/~aculotta/pubs/culotta13lightweight.pdf"],
	"2013-too-neurotic-not-too-friendly-structured-personality-classification": ["Too Neurotic, Not too Friendly: Structured Personality Classification on Textual Data", "https://cs.tulane.edu/~aculotta/pubs/iacobelli13too.pdf"],
	"2013-towards-anytime-active-learning-interrupting-experts-to-reduce": ["Towards Anytime Active Learning: Interrupting Experts to Reduce Annotation Costs", "https://cs.tulane.edu/~aculotta/pubs/ramirez13towards.pdf"],
	"2014-anytime-active-learning": ["Anytime Active Learning", "https://cs.tulane.edu/~aculotta/pubs/ramirez14any.pdf"],
	"2014-estimating-county-health-statistics-with-twitter": ["Estimating County Health Statistics with Twitter", "https://cs.tulane.edu/~aculotta/pubs/culotta14estimating.pdf"],
	"2014-inferring-the-origin-location-of-tweets-with-quantitative": ["Inferring the origin location of tweets with quantitative confidence", "https://cs.tulane.edu/~aculotta/pubs/priedhorsky14inferring.pdf"],
	"2014-reducing-sampling-bias-in-social-media-data-for": ["Reducing Sampling Bias in Social Media Data for County Health Inference", "https://cs.tulane.edu/~aculotta/pubs/culotta14reducing.pdf"],
	"2014-tweedr-mining-twitter-to-inform-disaster-response": ["Tweedr: Mining Twitter to Inform Disaster Response", "https://cs.tulane.edu/~aculotta/pubs/ashktorab14tweedr.pdf"],
	"2014-using-county-demographics-to-infer-attributes-of-twitter": ["Using county demographics to infer attributes of Twitter users", "https://cs.tulane.edu/~aculotta/pubs/ehsan14using.pdf"],
	"2015-a-demographic-and-sentiment-analysis-of-e-cigarette": ["A demographic and sentiment analysis of e-cigarette messages on Twitter", "https://cs.tulane.edu/~aculotta/pubs/resende15demographic.pdf"],
	"2015-finding-truth-in-cause-related-advertising-a-lexical": ["Finding truth in cause-related advertising: A lexical analysis of brands' health, environment, and social justice communications on Twitter", "https://cs.tulane.edu/~aculotta/pubs/culotta15finding.pdf"],
	"2015-inferring-latent-attributes-of-twitter-users-with-label": ["Inferring latent attributes of Twitter users with label regularization", "https://cs.tulane.edu/~aculotta/pubs/ehsan15inferring.pdf"],
	"2015-predicting-the-demographics-of-twitter-users-from-website": ["Predicting the Demographics of Twitter Users from Website Traffic Data", "https://cs.tulane.edu/~aculotta/pubs/culotta15predicting.pdf"],
	"2015-using-matched-samples-to-estimate-the-effects-of": ["Using Matched Samples to Estimate the Effects of Exercise on Mental Health from Twitter", "https://cs.tulane.edu/~aculotta/pubs/virgile15using.pdf"],
	"2016-cold-start-recommendations-for-audio-news-stories-using": ["Cold-start recommendations for audio news stories using matrix factorization", "https://cs.tulane.edu/~aculotta/pubs/ehsan16cold.pdf"],
	"2016-domain-adaptation-for-learning-from-label-proportions-using": ["Domain adaptation for learning from label proportions using self-training", "https://cs.tulane.edu/~aculotta/pubs/ehsan16domain.pdf"],
	"2016-mining-brand-perceptions-from-twitter-social-networks": ["Mining brand perceptions from Twitter social networks", "https://cs.tulane.edu/~aculotta/pubs/culotta16mining.pdf"],
	"2016-polar-scores-measuring-partisanship-using-social-media-content": ["Polar Scores: Measuring Partisanship Using Social Media Content", "https://cs.tulane.edu/~aculotta/pubs/hemphill16polar.pdf"],
	"2016-predicting-twitter-user-demographics-using-distant-supervision-from": ["Predicting Twitter User Demographics using Distant Supervision from Website Traffic Data", "https://cs.tulane.edu/~aculotta/pubs/culotta16predicting.pdf"],
	"2016-reducing-confounding-bias-in-observational-studies-that-use": ["Reducing confounding bias in observational studies that use text classification", "https://cs.tulane.edu/~aculotta/pubs/landeiro16reducing.pdf"],
	"2016-robust-text-classification-in-the-presence-of-confounding": ["Robust text classification in the presence of confounding variables", "https://cs.tulane.edu/~aculotta/pubs/landeiro16robust.pdf"],
	"2016-towards-identifying-leading-indicators-of-smoking-cessation-attempts": ["Towards identifying leading indicators of smoking cessation attempts from social media", "https://cs.tulane.edu/~aculotta/pubs/culotta16towards.pdf"],
	"2016-training-a-text-classifier-with-a-single-word": ["Training a text classifier with a single word using Twitter Lists and domain adaptation", "https://cs.tulane.edu/~aculotta/pubs/culotta16training.pdf"],
	"2017-are-words-commensurate-with-actions-quantifying-commitment-to": ["Are Words Commensurate with Actions? Quantifying Commitment to a Cause from Online Public Messaging", "https://cs.tulane.edu/~aculotta/pubs/wang17words.pdf"],
	"2017-co-training-for-demographic-classification-using-deep-learning": ["Co-training for Demographic Classification Using Deep Learning from Label Proportions", "https://cs.tulane.edu/~aculotta/pubs/ehsan17training.pdf"],
	"2017-controlling-for-unobserved-confounds-in-classification-using-correlational": ["Controlling for Unobserved Confounds in Classification Using Correlational Constraints", "https://cs.tulane.edu/~aculotta/pubs/virgile17controlling.pdf"],
	"2017-identifying-leading-indicators-of-product-recalls-from-online": ["Identifying leading indicators of product recalls from online reviews using positive unlabeled learning and domain adaptation", "https://cs.tulane.edu/~aculotta/pubs/bhat17identifying.pdf"],
	"2017-mining-the-demographics-of-political-sentiment-from-twitter": ["Mining the Demographics of Political Sentiment from Twitter Using Learning from Label Proportions", "https://cs.tulane.edu/~aculotta/pubs/ehsan2017mining.pdf"],
	"2017-using-online-social-networks-to-measure-consumers-brand": ["Using online social networks to measure consumers\u2019 brand perception", "https://cs.tulane.edu/~aculotta/pubs/cutler17using.pdf"],
	"2018-forecasting-the-presence-and-intensity-of-hostility-on": ["Forecasting the presence and intensity of hostility on Instagram using linguistic and social features", "https://cs.tulane.edu/~aculotta/pubs/liu2018forecasting.pdf"],
	"2018-learning-from-noisy-label-proportions-for-classifying-online": ["Learning from noisy label proportions for classifying online social data", "https://cs.tulane.edu/~aculotta/pubs/ehsan17learning.pdf"],
	"2018-robust-text-classification-under-confounding-shift": ["Robust Text Classification under Confounding Shift", "https://cs.tulane.edu/~aculotta/pubs/virgile18reducing.pdf"],
	"2019-collecting-representative-samples-from-a-search-engine-by": ["Collecting Representative Samples from a Search Engine by Adaptive Query Generation", "https://cs.tulane.edu/~aculotta/pubs/landeiro19collecting.pdf"],
	"2019-discovering-and-controlling-for-latent-confounds-in-text": ["Discovering and Controlling for Latent Confounds in Text Classification Using Adversarial Domain Adaptation", "https://cs.tulane.edu/~aculotta/pubs/landeiro19discovering.pdf"],
	"2019-estimating-tie-strength-in-follower-networks-to-measure": ["Estimating Tie Strength in Follower Networks to Measure Brand Perceptions", "https://cs.tulane.edu/~aculotta/pubs/nguyen19estimating.pdf"],
	"2019-personality-and-behavior-in-role-based-online-games": ["Personality and Behavior in Role-based Online Games", "https://cs.tulane.edu/~aculotta/pubs/wang19personality.pdf"],
	"2019-using-weak-supervision-to-scale-the-development-of": ["Using weak supervision to scale the development of machine-learning models for social media-based marketing research", "https://cs.tulane.edu/~aculotta/pubs/cutler19using.pdf"],
	"2019-when-do-words-matter-understanding-the-impact-of": ["When do words matter? Understanding the Impact of Lexical Choice on Audience Perception using Individual Treatment Effect Estimation", "https://cs.tulane.edu/~aculotta/pubs/wang19when.pdf"],
	"2020-characterizing-variation-in-toxic-language-by-social-context": ["Characterizing Variation in Toxic Language by Social Context", "https://cs.tulane.edu/~aculotta/pubs/radfar2020characterizing.pdf"],
	"2020-identifying-spurious-correlations-for-robust-text-classification": ["Identifying Spurious Correlations for Robust Text Classification", "https://cs.tulane.edu/~aculotta/pubs/wang2020identifying.pdf"],
	"2021-enhancing-model-robustness-and-fairness-with-causality-a": ["Enhancing Model Robustness and Fairness with Causality: A Regularization Approach", "https://arxiv.org/abs/2110.00911"],
	"2021-predicting-traffic-demand-during-hurricane-evacuation-using-real": ["Predicting traffic demand during hurricane evacuation using Real-time data from transportation systems and social media", "https://cs.tulane.edu/~aculotta/pubs/roy2021predicting.pdf"],
	"2021-robustness-to-spurious-correlations-in-text-classification-via": ["Robustness to Spurious Correlations in Text Classification via Automatically Generated Counterfactuals", "https://arxiv.org/pdf/2012.10040.pdf"],
	"2021-the-interaction-between-political-typology-and-filter-bubbles": ["The Interaction between Political Typology and Filter Bubbles in News Recommendation Algorithms", "https://cs.tulane.edu/~aculotta/pubs/liu2021filter.pdf"],
	"2022-identifying-hurricane-evacuation-intent-on-twitter": ["Identifying Hurricane Evacuation Intent on Twitter", "https://cs.tulane.edu/~aculotta/pubs/li2022identifying.pdf"],
	"2022-leaders-or-followers-a-temporal-analysis-of-tweets": ["Leaders or Followers? A Temporal Analysis of Tweets from IRA Trolls", "https://arxiv.org/pdf/2204.01790.pdf"],
	"2022-reducing-cross-topic-political-homogenization-in-content-based": ["Reducing Cross-Topic Political Homogenization in Content-Based News Recommendation", "https://cs.tulane.edu/~aculotta/pubs/shivaram2022reducing.pdf"],
	"2022-safety-reviews-on-airbnb-an-information-tale": ["Safety Reviews on Airbnb: An Information Tale", "https://cs.tulane.edu/~aculotta/pubs/culotta2022safety.pdf"],
	"2023-domain-adaptation-for-learning-from-label-proportions-using": ["Domain Adaptation for Learning from Label Proportions Using Domain-Adversarial Neural Network", "https://cs.tulane.edu/~aculotta/pubs/li2023domain.pdf"],
	"2023-forecasting-covid-19-vaccination-rates-using-social-media": ["Forecasting COVID-19 Vaccination Rates using Social Media Data", "https://cs.tulane.edu/~aculotta/pubs/li2023forecasting.pdf"],
	"2023-online-reviews-are-leading-indicators-of-changes-in": ["Online Reviews Are Leading Indicators of Changes in K-12 School Attributes", "https://cs.tulane.edu/~aculotta/pubs/li2023online.pdf"],
	"2023-use-open-source-for-safer-generative-ai-experiments": ["Use Open Source for Safer Generative AI Experiments", "https://sloanreview.mit.edu/article/use-open-source-for-safer-generative-ai-experiments/"],
	"2024-characterizing-online-criticism-of-partisan-news-media-using": ["Characterizing online criticism of partisan news media using weakly supervised learning", "https://cs.tulane.edu/~aculotta/pubs/shivaram2024characterizing.pdf"],
	"2024-forecasting-political-news-engagement-on-social-media": ["Forecasting political news engagement on social media", "https://cs.tulane.edu/~aculotta/pubs/shivaram2024forecasting.pdf"],
	"2024-how-does-empowering-users-with-greater-system-control": ["How Does Empowering Users with Greater System Control Affect News Filter Bubbles?", "https://cs.tulane.edu/~aculotta/pubs/liu2024how.pdf"],
	"2024-predicting-hurricane-evacuation-behavior-synthesizing-data-from-travel": ["Predicting hurricane evacuation behavior synthesizing data from travel surveys and social media", "https://cs.tulane.edu/~aculotta/pubs/bhowmik2024predicting.pdf"],
	"2025-artificial-intelligence-can-be-a-powerful-social-innovation": ["Artificial intelligence can be a powerful social innovation for public health, if community engagement is at the core", "https://cs.tulane.edu/~aculotta/pubs/bazzano2025artificial.pdf"],
	"2025-artistic-network-toolkit-ant-democratizing-network-modeling-in": ["Artistic Network Toolkit (ANT): Democratizing Network Modeling in Art Historical Scholarship", "https://cs.tulane.edu/~aculotta/pubs/culotta2025artistic.pdf"],
	"2025-using-text-based-causal-inference-to-disentangle-factors": ["Using Text-Based Causal Inference to Disentangle Factors Influencing Online Review Ratings", "https://cs.tulane.edu/~aculotta/pubs/li2025using.pdf"],
	"2026-from-arraignment-to-resolution-transformer-models-of-court": ["From Arraignment to Resolution: Transformer Models of Court Cases", "https://cs.tulane.edu/~aculotta/pubs/rosen26from.pdf"],
	"2026-from-docket-minutes-to-case-trajectories-building-analysis": ["From Docket Minutes to Case Trajectories: Building Analysis-Ready Criminal Court Data", "https://arxiv.org/abs/2611.23537"],
	"2026-safety-reviews-on-airbnb-an-information-tale": ["Safety reviews on Airbnb: An information tale", "https://cs.tulane.edu/~aculotta/pubs/culotta2026safety.pdf"],
	"2026-the-illusion-of-fairness-auditing-fairness-interventions-with": ["The Illusion of Fairness: Auditing Fairness Interventions with Audit Studies", "https://cs.tulane.edu/~aculotta/pubs/sariola2026illusion.pdf"],
	"aron-culotta-cv": ["Curriculum Vitae of Aron Culotta", "https://cs.tulane.edu/~aculotta/cv.pdf"],
	"aron-culotta-homepage": ["Homepage of Aron Culotta", "https://cs.tulane.edu/~aculotta/"],
	"aron-culotta-research-statement": ["Research Statement of Aron Culotta", "https://cs.tulane.edu/~aculotta/research_statement.pdf"],
	"course-artificial-intelligence": ["Introduction to Artificial Intelligence (CMPS 3140/6140)", "https://drive.google.com/drive/u/0/folders/16EI6qYA6E0ftVlgDIdWXhdXo7aGPmWZt"],
	"course-information-retrieval": ["Information Retrieval (CS 429)", "https://github.com/iit-cs429/main"],
	"course-intro-ai-engineering": ["Introduction to AI Engineering (undergraduate and graduate)", "https://github.com/tulane-intro-ai-engineering/main/tree/main"],
	"course-intro-algorithms": ["Introduction to Algorithms (CMPS 2200)", "https://github.com/tulane-cmps2200/slides/tree/2020-fall"],
	"course-intro-data-science": ["Introduction to Data Science (CMPS 3160/6160)", "https://github.com/nmattei/cmps3160/tree/spring2023"],
	"course-natural-language-processing": ["Natural Language Processing (CMPS 4730/6730)", "https://github.com/tulane-cmps6730/main"],
	"course-online-social-network-analysis": ["Online Social Network Analysis (CS 579)", "https://github.com/iit-cs579/main"],
	"course-service-learning-senior-capstone": ["Computer Science Service Learning Capstone (CMPS 4890)", "https://tulanecs.github.io/cmps4890"]
};

// The year at the front of a file name sometimes gets cut off, so also look up names without it.
const noYear = name => name.replace(/^\d*-/, "");
const byName = {};
for (const name in SOURCES) byName[noYear(name)] = SOURCES[name];
const findSource = name => SOURCES[name] || byName[noYear(name)];

// Shown when Cloudflare refuses a question (error 429): daily allowance used up, or too many questions at once.
const TIRED = "aron-bot is tired now; please try again tomorrow";

function showTired(root) {
	root.querySelectorAll(".chat-message-assistant .chat-message-text").forEach(el => {
		if (/^\s*Error:.*\b429\b/.test(el.textContent)) el.textContent = TIRED;
	});
}

function linkSources(root) {
	// links whose text is a file name: show the title and fix the address
	root.querySelectorAll("a").forEach(a => {
		const m = a.textContent.match(/([\w-]+)\.txt/);
		const src = m && findSource(m[1]);
		if (src) {
			a.textContent = src[0];
			a.href = src[1];
			a.target = "_blank";
			a.rel = "noopener";
		}
	});
	// plain file names: replace with a link
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	const nodes = [];
	while (walker.nextNode()) nodes.push(walker.currentNode);
	nodes.forEach(node => {
		if (!node.data.includes(".txt") || node.parentElement.closest("a, style, textarea")) return;
		const parts = node.data.split(/([\w-]+\.txt)/);
		const out = parts.map(part => {
			const src = part.endsWith(".txt") && findSource(part.slice(0, -4));
			if (!src) return part;
			const a = document.createElement("a");
			a.textContent = src[0];
			a.href = src[1];
			a.target = "_blank";
			a.rel = "noopener";
			return a;
		});
		if (out.some(x => typeof x != "string")) node.replaceWith(...out);
	});
}

// Look of the chat box. It is sealed off from style.css, so its styles go here.
const STYLE = `
	/* open button: a waving robot above the text, which scrolls away with the page */
	.chat-bubble-widget { position: absolute; top: 12px; bottom: auto; right: 12px; }
	.bubble-button {
		width: auto; height: 40px; padding: 0 6px;
		background: none; color: #000033;
		border: none; border-radius: 0; box-shadow: none;
		font: bold 16px Menlo, Consolas, monospace;
	}
	.bubble-button::after { content: "[o_o]/"; }
	.bubble-button:hover { background: #EEEEEE; transform: none; }
	.bubble-button svg { display: none; }

	/* window */
	.chat-window { position: fixed; bottom: 20px; right: 20px; max-height: calc(100vh - 40px); max-height: calc(100dvh - 40px); border: 1px solid #000033; border-radius: 0; box-shadow: none; }
	.chat-header, .chat-input-area { background: white; border: none; }
	.chat-header-title svg, .minimize-button { display: none; }

	/* messages: no avatars, times or bubbles around answers */
	.chat-message { max-width: 100%; }
	.chat-message-avatar, .chat-message-metadata { display: none; }
	.chat-message-bubble { border: none; border-radius: 0; box-shadow: none; }
	.chat-message-assistant .chat-message-bubble { background: none; border: none; padding: 0; }
	.chat-message-user .chat-message-bubble { background: #EEEEEE; color: black; border-radius: 0; }
	.chat-message-text { font-size: 16px; }
	.chat-message-bubble a { color: #000033; font-weight: 400; text-decoration: none; }
	.chat-message-bubble a:hover { color: #4C4C4C; }

	/* question box */
	.chat-input { border-radius: 0; resize: none; font-size: 16px; }
	.chat-send-button { background: none; color: #000033; border: none; padding: 0 6px; text-transform: lowercase; }
	.chat-send-button:hover { background: #EEEEEE; }
	.chat-empty-icon { display: none; }

	/* wide screens: opens as a column on the right instead of a pop-up */
	@media(min-width:1250px) {
		.chat-bubble-widget { position: fixed; top: 12.5vh; bottom: auto; right: 2%; width: 27%; height: 75vh; pointer-events: none; }
		.chat-window { position: static; width: 100%; max-width: none; height: 100%; box-sizing: border-box; transition: none; }
		.bubble-button { position: absolute; top: 0; right: 0; }
		.bubble-button:not(.hidden) { pointer-events: auto; }
		.chat-input::placeholder { font-size: 14px; }
	}
`;

customElements.whenDefined("chat-bubble-snippet").then(() => {
	const bot = document.querySelector("chat-bubble-snippet");
	// wording (the text box's sample question is the placeholder in index.html)
	bot.translations = {
		chatTitle: "[o_o]/ aron-bot",
		openChatAriaLabel: "ask aron-bot",
		chatEmptyTitle: "ask aron-bot",
		chatEmptyDescription: "ai can be wrong"
	};
	const root = bot.shadowRoot;
	const sheet = new CSSStyleSheet();
	sheet.replaceSync(STYLE);
	root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
	root.querySelector(".bubble-button").title = "ask aron-bot";
	// tell style.css when the chat is open, so it can make room
	const chat = root.querySelector(".chat-window");
	new MutationObserver(() => document.body.classList.toggle("chat-open", chat.classList.contains("expanded")))
		.observe(chat, {attributes: true, attributeFilter: ["class"]});
	linkSources(root);
	new MutationObserver(() => {
		linkSources(root);
		showTired(root);
	}).observe(root, {childList: true, subtree: true, characterData: true});
});
