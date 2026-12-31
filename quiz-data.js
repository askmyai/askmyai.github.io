window.QUIZ_DATA = {
  dimensions: {
    conceptual: { label: "Conceptual knowledge", shortLabel: "CONCEPTUAL", weight: 0.4, color: "var(--acid)" },
    practical: { label: "Practical knowledge", shortLabel: "PRACTICAL", weight: 0.3, color: "var(--purple)" },
    critical: { label: "Critical thinking", shortLabel: "CRITICAL THINKING", weight: 0.3, color: "var(--orange)" }
  },
  grades: {
    1: { title: "AI Tourist", description: "You’ve seen the landmarks. Maybe even asked a chatbot for directions. The machinery behind the magic? Still a little mysterious." },
    2: { title: "AI Apprentice", description: "You’ve got the basics, and you’re asking better questions. A few confidently held misconceptions are still along for the ride." },
    3: { title: "AI Literate", description: "You understand the core ideas and know these systems have limits. You’re a thoughtful user, not an unquestioning one." },
    4: { title: "AI Practitioner", description: "Strong fundamentals, savvy application, healthy skepticism. You can use the tools without letting the tools use your judgment." },
    5: { title: "AI Native", description: "You can explain the machinery, apply it thoughtfully, and spot the nonsense. Not omniscient—just impressively hard to BS." }
  },
  gradeThresholds: [
    { grade: 5, overall: 90, minimumDimension: 80 },
    { grade: 4, overall: 75, minimumDimension: 60 },
    { grade: 3, overall: 60, minimumDimension: 40 },
    { grade: 2, overall: 40, minimumDimension: 0 },
    { grade: 1, overall: 0, minimumDimension: 0 }
  ],
  recommendations: {
    tokens: "How tokenization changes what a model reads and writes",
    embeddings: "How embeddings represent relationships between pieces of information",
    "model-size": "How parameter count relates to model size—and why it doesn't tell the whole capability story",
    training: "The difference between pre-training, fine-tuning, training, and inference",
    prediction: "Why next-token prediction can produce fluent answers without fact-checking",
    context: "Context windows: what fits, what gets missed, and why longer is not always better",
    rag: "How retrieval-augmented generation grounds answers in supplied sources",
    agents: "What tool-calling agents can do—and why permission boundaries matter",
    multimodal: "How multimodal systems process combinations of text, images, and audio",
    hallucinations: "Why hallucinations happen and why confident language is not evidence",
    bias: "How training data and system design can shape biased outputs",
    verification: "Practical ways to verify AI-generated claims against reliable evidence",
    reliability: "How to evaluate model reliability, uncertainty, and error costs",
    throughput: "Why tokens per second measures output speed, not comprehension or reasoning",
    "llm-history": "How language models developed before ChatGPT brought them into the mainstream",
    advanced: "Advanced challenge: design evaluations that expose failure modes, test source grounding, and measure when a model should abstain."
  },
  questions: [
    {
      dimension: "conceptual", topic: "llm-history", kicker: "WHAT YEAR DID IT LAUNCH?",
      question: "Let's be honest: your first real interaction with AI (well, LLMs) was probably with ChatGPT. The tool that turned everyone into a prompt engineer overnight.",
      answers: ["2020", "2021", "2022", "2023"],
      correct: 2,
      explanation: "ChatGPT launched publicly on November 30, 2022.",
      feedbackAside: "Plot twist: LLMs existed long before ChatGPT. It just made them impossible to ignore.",
      proofImage: {
        src: "src/sam_tweet.png",
        alt: "Sam Altman's verified post announcing ChatGPT on November 30, 2022.",
        caption: "Sam Altman announced ChatGPT on November 30, 2022."
      },
      wrong: ["Too early. ChatGPT launched in 2022. LLMs were already around.", "Not quite—ChatGPT's public launch was in 2022.", "Correct. ChatGPT launched on November 30, 2022.", "A year late. ChatGPT launched in 2022."]
    },
    {
      dimension: "conceptual", topic: "tokens", kicker: "WORDS? TOO CONVENIENT.",
      question: "LLMs don't read text like you do... so what is a token?",
      answers: ["Always one complete word, exactly as you typed it.", "A chunk of text—often a word, part of a word, or punctuation.", "A single letter, because computers only understand characters.", "A unit of meaning that never changes between models."],
      correct: 1,
      explanation: "Tokens are the chunks a model processes. A token might be a whole word, part of a word, punctuation, or other text—and tokenizers vary by model.",
      resource: {
        url: "https://developers.openai.com/api/docs/tokenizer",
        label: "Check OpenAI's online tokenizer. It slices words into suspiciously tiny bits."
      },
      wrong: ["Dictionary words are cute, but tokenizers slice them up.", "Exactly. A token can be a word, part of one, or even punctuation.", "Some systems can use character-level tokens, but LLM tokenizers usually use larger chunks.", "Tokenizers differ between models, so tokens aren't universal units of meaning."]
    },
    {
      dimension: "conceptual", topic: "embeddings", kicker: "VECTORS, NOT VIBES.",
      question: "LLMs don't read text quite like you do: token IDs are mapped to vectors of numbers called embeddings. So, what's an embedding?",
      answers: ["Encrypts private text so the model cannot read it.", "A learned list of numbers that represents information and its relationships.", "Stores a perfect, searchable copy of the model’s training data.", "Measures how certain the model is that a statement is true."],
      correct: 1,
      explanation: "An embedding maps text or other data to a numerical vector. Similarity in that space can capture useful relationships—but an embedding is not encryption, a truth meter, or a perfect database.",
      wrong: ["Embeddings are representations, not a privacy feature. Please do not ship secrets on that assumption.", "Exactly. Related concepts can end up closer together in the learned vector space.", "Nope. A vector representation is not a verbatim archive or guaranteed lookup table.", "A distance in embedding space is not a confidence score or truth detector."]
    },
    {
      dimension: "conceptual", topic: "training", kicker: "PRE-TRAINING FROM SCRATCH COSTS. FINE-TUNING BUILDS.",
      question: "Training a frontier LLM from scratch requires massive datasets, specialized infrastructure, thousands of GPU-hours, and a serious budget. So what's the difference between pre-training and fine-tuning?",
      answers: ["Pre-training learns broad patterns from large datasets; fine-tuning further adapts an already pre-trained model for a narrower task or behavior.", "Pre-training adapts a model to one narrow task; fine-tuning trains a new model from scratch on broad data.", "Pre-training retrieves documents at answer time; fine-tuning expands the model's context window.", "Pre-training teaches grammar; fine-tuning guarantees factual answers."],
      correct: 0,
      explanation: "Pre-training learns broad patterns from data and creates the starting model. Fine-tuning continues from those pre-trained weights using more targeted data or objectives. The huge compute bill is for frontier-scale training from scratch—not every model or fine-tune.",
      wrong: ["Exactly. Fine-tuning starts from a pre-trained model and adapts it further.", "That's backwards: fine-tuning builds on the pre-trained model; it doesn't train a new one from scratch.", "Retrieval and context windows are different techniques, not pre-training or fine-tuning.", "Neither stage guarantees factual answers; fine-tuning does not install a truth detector."]
    },
    {
      dimension: "conceptual", topic: "training", kicker: "LEARNING MODE ≠ ANSWERING MODE.",
      question: "What’s the key difference between training and inference?",
      answers: ["Training is done by people; inference is done by machines.", "Training adjusts model parameters; inference uses a trained model to produce outputs.", "Inference is when the model looks up its training data.", "They’re two names for the same process."],
      correct: 1,
      explanation: "During training, optimization updates model parameters from data. During inference, the trained model processes an input to generate a result. Some systems can be updated later, but ordinary inference is not training.",
      wrong: ["Both involve machines, and people can be involved in preparing data or evaluating either stage.", "That’s the distinction. Inference is the model doing its job, not learning from your chat.", "Inference runs the learned model; it is not a guaranteed search of its training set.", "Different processes, different compute bills."]
    },
    {
      dimension: "conceptual", topic: "model-size", kicker: "SMALL IS RELATIVE. SO ARE BIG NUMBERS.",
      question: "SLMs and LLMs differ in several ways, but let's talk model size. Roughly how many parameters would you expect in an SLM compared to a typical large LLM?",
      answers: ["An SLM is often around 1–10 billion parameters; a large LLM is often tens to hundreds of billions, though the labels have no fixed cutoff.", "An SLM usually has fewer than 1,000 parameters; a large LLM has around 10,000.", "SLMs and large LLMs usually have the same number of parameters; only their training data differs.", "SLMs use fewer tokens but have the same number of parameters."],
      correct: 0,
      explanation: "Many models marketed as small have roughly 1–10 billion parameters, while large models can have tens or hundreds of billions. But SLM and LLM are fuzzy labels, not standardized parameter thresholds—and parameter count alone doesn't determine capability.",
      wrong: ["That's the rough scale: SLMs are often in the low billions; large LLMs can reach tens or hundreds of billions. The boundary isn't standardized.", "That is far too small: modern language models commonly have millions to billions of parameters.", "Their sizes often differ substantially, although model size isn't the only difference.", "The labels refer roughly to scale; an SLM isn't defined as having more parameters."]
    },
    {
      dimension: "conceptual", topic: "prediction", kicker: "PREDICTION ≠ KNOWING.",
      question: "At its core, a typical language model generates text by…",
      answers: ["Retrieving the closest matching response from its training dataset.", "Running an autoregressive loop that predicts the next token based on the preceding context.", "Searching the internet for an answer before every response.", "Assigning probabilities to every possible sentence and selecting the best one."],
      correct: 1,
      explanation: "A typical autoregressive language model predicts a distribution over the next token given the preceding context, then generates tokens in sequence. Fluent text is not proof of verified facts or human-like thought.",
      wrong: ["There is no built-in universal encyclopedia doing a fact check for every sentence.", "That’s the central idea: next-token prediction, repeated over a sequence.", "Browsing is an extra tool some products can provide—not what every model does by default.", "The output can look thoughtful without establishing human-like understanding."]
    },
    {
      dimension: "practical", topic: "throughput", kicker: "OUTPUT SPEED ≠ THINKING SPEED.",
      question: "An average adult reads roughly 5 tokens per second. Modern LLMs can generate tens or even hundreds of tokens per second. So what does this tell you?",
      answers: ["LLMs understand information 10–60 times faster than humans.", "LLMs can generate text 10–20 times faster than the average human can read it.", "LLMs process 10–60 times more information per second.", "LLMs can think and respond almost instantly because they don't need to process context."],
      correct: 1,
      explanation: "Comparing output tokens per second to a person's reading rate tells you how quickly generated text can appear. It doesn't measure comprehension or reasoning—and tokens aren't the same thing as information.",
      feedbackAside: "Just remember: this compares output speed, not comprehension or reasoning speed.",
      wrong: ["Fast output isn't evidence that the model understands information faster than a person.", "Right: this compares text generation speed with human reading speed.", "Tokens per second counts generated tokens, not how much information is processed or understood.", "LLMs still process their context; fast output doesn't mean they're skipping it."]
    },
    {
      dimension: "practical", topic: "context", kicker: "YES, THERE IS A “TOO MUCH INFORMATION.”",
      question: "A model has a large context window. What does that guarantee?",
      answers: ["It can accept more input at once, within its token limit.", "It will accurately remember every detail forever.", "It will use every part of a long prompt equally well.", "It can access the whole internet."],
      correct: 0,
      explanation: "A context window limits how many tokens the model can process in one interaction. Larger windows allow more input, but do not guarantee perfect recall, equal attention to every detail, persistent memory, or internet access.",
      wrong: ["Correct. A context window is a capacity limit, not a memory superpower.", "The context is not permanent memory. New chats may start fresh.", "Important details can still be overlooked, especially in long inputs.", "A window measures context size, not whether browsing is available."]
    },
    {
      dimension: "practical", topic: "rag", kicker: "GIVE THE MODEL SOURCES. KEEP YOUR RECEIPTS.",
      question: "What is retrieval-augmented generation (RAG) for?",
      answers: ["Making the model’s training run finish faster.", "Finding relevant external material and supplying it as context for a generated answer.", "Making an AI-generated answer legally authoritative.", "Fine-tuning the model every time a user asks something."],
      correct: 1,
      explanation: "RAG retrieves relevant material—such as passages from a document collection—and places it in the model’s context for generation. Retrieval can help ground answers, but sources can still be incomplete, irrelevant, or misrepresented.",
      wrong: ["RAG adds a retrieval step at answer time; it is not a training speed hack.", "Exactly. Retrieve useful evidence, then generate with that evidence in context.", "Citations are not a magic authority stamp. Check the source and the claim.", "RAG retrieves at answer time; fine-tuning updates model parameters."]
    },
    {
      dimension: "practical", topic: "agents", kicker: "AN AGENT WITH PERMISSIONS IS STILL A SOFTWARE SYSTEM.",
      question: "An AI agent can use tools to book meetings. What should you care about most?",
      answers: ["Whether it has clear permissions, confirmation steps, and a way to inspect actions.", "Whether its chat bubbles look friendly.", "Whether it uses the word “agent” in its product name.", "Nothing: tool calls are just text, so they cannot change anything."],
      correct: 0,
      explanation: "A tool-using agent can cause real side effects. Limit its permissions, require confirmation for consequential actions, and make tool activity inspectable. A polished chat interface is not a safety boundary.",
      wrong: ["Yes. Actions need sensible permissions, oversight, and a clear audit trail.", "Friendly typography is lovely; it is not an access-control system.", "Marketing terminology cannot tell you what the system can actually do.", "Tool calls can send messages, change records, or spend money. Text with consequences."]
    },
    {
      dimension: "practical", topic: "multimodal", kicker: "MORE THAN A TEXT BOX. STILL NOT MAGIC.",
      question: "What does “multimodal” mean for an AI model?",
      answers: ["It can process or generate more than one kind of data, such as text, images, or audio.", "It runs on multiple computers at the same time.", "It combines several AI companies into one subscription.", "It can understand every modality with equal accuracy."],
      correct: 0,
      explanation: "Multimodal models work with multiple data types, such as text, images, or audio. The supported inputs and outputs—and reliability for each—vary by system and task.",
      wrong: ["That’s it: more than one modality, such as text and images.", "That’s distributed computing, not what multimodal means.", "A surprisingly normal subscription plan, but not a model capability.", "Support does not mean equal performance. Always test the specific task."]
    },
    {
      dimension: "critical", topic: "hallucinations", kicker: "SOUNDS LEGIT. IS LEGIT. TWO DIFFERENT THINGS.",
      question: "An AI cites a convincing-looking academic paper. What’s your next move?",
      answers: ["Trust it if the citation format is correct.", "Verify that the paper exists and supports the specific claim.", "Ask the same model whether it made the citation up.", "Assume peer review means the AI’s summary is accurate."],
      correct: 1,
      explanation: "Models can produce fabricated or inaccurate citations. Look up the source using a reliable index, then check that it actually supports the specific claim being made.",
      wrong: ["Punctuation is not peer review. Check that the source exists and says what the answer claims.", "Yes: verify both existence and relevance at the original source.", "A second answer from the same model is not independent verification.", "A real paper can still be misquoted, misrepresented, or irrelevant."]
    },
    {
      dimension: "critical", topic: "bias", kicker: "“THE DATA SAID SO” ISN’T A NEUTRALITY CERTIFICATE.",
      question: "Why can an AI model produce biased results?",
      answers: ["Its data, design choices, and evaluation can reflect or amplify existing bias.", "Math automatically removes human bias from its inputs.", "Bias only appears if someone explicitly tells the model to be biased.", "A sufficiently large model has seen enough data to become neutral."],
      correct: 0,
      explanation: "Bias can enter through training data, labels, objectives, product design, and deployment context. Scale or mathematical form alone does not guarantee fairness.",
      wrong: ["Exactly. Bias can come from data, design, measurement, and use—not only malicious instructions.", "Mathematics does not magically cleanse biased or incomplete inputs.", "Unintended bias can emerge without anyone explicitly requesting it.", "More data can also mean more examples of harmful or skewed patterns."]
    },
    {
      dimension: "critical", topic: "verification", kicker: "A FLUENT SENTENCE IS NOT A SOURCE.",
      question: "A chatbot gives a confident answer about a rule that changed last month. What’s the most sensible response?",
      answers: ["Treat confidence as a useful measure of freshness.", "Check a current, authoritative source; use browsing only if the system actually has it.", "Regenerate until the answer sounds less uncertain.", "Assume it knows because the rule existed in its training data."],
      correct: 1,
      explanation: "A model’s confident tone is not a reliable signal of accuracy or recency. Check a current authoritative source; browsing must be available and its sources still need verification.",
      wrong: ["Tone is not a timestamp. Confidence can stay high while facts get stale.", "Exactly. Check a current source; “it searched” still doesn’t mean “it’s right.”", "A more hesitant-sounding guess is still a guess.", "Training data may be out of date, and learned text is not a live rulebook."]
    },
    {
      dimension: "critical", topic: "reliability", kicker: "EVALUATE THE CLAIM, NOT THE AESTHETICS.",
      question: "An AI summarizes a report you provided. What is the strongest quick quality check?",
      answers: ["Check whether the summary is shorter and smoother than the report.", "Compare important claims and numbers with the original report.", "Ask the same model to rate its own summary.", "See whether the summary uses technical language."],
      correct: 1,
      explanation: "Compare the claims that matter—especially figures, caveats, and conclusions—with the source document. Polished prose or self-ratings do not establish faithful summarization.",
      wrong: ["Smooth and short can still mean “quietly omitted the crucial caveat.”", "Yes. Verify key details against the source, especially facts and caveats.", "Self-grading is not an independent check. Nice try, though.", "Jargon can decorate an error just as well as it decorates the truth."]
    }
  ]
};
