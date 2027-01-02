window.QUIZ_DATA = {
  dimensions: {
    conceptual: { label: "Conceptual knowledge", shortLabel: "CONCEPTUAL", weight: 0.6, color: "var(--acid)" },
    practical: { label: "Practical knowledge", shortLabel: "PRACTICAL", weight: 0.4, color: "var(--purple)" }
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
    rag: "How retrieval-augmented generation grounds answers in supplied sources",
    agents: "What tool-calling agents can do—and why permission boundaries matter",
    "open-weights": "What open-weight means—and how model licenses, training data, and deployment responsibilities differ",
    multimodal: "How multimodal systems process combinations of text, images, and audio",
    throughput: "Why tokens per second measures output speed, not comprehension or reasoning",
    "llm-history": "How language models developed before ChatGPT brought them into the mainstream",
    advanced: "Advanced challenge: design evaluations that expose failure modes, test source grounding, and measure when a model should abstain."
  },
  questions: [
    {
      dimension: "conceptual", topic: "llm-history", kicker: "WHAT YEAR DID IT LAUNCH?",
      question: "Time files when you vibecode. What year did ChatGPT become publicly available?",
      answers: ["2020", "2021", "2022", "2023"],
      correct: 2,
      // explanation: "ChatGPT launched publicly on November 30, 2022.",
      feedbackAside: "Plot twist: LLMs existed long before ChatGPT. It just made them impossible to ignore.",
      interaction: {
        type: "timeline",
        title: "A QUICK GPT TIMELINE",
        steps: [
          { label: "GPT-1", date: "2018" },
          { label: "GPT-2" },
          { label: "GPT-3" },
          {
            label: "SAM'S TWEET ↗",
            url: "https://x.com/sama/status/1598038815599661056?lang=en"
          }
        ]
      },
      proofImage: {
        src: "src/sam_tweet.png",
        alt: "Sam Altman's verified post announcing ChatGPT on November 30, 2022."
      },
      wrong: ["Too early. ChatGPT launched in 2022. LLMs were already around.", "Not quite—ChatGPT's public launch was in 2022.", "Correct. ChatGPT launched on November 30, 2022.", "A year late. ChatGPT launched in 2022."]
    },
    {
      dimension: "conceptual", topic: "tokens", kicker: "WORDS? TOO CONVENIENT.",
      question: "LLMs don't read text as you do... so what is a token?",
      interaction: {
        type: "tokenization",
        // note: "ILLUSTRATIVE SPLIT · TOKENIZERS VARY BY MODEL",
        replayLabel: "REPLAY TOKENIZATION",
        tokens: ["LL", "Ms", " don", "'t", " read", " text", " as", " you", " do", "...", " so", " what", " is", " a", " tok", "en", "?"]
      },
      answers: ["Always one complete word, exactly as you typed it.", "A chunk of text—often a word, part of a word, or punctuation.", "A single letter, because computers only understand characters.", "A unit of meaning that never changes between models."],
      correct: 1,
      explanation: "Tokens are the chunks a model processes. A token might be a whole word, part of a word, punctuation, or other text—and tokenizers vary by model.",
      resource: {
        url: "https://developers.openai.com/api/docs/tokenizer",
        label: "Try OpenAI's tokenizer to see how text is split into tokens."
      },
      wrong: ["Dictionary words are cute, but tokenizers slice them up.", "Exactly. A token can be a word, part of one, or even punctuation.", "Some systems can use character-level tokens, but LLM tokenizers usually use larger chunks.", "Tokenizers differ between models, so tokens aren't universal units of meaning."]
    },
    {
      dimension: "conceptual", topic: "embeddings", kicker: "VECTORS, NOT VIBES.",
      question: "Text is split into tokens. Each token gets an ID, which is used to look up a vector in a learned embedding matrix. What is this vector called, and what does it represent?",
      interaction: {
        type: "vector-space",
        title: "ROTATE A TOY 3D VECTOR SPACE",
        note: "Drag to rotate. Nearby concepts are more related. Real embeddings use many more dimensions.",
        prompt: "Select a concept to reveal its closest neighbor.",
        points: [
          { label: "cat", x: -0.72, y: -0.32, z: 0.1 },
          { label: "kitten", x: -0.65, y: 0.18, z: 0.08 },
          { label: "car", x: 0.48, y: -0.4, z: -0.1 },
          { label: "bus", x: 0.76, y: -0.1, z: 0.12 },
          { label: "truck", x: 0.46, y: 0.22, z: -0.04 }
        ]
      },
      answers: ["An embedding — a numerical representation of a token in a high-dimensional space.", "A logit — the probability assigned to a token.", "A positional encoding — a representation of the token's meaning.", "A gradient — a measure of how much the model's weights need to change."],
      correct: 0,
      explanation: "The token ID selects a learned vector from the embedding matrix. In this toy 3D map, nearby points represent related items; real embedding vectors have many dimensions. A logit is a raw score, a positional encoding represents sequence position, and gradients guide training updates.",
      wrong: ["Exactly. The token ID is used to look up its learned embedding vector.", "A logit is a raw score for a possible token, not an embedding vector or a probability by itself.", "Positional encodings represent where a token occurs in the sequence, not its meaning.", "Gradients guide parameter updates during training; they're not token representations."]
    },
    {
      dimension: "conceptual", topic: "training", kicker: "PRE-TRAINING FROM SCRATCH COSTS. FINE-TUNING BUILDS.",
      question: "Training a frontier LLM from scratch requires massive datasets, specialized infrastructure. But most models don't stop there. So, what's the difference between pre-training and fine-tuning?",
      interaction: {
        type: "training-stages",
        title: "TWO STAGES. ONE MODEL, MORE FOCUSED.",
        replayLabel: "REPLAY THE LEARNING",
        stages: [
          {
            label: "01 / PRE-TRAINING",
            description: "Broad, mixed data",
            inputs: ["Books", "Code", "Conversations"],
            outcome: "Learns broad patterns"
          },
          {
            label: "02 / FINE-TUNING",
            description: "Focused examples",
            inputs: ["Support Q&A", "Style guide"],
            outcome: "Adapts the same model for a specific task"
          }
        ]
      },
      answers: ["Pre-training learns broad patterns from large datasets; fine-tuning further adapts an already pre-trained model for a narrower task or behavior.", "Pre-training adapts a model to one narrow task; fine-tuning trains a new model from scratch on broad data.", "Pre-training retrieves documents at answer time; fine-tuning expands the model's context window.", "Pre-training teaches grammar; fine-tuning guarantees factual answers."],
      correct: 0,
      explanation: "Pre-training learns broad patterns from data and creates the starting model. Fine-tuning continues from those pre-trained weights using more targeted data or objectives. The huge compute bill is for frontier-scale training from scratch—not every model or fine-tune.",
      wrong: ["Exactly. Fine-tuning starts from a pre-trained model and adapts it further.", "That's backwards: fine-tuning builds on the pre-trained model; it doesn't train a new one from scratch.", "Retrieval and context windows are different techniques, not pre-training or fine-tuning.", "Neither stage guarantees factual answers; fine-tuning does not install a truth detector."]
    },
    {
      dimension: "conceptual", topic: "training", kicker: "LEARNING MODE ≠ ANSWERING MODE.",
      question: "What’s the key difference between training and inference?",
      interaction: {
        type: "training-inference",
        title: "SAME MODEL. DIFFERENT MODE.",
        modes: {
          train: {
            label: "TRAIN",
            input: "Training examples",
            output: "Prediction + target",
            parameterStatus: "WEIGHTS UPDATE",
            explanation: "Compare predictions with targets; optimization adjusts weights to reduce error."
          },
          inference: {
            label: "INFERENCE",
            input: "Your prompt",
            output: "Generated response",
            parameterStatus: "WEIGHTS HELD FIXED",
            explanation: "Use learned weights to generate a response. Standard inference does not update them."
          }
        },
        parameters: [
          { label: "w1", before: "0.42", after: "0.46" },
          { label: "w2", before: "-0.18", after: "-0.13" },
          { label: "w3", before: "0.71", after: "0.74" }
        ]
      },
      answers: ["Training is done by people; inference is done by machines.", "Training adjusts model parameters; inference uses a trained model to produce outputs.", "Inference is when the model looks up its training data.", "They’re two names for the same process."],
      correct: 1,
      explanation: "During training, optimization updates model parameters from data. During inference, the trained model processes an input to generate a result. Some systems can be updated later, but ordinary inference is not training.",
      wrong: ["Both involve machines, and people can be involved in preparing data or evaluating either stage.", "That’s the distinction. Inference is the model doing its job, not learning from your chat.", "Inference runs the learned model; it is not a guaranteed search of its training set.", "Different processes, different compute bills."]
    },
    {
      dimension: "conceptual", topic: "model-size", kicker: "SMALL IS RELATIVE. SO ARE BIG NUMBERS.",
      question: "How big are language models, really? Let's compare parameter counts. Which statement is closest to reality?",
      interaction: {
        type: "parameter-scale",
        title: "1B → 405B PARAMETERS",
        values: [
          { label: "1B", parameters: 1 },
          { label: "7B", parameters: 7 },
          { label: "70B", parameters: 70 },
          { label: "405B", parameters: 405 }
        ]
      },
      answers: ["Small language models often have around 1–10 billion parameters; large LLMs can have tens or hundreds of billions.", "Small language models have thousands of parameters; large LLMs have millions.", "Most language models have roughly the same number of parameters. Their capabilities mainly depend on training data.", "LLMs typically start at one trillion parameters. Anything smaller is an SLM."],
      correct: 0,
      explanation: "That's the rough scale: small language models are often in the low billions, while large LLMs can have tens or hundreds of billions. The labels aren't standardized cutoffs, though, and parameter count alone doesn't determine a model's capabilities.",
      wrong: ["Exactly. It's a rough comparison, not a standardized boundary between SLMs and LLMs.", "Those counts are far too low; modern language models commonly have billions of parameters.", "Model sizes vary widely. Training data matters, but it isn't the only factor behind capability.", "A trillion parameters is not a minimum for being an LLM; the SLM/LLM labels have no fixed cutoff."]
    },
    {
      dimension: "conceptual", topic: "prediction", kicker: "PREDICTION ≠ KNOWING.",
      question: "At its core, a typical language model generates text by…",
      interaction: {
        type: "word-prediction",
        words: [
          { text: "Retrieving", probability: 8 },
          { text: "Running", probability: 72 },
          { text: "Searching", probability: 12 },
          { text: "Assigning", probability: 8 }
        ]
      },
      answers: ["Retrieving the closest matching response from its training dataset.", "Running an autoregressive loop that predicts the next token based on the preceding context.", "Searching the internet for an answer before every response.", "Assigning probabilities to every possible sentence and selecting the best one."],
      correct: 1,
      explanation: "A typical autoregressive language model predicts a distribution over the next token given the preceding context, then generates tokens in sequence. Fluent text is not proof of verified facts or human-like thought.",
      wrong: ["There is no built-in universal encyclopedia doing a fact check for every sentence.", "That’s the central idea: next-token prediction, repeated over a sequence.", "Browsing is an extra tool some products can provide—not what every model does by default.", "The output can look thoughtful without establishing human-like understanding."]
    },
    {
      dimension: "practical", topic: "throughput", kicker: "FAST GENERATION. SLOWER HUMAN REVIEW.",
      question: "An average adult reads roughly 5 tokens per second. An LLM can generate 100+ tokens per second. So, what's the catch when you're vibe coding?",
      interaction: {
        type: "speed-typing",
        tokenDelayMs: 28
      },
      answers: ["You can review AI-generated code at roughly 100 tokens per second too.", "AI can generate 100+ tokens per second, while you can only read around 5. That's a 20× speed gap.", "AI generates code 20× faster because it understands languages better.", "Generating 100 tokens per second means the AI can process 20× more information than a human."],
      correct: 1,
      explanation: "That's a serious speed mismatch. AI can generate code roughly 20× faster than you can read it. And reading is just step one—you still need to understand, review, test, and debug it. Welcome to cognitive overload.",
      feedbackAside: "The AI's done typing. Congratulations: you're now the bottleneck.",
      wrong: ["The model's output speed doesn't make your reading or review speed any faster.", "Right: roughly 100 generated tokens versus 5 read tokens per second is a 20× output-to-reading speed gap.", "Generation speed doesn't show that a model understands programming languages better.", "Tokens per second measures token output, not how much information the model processes."]
    },
    {
      dimension: "practical", topic: "agents", kicker: "AN AGENT IS A SYSTEM, NOT A MODEL INSTALLER.",
      question: "Everyone's talking about AI agents. But does turning an LLM into an agent mean installing another model or a separate AI application?",
      interaction: {
        type: "agent-loop",
        stages: [
          { label: "Think", phase: "REASON", description: "Interpret the goal and plan a next step." },
          { label: "Tool", phase: "EXECUTE", description: "Call a tool or carry out that step." },
          { label: "Observe", phase: "EVALUATE", description: "Inspect what happened and what came back." },
          { label: "Act", phase: "DECIDE NEXT STEP", description: "Choose another tool or action—or finish." }
        ]
      },
      answers: ["Yes. An agent needs a separate orchestration model to supervise the primary LLM.", "No. An agent is an LLM configured with instructions, tools, and a control loop that allows it to perform tasks and take actions.", "No. Any LLM with access to a sufficiently detailed prompt can be considered an agent.", "No. Any LLM automatically becomes an agent as soon as you send it a prompt."],
      correct: 1,
      explanation: "An agent is usually an application or system pattern around a model: it may give the model tools and instructions, then run a control loop to act on results. It can reuse an existing model and live inside an existing product. The exact architecture varies.",
      wrong: ["Not necessarily. Many agents call an existing hosted model rather than installing another one.", "Right. Agent behavior comes from the surrounding system, tools, and control flow—not inherently from a separate model or app.", "A supervising model can be used, but it isn't a requirement for an agent.", "A plain prompt-and-response call isn't automatically an agent; tool use and orchestration are typical agent features."]
    },
    {
      dimension: "practical", topic: "rag", kicker: "GIVE THE MODEL SOURCES. KEEP YOUR RECEIPTS.",
      question: "You ask an LLM about a policy buried in your company's internal documentation, which it wasn't trained on. What mechanism lets it answer using those documents?",
      interaction: {
        type: "rag-retrieval",
        prompt: "How much annual leave do I get?",
        sources: [
          { title: "Travel policy", excerpt: "Flights require manager approval." },
          { title: "Annual leave policy", excerpt: "20 days of leave per year.", relevant: true },
          { title: "Health benefits", excerpt: "Medical and dental plan options." }
        ],
        contextLabel: "PROMPT + RETRIEVED CONTEXT",
        answer: "The sample policy provides 20 days of annual leave.",
        replayLabel: "REPLAY RETRIEVAL"
      },
      answers: ["RAG: retrieve relevant, authorized passages at query time and provide them to the model as context.", "Fine-tuning: retrain the model on every document so it memorizes the latest policies.", "A larger context window: it automatically gives the model access to every company file.", "Lowering the temperature: it makes the model's existing knowledge more accurate."],
      correct: 0,
      explanation: "RAG retrieves relevant material—such as passages from internal documentation—and places it in the model's context when it answers. The retrieval system still needs proper access controls, and retrieved sources can be incomplete or misrepresented.",
      wrong: ["Exactly. RAG retrieves relevant, authorized passages and supplies them as context at answer time.", "Fine-tuning updates model parameters; RAG can supply current documents without retraining the model.", "A context window holds information given to the model; it does not grant access to files by itself.", "Temperature affects output variation, not access to internal documents or factual accuracy."]
    },
    {
      dimension: "practical", topic: "open-weights", kicker: "OPEN WEIGHTS ≠ OPEN SOURCE...TAP THE CARDS",
      question: "A model's weights are available to download. What does “open-weight” tell you—and what doesn't it guarantee?",
      interaction: {
        type: "open-weight-layers",
        layers: [
          { id: "weights", label: "WEIGHTS", status: "TENSOR FILES", tensor: [["0.12", "-0.34", "0.08"], ["0.71", "0.25", "-0.49"]], defaultOpen: true },
          { id: "code", label: "SOURCE CODE", status: "NOT IMPLIED", detail: "The code may or may not be released." },
          { id: "data", label: "TRAINING DATA", status: "NOT IMPLIED", detail: "The training data may remain private or undisclosed." },
          { id: "license", label: "LICENSE", status: "CHECK TERMS", detail: "Use, modification, and redistribution can have conditions." }
        ]
      },
      answers: ["You can access the model's learned parameters, but its code, training data, and usage rights depend on what's released and its license.", "The source code, training data, and a license allowing any use are all automatically public.", "You can freely modify and use the model for any purpose, with no restrictions.", "The model is guaranteed to be safer and more accurate than closed models."],
      correct: 0,
      explanation: "Open-weight generally means the trained parameters are made available. It does not automatically make the training data or full source code public, and the license may limit how you can use or redistribute the model.",
      wrong: ["Right. Weights may be downloadable, but code, data, and usage rights are separate questions.", "Not necessarily. Weights can be released without the training data or source code, and license terms vary.", "Check the specific license: open weights do not automatically mean unrestricted use.", "Availability says nothing by itself about safety or accuracy; evaluate the model for your use case."]
    },
    {
      dimension: "practical", topic: "multimodal", kicker: "MULTIMODAL. STILL NOT MAGIC.",
      question: "When you interact with an AI system like ChatGPT, are you interacting with just one LLM behind the scenes?",
      answers: [
        "Yes. Everything, including text, image and audio generation, is handled by a single LLM.",
        "Not necessarily. AI assistants can combine different models, such as LLMs, image-generation diffusion models, and audio models.",
        "No. Every AI assistant is actually a collection of independent LLMs.",
        "Yes. But multimodal LLMs are simply trained on more text than regular LLMs."
      ],
      correct: 1,
      explanation: "Not necessarily. An assistant may use a single model that handles multiple modalities or orchestrate specialized models—for example, an LLM, an image-generation diffusion model, and an audio model. The architecture varies by product.",
      wrong: [
        "Some assistants use one multimodal model, but others combine multiple specialized models.",
        "Right. Assistants may combine language, image, and audio models; the architecture varies.",
        "Assistants are not all collections of independent LLMs. Some use one multimodal model or combine different kinds of models.",
        "Multimodality is not simply a matter of more text training; it involves handling additional modalities."
      ]
    },
  ]
};
