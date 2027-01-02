(() => {
  "use strict";

  const data = window.QUIZ_DATA;
  const elements = {
    intro: document.querySelector("#intro-view"),
    quiz: document.querySelector("#quiz-view"),
    results: document.querySelector("#results-view"),
    start: document.querySelector("#start-button"),
    quit: document.querySelector("#quit-button"),
    next: document.querySelector("#next-button"),
    retake: document.querySelector("#retake-button"),
    download: document.querySelector("#download-button"),
    linkedin: document.querySelector("#linkedin-button"),
    copy: document.querySelector("#copy-button"),
    questionTitle: document.querySelector("#question-title"),
    questionKicker: document.querySelector("#question-kicker"),
    questionInteraction: document.querySelector("#question-interaction"),
    answerList: document.querySelector("#answer-list"),
    feedback: document.querySelector("#feedback-panel"),
    feedbackIcon: document.querySelector("#feedback-icon"),
    feedbackVerdict: document.querySelector("#feedback-verdict"),
    feedbackReaction: document.querySelector("#feedback-reaction"),
    feedbackCopy: document.querySelector("#feedback-copy"),
    feedbackAside: document.querySelector("#feedback-aside"),
    feedbackResource: document.querySelector("#feedback-resource"),
    feedbackProof: document.querySelector("#feedback-proof"),
    feedbackProofImage: document.querySelector("#feedback-proof-image"),
    feedbackProofCaption: document.querySelector("#feedback-proof-caption"),
    progressLabel: document.querySelector("#progress-label"),
    progressPercent: document.querySelector("#progress-percent"),
    progressFill: document.querySelector("#progress-fill"),
    progressTrack: document.querySelector(".progress-track"),
    dimension: document.querySelector("#dimension-label"),
    counter: document.querySelector("#question-counter"),
    grade: document.querySelector("#grade-number"),
    title: document.querySelector("#results-title"),
    description: document.querySelector("#grade-description"),
    score: document.querySelector("#overall-score"),
    scoreBar: document.querySelector("#overall-score-bar"),
    gateNote: document.querySelector("#gate-note"),
    dimensionScores: document.querySelector("#dimension-scores"),
    personalized: document.querySelector("#personalized-feedback"),
    recommendations: document.querySelector("#recommendations"),
    resultId: document.querySelector("#result-id"),
    disclaimer: document.querySelector("#result-disclaimer"),
    toast: document.querySelector("#toast")
  };

  let questionIndex = 0;
  let answers = [];
  let toastTimeout;
  let vectorSpaceResizeObserver;

  const pad = (value) => String(value).padStart(2, "0");
  const scrollBehavior = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const setView = (view) => {
    elements.intro.hidden = view !== "intro";
    elements.quiz.hidden = view !== "quiz";
    elements.results.hidden = view !== "results";
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  function startQuiz() {
    questionIndex = 0;
    answers = [];
    setView("quiz");
    renderQuestion();
  }

  function renderQuestionTitle(question) {
    const interaction = question.interaction;
    elements.questionTitle.replaceChildren();
    elements.questionTitle.classList.toggle("is-tokenized", interaction?.type === "tokenization");
    elements.questionTitle.classList.toggle("is-word-prediction", interaction?.type === "word-prediction");
    elements.questionTitle.classList.toggle("is-speed-typing", interaction?.type === "speed-typing");
    if (interaction?.type === "tokenization") {
      elements.questionTitle.setAttribute("aria-label", question.question);
      interaction.tokens.forEach((token, index) => {
        const leadingWhitespace = token.match(/^\s+/)?.[0] || "";
        if (leadingWhitespace) {
          elements.questionTitle.append(document.createTextNode(leadingWhitespace));
        }
        const piece = document.createElement("span");
        piece.className = "token-fragment";
        piece.textContent = token.slice(leadingWhitespace.length);
        piece.style.setProperty("--token-delay", `${index * 85}ms`);
        elements.questionTitle.append(piece);
      });
      return;
    }

    if (interaction?.type === "word-prediction") {
      const prompt = document.createElement("span");
      prompt.textContent = question.question;
      const prediction = document.createElement("span");
      prediction.className = "question-word-prediction";
      prediction.setAttribute("role", "group");
      prediction.setAttribute("aria-label", "Candidate words and probabilities");
      const highestProbability = Math.max(...interaction.words.map((word) => word.probability));
      interaction.words.forEach((word, index) => {
        const item = document.createElement("span");
        item.className = "question-prediction-word";
        item.style.setProperty("--word-index", String(index));
        const text = document.createElement("span");
        text.textContent = word.text;
        const probability = document.createElement("span");
        probability.className = `question-prediction-probability${word.probability === highestProbability ? " is-highest" : ""}`;
        probability.textContent = `${word.probability}%`;
        item.append(text, probability);
        prediction.append(item);
      });
      elements.questionTitle.setAttribute("aria-label", question.question);
      elements.questionTitle.append(prompt, prediction);
      return;
    }

    if (interaction?.type === "speed-typing") {
      elements.questionTitle.setAttribute("aria-label", question.question);
      let wordIndex = 0;
      question.question.split(/(\s+)/).forEach((part) => {
        if (/^\s+$/.test(part)) {
          elements.questionTitle.append(document.createTextNode(part));
          return;
        }
        const word = document.createElement("span");
        word.className = "speed-typing-word";
        word.style.setProperty("--typing-delay", `${wordIndex * interaction.tokenDelayMs}ms`);
        word.textContent = part;
        elements.questionTitle.append(word);
        wordIndex += 1;
      });
      return;
    }

    elements.questionTitle.removeAttribute("aria-label");
    elements.questionTitle.textContent = question.question;
  }

  function renderQuestionInteraction(interaction, question) {
    vectorSpaceResizeObserver?.disconnect();
    vectorSpaceResizeObserver = null;
    elements.questionInteraction.replaceChildren();
    elements.questionInteraction.hidden = true;
    if (!interaction) return;

    if (interaction.type === "tokenization") {
      const controls = document.createElement("div");
      controls.className = "tokenization-controls";
      if (interaction.note) {
        const note = document.createElement("p");
        note.className = "tokenization-note";
        note.textContent = interaction.note;
        controls.append(note);
      }
      const replay = document.createElement("button");
      replay.type = "button";
      replay.className = "text-button tokenization-replay";
      replay.textContent = interaction.replayLabel;
      replay.addEventListener("click", () => renderQuestionTitle(question));
      controls.append(replay);
      elements.questionInteraction.append(controls);
      elements.questionInteraction.hidden = false;
      return;
    }

    if (interaction.type === "vector-space") {
      const heading = document.createElement("p");
      heading.className = "vector-space-heading";
      heading.textContent = interaction.title;
      const note = document.createElement("p");
      note.className = "vector-space-note";
      note.textContent = interaction.note;
      const canvas = document.createElement("canvas");
      canvas.className = "vector-space-canvas";
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", "Rotatable 3D toy vector-space plot. Drag to rotate; select concept buttons below to explore nearest neighbors.");
      canvas.textContent = "Rotatable 3D vector-space illustration.";
      const rotateControls = document.createElement("div");
      rotateControls.className = "vector-space-rotate-controls";
      rotateControls.setAttribute("role", "group");
      rotateControls.setAttribute("aria-label", "Rotate the 3D plot");
      const rotateHint = document.createElement("span");
      rotateHint.textContent = "ROTATE";
      rotateControls.append(rotateHint);
      const pointControls = document.createElement("div");
      pointControls.className = "vector-space-point-controls";
      pointControls.setAttribute("role", "group");
      pointControls.setAttribute("aria-label", "Choose a concept to explore");
      const readout = document.createElement("p");
      readout.className = "vector-space-readout";
      readout.setAttribute("aria-live", "polite");
      readout.textContent = interaction.prompt;
      const pointButtons = new Map();
      const rotation = { yaw: -0.55, pitch: 0.35 };
      let selectedPoint = null;
      let pointerDrag = null;
      let screenPositions = new Map();
      const nearbyPoints = (point) => interaction.points
        .filter((candidate) => candidate !== point)
        .map((candidate) => ({
          point: candidate,
          distance: (candidate.x - point.x) ** 2 + (candidate.y - point.y) ** 2 + (candidate.z - point.z) ** 2
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 1)
        .map((candidate) => candidate.point);

      const selectPoint = (point) => {
        selectedPoint = point;
        const neighbors = nearbyPoints(point);
        const nearbyLabels = new Set(neighbors.map((candidate) => candidate.label));
        interaction.points.forEach((candidate) => {
          const button = pointButtons.get(candidate.label);
          const selected = candidate === point;
          const nearby = nearbyLabels.has(candidate.label);
          button.classList.toggle("is-selected", selected);
          button.classList.toggle("is-neighbor", nearby);
          button.classList.toggle("is-muted", !selected && !nearby);
          button.setAttribute("aria-pressed", String(selected));
        });
        readout.textContent = `Closest to ${point.label}: ${neighbors[0].label}.`;
        drawPlot();
      };

      const drawPlot = () => {
        const context = canvas.getContext("2d");
        if (!context) {
          readout.textContent = "This browser cannot draw the plot. Use the concept buttons below to explore.";
          return;
        }
        const bounds = canvas.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const pixelWidth = Math.round(bounds.width * pixelRatio);
        const pixelHeight = Math.round(bounds.height * pixelRatio);
        if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
        if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.clearRect(0, 0, bounds.width, bounds.height);

        const centerX = bounds.width / 2;
        const centerY = bounds.height / 2;
        const scale = Math.min(bounds.width * 0.36, bounds.height * 0.32);
        const cosYaw = Math.cos(rotation.yaw);
        const sinYaw = Math.sin(rotation.yaw);
        const cosPitch = Math.cos(rotation.pitch);
        const sinPitch = Math.sin(rotation.pitch);
        const project = (point) => {
          const rotatedX = point.x * cosYaw - point.z * sinYaw;
          const depth = point.x * sinYaw + point.z * cosYaw;
          const rotatedY = point.y * cosPitch - depth * sinPitch;
          const rotatedDepth = point.y * sinPitch + depth * cosPitch;
          const perspective = 3.2 / (3.2 - rotatedDepth);
          return {
            x: centerX + rotatedX * scale * perspective,
            y: centerY - rotatedY * scale * perspective,
            depth: rotatedDepth
          };
        };
        const strokeSegment = (start, end, color, width = 1) => {
          const first = project(start);
          const second = project(end);
          context.strokeStyle = color;
          context.lineWidth = width;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();
        };

        const corners = [];
        [-1, 1].forEach((x) => [-1, 1].forEach((y) => [-1, 1].forEach((z) => corners.push({ x, y, z }))));
        context.strokeStyle = "#85857c44";
        context.lineWidth = 1;
        for (let first = 0; first < corners.length; first += 1) {
          for (let second = first + 1; second < corners.length; second += 1) {
            const differences = ["x", "y", "z"].filter((axis) => corners[first][axis] !== corners[second][axis]);
            if (differences.length === 1) strokeSegment(corners[first], corners[second], "#85857c44");
          }
        }
        const axes = [
          { point: { x: 1.15, y: 0, z: 0 }, label: "X" },
          { point: { x: 0, y: 1.15, z: 0 }, label: "Y" },
          { point: { x: 0, y: 0, z: 1.15 }, label: "Z" }
        ];
        axes.forEach((axis) => {
          strokeSegment({ x: 0, y: 0, z: 0 }, axis.point, "#caff3855");
          const endpoint = project(axis.point);
          context.fillStyle = "#85857c";
          context.font = "9px SFMono-Regular, Consolas, monospace";
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(axis.label, endpoint.x, endpoint.y);
        });

        screenPositions = new Map();
        const projectedPoints = interaction.points
          .map((point) => ({ point, position: project(point) }))
          .sort((a, b) => a.position.depth - b.position.depth);
        if (selectedPoint) {
          const origin = project(selectedPoint);
          nearbyPoints(selectedPoint).forEach((neighbor) => {
            const destination = project(neighbor);
            context.strokeStyle = "#caff3880";
            context.lineWidth = 1.5;
            context.beginPath();
            context.moveTo(origin.x, origin.y);
            context.lineTo(destination.x, destination.y);
            context.stroke();
          });
        }
        projectedPoints.forEach(({ point, position }) => {
          screenPositions.set(point.label, position);
          const selected = point === selectedPoint;
          const neighbor = selectedPoint && nearbyPoints(selectedPoint).includes(point);
          context.globalAlpha = selectedPoint && !selected && !neighbor ? 0.3 : 1;
          context.fillStyle = selected || neighbor ? "#caff38" : "#b59bff";
          context.beginPath();
          context.arc(position.x, position.y, selected ? 6 : 4.5, 0, Math.PI * 2);
          context.fill();
          if (selected) {
            context.strokeStyle = "#caff3880";
            context.lineWidth = 2;
            context.beginPath();
            context.arc(position.x, position.y, 10, 0, Math.PI * 2);
            context.stroke();
          }
          context.fillStyle = selected || neighbor ? "#f0efe8" : "#aaa99e";
          context.font = "10px SFMono-Regular, Consolas, monospace";
          context.textAlign = "center";
          context.textBaseline = "bottom";
          context.fillText(point.label, position.x, position.y - 7);
        });
        context.globalAlpha = 1;
      };

      const selectPointAt = (x, y) => {
        const closest = interaction.points
          .map((point) => {
            const position = screenPositions.get(point.label);
            return { point, distance: Math.hypot(position.x - x, position.y - y) };
          })
          .sort((a, b) => a.distance - b.distance)[0];
        if (closest && closest.distance <= 24) selectPoint(closest.point);
      };

      interaction.points.forEach((point) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "vector-space-choice";
        button.setAttribute("aria-pressed", "false");
        button.textContent = point.label;
        button.setAttribute("aria-label", `Explore ${point.label}`);
        button.addEventListener("click", () => selectPoint(point));
        pointButtons.set(point.label, button);
        pointControls.append(button);
      });

      const rotations = [
        { symbol: "←", label: "Rotate left", yaw: -0.3, pitch: 0 },
        { symbol: "→", label: "Rotate right", yaw: 0.3, pitch: 0 },
        { symbol: "↑", label: "Tilt up", yaw: 0, pitch: -0.3 },
        { symbol: "↓", label: "Tilt down", yaw: 0, pitch: 0.3 }
      ];
      rotations.forEach((action) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "vector-space-rotate-button";
        button.setAttribute("aria-label", action.label);
        button.textContent = action.symbol;
        button.addEventListener("click", () => {
          rotation.yaw += action.yaw;
          rotation.pitch = Math.max(-1.1, Math.min(1.1, rotation.pitch + action.pitch));
          drawPlot();
        });
        rotateControls.append(button);
      });

      canvas.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        pointerDrag = {
          id: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          lastX: event.clientX,
          lastY: event.clientY,
          moved: false
        };
        canvas.setPointerCapture(event.pointerId);
        canvas.classList.add("is-dragging");
      });
      canvas.addEventListener("pointermove", (event) => {
        if (!pointerDrag || event.pointerId !== pointerDrag.id) return;
        const deltaX = event.clientX - pointerDrag.lastX;
        const deltaY = event.clientY - pointerDrag.lastY;
        pointerDrag.lastX = event.clientX;
        pointerDrag.lastY = event.clientY;
        pointerDrag.moved ||= Math.hypot(event.clientX - pointerDrag.startX, event.clientY - pointerDrag.startY) > 4;
        if (pointerDrag.moved) {
          rotation.yaw += deltaX * 0.009;
          rotation.pitch = Math.max(-1.1, Math.min(1.1, rotation.pitch + deltaY * 0.009));
          drawPlot();
        }
      });
      canvas.addEventListener("pointerup", (event) => {
        if (!pointerDrag || event.pointerId !== pointerDrag.id) return;
        const dragged = pointerDrag.moved;
        pointerDrag = null;
        canvas.classList.remove("is-dragging");
        if (dragged) {
          readout.textContent = "Plot rotated. Select a concept to explore nearby points.";
        } else {
          const bounds = canvas.getBoundingClientRect();
          selectPointAt(event.clientX - bounds.left, event.clientY - bounds.top);
        }
      });
      canvas.addEventListener("pointercancel", () => {
        pointerDrag = null;
        canvas.classList.remove("is-dragging");
      });

      elements.questionInteraction.append(heading, note, canvas, rotateControls, pointControls, readout);
      elements.questionInteraction.hidden = false;
      drawPlot();
      vectorSpaceResizeObserver = new ResizeObserver(drawPlot);
      vectorSpaceResizeObserver.observe(canvas);
      return;
    }

    if (interaction.type === "training-stages") {
      const demo = document.createElement("div");
      demo.className = "training-demo";
      const heading = document.createElement("p");
      heading.className = "training-demo-heading";
      heading.textContent = interaction.title;
      const stageMeta = document.createElement("div");
      stageMeta.className = "training-stage-meta";
      const stageCount = document.createElement("span");
      stageCount.className = "training-stage-count";
      stageCount.setAttribute("aria-live", "polite");
      stageCount.textContent = `01 / ${String(interaction.stages.length).padStart(2, "0")}`;
      stageMeta.append(stageCount);

      const card = document.createElement("div");
      card.className = "training-flip-card";
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", "Pre-training followed by fine-tuning");
      const cardInner = document.createElement("div");
      cardInner.className = "training-flip-card-inner";
      const faces = interaction.stages.map((stage, index) => {
        const face = document.createElement("section");
        face.className = "training-stage-face";
        face.setAttribute("aria-hidden", String(index !== 0));
        const label = document.createElement("h3");
        label.className = "training-stage-label";
        label.textContent = stage.label;
        const description = document.createElement("p");
        description.className = "training-stage-description";
        description.textContent = stage.description;
        const inputs = document.createElement("ul");
        inputs.className = "training-inputs";
        inputs.setAttribute("aria-label", `Training inputs: ${stage.description}`);
        stage.inputs.forEach((input) => {
          const chip = document.createElement("li");
          chip.className = "training-input-chip";
          chip.textContent = input;
          inputs.append(chip);
        });
        const outcome = document.createElement("p");
        outcome.className = "training-outcome";
        outcome.textContent = stage.outcome;
        face.append(label, description, inputs, outcome);
        cardInner.append(face);
        return face;
      });
      card.append(cardInner);

      const replay = document.createElement("button");
      replay.type = "button";
      replay.className = "text-button training-replay";
      replay.textContent = interaction.replayLabel;
      let flipTimer;
      const playStages = () => {
        window.clearTimeout(flipTimer);
        card.classList.remove("is-flipped");
        faces.forEach((face, index) => face.setAttribute("aria-hidden", String(index !== 0)));
        stageCount.textContent = `01 / ${String(interaction.stages.length).padStart(2, "0")}`;
        if (interaction.stages.length > 1) {
          flipTimer = window.setTimeout(() => {
            card.classList.add("is-flipped");
            faces.forEach((face, index) => face.setAttribute("aria-hidden", String(index !== 1)));
            stageCount.textContent = `02 / ${String(interaction.stages.length).padStart(2, "0")}`;
          }, 2200);
        }
      };
      playStages();
      replay.addEventListener("click", () => {
        playStages();
      });
      demo.append(heading, stageMeta, card, replay);
      elements.questionInteraction.append(demo);
      elements.questionInteraction.hidden = false;
      return;
    }

    if (interaction.type === "training-inference") {
      const demo = document.createElement("div");
      demo.className = "training-inference-demo";
      const heading = document.createElement("p");
      heading.className = "training-demo-heading";
      heading.textContent = interaction.title;
      const controls = document.createElement("div");
      controls.className = "training-mode-controls";
      controls.setAttribute("role", "group");
      controls.setAttribute("aria-label", "Choose model mode");
      const modeButtons = new Map();
      Object.entries(interaction.modes).forEach(([modeId, mode]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "training-mode-button";
        button.setAttribute("aria-pressed", "false");
        button.textContent = mode.label;
        modeButtons.set(modeId, button);
        controls.append(button);
      });

      const diagram = document.createElement("div");
      diagram.className = "training-inference-diagram";
      const input = document.createElement("div");
      input.className = "training-mode-io";
      const inputLabel = document.createElement("span");
      inputLabel.className = "training-mode-label";
      inputLabel.textContent = "INPUT";
      const inputValue = document.createElement("strong");
      inputValue.className = "training-mode-value";
      input.append(inputLabel, inputValue);

      const inputArrow = document.createElement("span");
      inputArrow.className = "training-flow-arrow";
      inputArrow.setAttribute("aria-hidden", "true");
      inputArrow.textContent = "→";

      const parameterPanel = document.createElement("div");
      parameterPanel.className = "training-parameter-panel";
      const parameterHeading = document.createElement("span");
      parameterHeading.className = "training-mode-label";
      parameterHeading.textContent = "MODEL PARAMETERS";
      const parameterList = document.createElement("div");
      parameterList.className = "training-parameter-list";
      const parameterValues = new Map();
      interaction.parameters.forEach((parameter) => {
        const item = document.createElement("div");
        item.className = "training-parameter";
        const name = document.createElement("span");
        name.className = "training-parameter-name";
        name.textContent = parameter.label;
        const values = document.createElement("span");
        values.className = "training-parameter-values";
        const before = document.createElement("span");
        before.className = "training-parameter-before";
        before.textContent = parameter.before;
        const arrow = document.createElement("span");
        arrow.className = "training-parameter-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↓";
        const after = document.createElement("span");
        after.className = "training-parameter-after";
        after.textContent = parameter.after;
        values.append(before, arrow, after);
        item.append(name, values);
        parameterList.append(item);
        parameterValues.set(parameter.label, { before, arrow });
      });
      const parameterStatus = document.createElement("span");
      parameterStatus.className = "training-parameter-status";
      parameterPanel.append(parameterHeading, parameterList, parameterStatus);

      const outputArrow = document.createElement("span");
      outputArrow.className = "training-flow-arrow";
      outputArrow.setAttribute("aria-hidden", "true");
      outputArrow.textContent = "→";

      const output = document.createElement("div");
      output.className = "training-mode-io";
      const outputLabel = document.createElement("span");
      outputLabel.className = "training-mode-label";
      outputLabel.textContent = "OUTPUT";
      const outputValue = document.createElement("strong");
      outputValue.className = "training-mode-value";
      output.append(outputLabel, outputValue);

      diagram.append(input, inputArrow, parameterPanel, outputArrow, output);
      const explanation = document.createElement("p");
      explanation.className = "training-mode-explanation";
      explanation.setAttribute("aria-live", "polite");

      const setMode = (modeId) => {
        const mode = interaction.modes[modeId];
        const isTraining = modeId === "train";
        demo.classList.toggle("is-inference", !isTraining);
        modeButtons.forEach((button, id) => button.setAttribute("aria-pressed", String(id === modeId)));
        inputValue.textContent = mode.input;
        outputValue.textContent = mode.output;
        parameterStatus.textContent = mode.parameterStatus;
        explanation.textContent = mode.explanation;
        parameterValues.forEach(({ before, arrow }) => {
          before.hidden = !isTraining;
          arrow.hidden = !isTraining;
        });
      };
      modeButtons.forEach((button, modeId) => button.addEventListener("click", () => setMode(modeId)));

      demo.append(heading, controls, diagram, explanation);
      elements.questionInteraction.append(demo);
      elements.questionInteraction.hidden = false;
      setMode("train");
      return;
    }

    if (interaction.type === "parameter-scale") {
      const demo = document.createElement("div");
      demo.className = "parameter-scale-demo";
      const heading = document.createElement("p");
      heading.className = "parameter-scale-heading";
      heading.textContent = interaction.title;
      const scale = document.createElement("ol");
      scale.className = "parameter-scale";
      scale.setAttribute("aria-label", "Increasing parameter-count examples");
      const maxLog = Math.log10(Math.max(...interaction.values.map((entry) => entry.parameters)));

      interaction.values.forEach((entry, index) => {
        const step = document.createElement("li");
        step.className = "parameter-scale-step";
        step.style.setProperty("--step-delay", `${index * 150}ms`);
        const value = document.createElement("span");
        value.className = "parameter-scale-value";
        value.setAttribute("aria-label", `${entry.label} parameters`);
        value.textContent = entry.label;
        const track = document.createElement("span");
        track.className = "parameter-scale-track";
        track.setAttribute("aria-hidden", "true");
        const fill = document.createElement("span");
        fill.className = "parameter-scale-fill";
        fill.style.setProperty("--bar-width", `${Math.max(2, Math.log10(entry.parameters) / maxLog * 100)}%`);
        track.append(fill);
        step.append(value, track);
        scale.append(step);
      });

      demo.append(heading, scale);
      elements.questionInteraction.append(demo);
      elements.questionInteraction.hidden = false;
      return;
    }

    if (interaction.type === "agent-loop") {
      const demo = document.createElement("div");
      demo.className = "agent-loop-demo";
      const stages = document.createElement("ol");
      stages.className = "agent-loop-cycle";
      stages.setAttribute("aria-label", "Agent loop: Think, Tool, Observe, Act");

      interaction.stages.forEach((stage, index) => {
        const item = document.createElement("li");
        item.className = "agent-loop-stage";
        item.style.setProperty("--stage-delay", `${index * 1200}ms`);
        const number = document.createElement("span");
        number.className = "agent-loop-number";
        number.textContent = String(index + 1).padStart(2, "0");
        const label = document.createElement("h3");
        label.className = "agent-loop-label";
        label.textContent = stage.label;
        const phase = document.createElement("span");
        phase.className = "agent-loop-phase";
        phase.textContent = stage.phase;
        const description = document.createElement("p");
        description.className = "agent-loop-description";
        description.textContent = stage.description;
        item.append(number, label, phase, description);
        stages.append(item);
      });

      demo.append(stages);
      elements.questionInteraction.append(demo);
      elements.questionInteraction.hidden = false;
      return;
    }

    if (interaction.type === "rag-retrieval") {
      const demo = document.createElement("div");
      demo.className = "rag-demo is-playing";
      const flow = document.createElement("div");
      flow.className = "rag-flow";
      flow.setAttribute("role", "group");
      flow.setAttribute("aria-label", "RAG retrieves relevant context between a prompt and an LLM");

      const createStage = (className, label) => {
        const stage = document.createElement("section");
        stage.className = `rag-flow-stage ${className}`;
        const heading = document.createElement("h3");
        heading.className = "rag-stage-label";
        heading.textContent = label;
        stage.append(heading);
        return stage;
      };

      const prompt = createStage("rag-prompt-stage", "PROMPT");
      const promptText = document.createElement("p");
      promptText.className = "rag-prompt-text";
      promptText.textContent = interaction.prompt;
      prompt.append(promptText);

      const firstArrow = document.createElement("span");
      firstArrow.className = "rag-flow-arrow";
      firstArrow.setAttribute("aria-hidden", "true");
      firstArrow.textContent = "→";

      const retrieval = createStage("rag-retrieval-stage", "RAG");
      const retrievalLabel = document.createElement("p");
      retrievalLabel.className = "rag-retrieval-label";
      retrievalLabel.textContent = "RETRIEVE RELEVANT SOURCE";
      const sources = document.createElement("ul");
      sources.className = "rag-source-list";
      sources.setAttribute("aria-label", "Example company documents");
      interaction.sources.forEach((source) => {
        const item = document.createElement("li");
        item.className = `rag-source${source.relevant ? " is-relevant" : ""}`;
        const title = document.createElement("strong");
        title.textContent = source.title;
        const excerpt = document.createElement("span");
        excerpt.textContent = source.excerpt;
        item.append(title, excerpt);
        if (source.relevant) {
          const match = document.createElement("span");
          match.className = "rag-source-match";
          match.textContent = "MATCH";
          item.append(match);
        }
        sources.append(item);
      });
      retrieval.append(retrievalLabel, sources);

      const secondArrow = document.createElement("span");
      secondArrow.className = "rag-flow-arrow";
      secondArrow.setAttribute("aria-hidden", "true");
      secondArrow.textContent = "→";

      const llm = createStage("rag-llm-stage", "LLM");
      const contextLabel = document.createElement("p");
      contextLabel.className = "rag-context-label";
      contextLabel.textContent = interaction.contextLabel;
      const answer = document.createElement("p");
      answer.className = "rag-answer";
      answer.textContent = interaction.answer;
      llm.append(contextLabel, answer);

      const replay = document.createElement("button");
      replay.type = "button";
      replay.className = "text-button rag-replay";
      replay.textContent = interaction.replayLabel;
      replay.addEventListener("click", () => {
        demo.classList.remove("is-playing");
        void demo.offsetWidth;
        demo.classList.add("is-playing");
      });

      flow.append(prompt, firstArrow, retrieval, secondArrow, llm);
      demo.append(flow, replay);
      elements.questionInteraction.append(demo);
      elements.questionInteraction.hidden = false;
      return;
    }

    if (interaction.type === "open-weight-layers") {
      const demo = document.createElement("div");
      demo.className = "open-weight-demo";
      const layers = document.createElement("div");
      layers.className = "open-weight-layers";
      layers.setAttribute("role", "group");
      layers.setAttribute("aria-label", "What an open-weight release does and does not include");

      interaction.layers.forEach((layer) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = `open-weight-card${layer.defaultOpen ? " is-available" : ""}`;
        card.setAttribute("aria-expanded", String(Boolean(layer.defaultOpen)));
        const detailId = `open-weight-detail-${layer.id}`;
        card.setAttribute("aria-controls", detailId);
        const header = document.createElement("span");
        header.className = "open-weight-header";
        const label = document.createElement("span");
        label.className = "open-weight-label";
        label.textContent = layer.label;
        const status = document.createElement("span");
        status.className = "open-weight-status";
        status.textContent = layer.status;
        header.append(label, status);
        const detail = document.createElement("span");
        detail.className = "open-weight-detail";
        detail.id = detailId;
        detail.hidden = !layer.defaultOpen;
        if (layer.tensor) {
          detail.classList.add("open-weight-tensor");
          detail.setAttribute("role", "img");
          detail.setAttribute("aria-label", `Example tensor values: ${layer.tensor.map((row) => row.join(", ")).join("; ")}`);
          layer.tensor.forEach((row) => {
            const tensorRow = document.createElement("span");
            tensorRow.className = "open-weight-tensor-row";
            tensorRow.setAttribute("aria-hidden", "true");
            row.forEach((value) => {
              const cell = document.createElement("span");
              cell.className = "open-weight-tensor-cell";
              cell.textContent = value;
              tensorRow.append(cell);
            });
            detail.append(tensorRow);
          });
        } else {
          detail.textContent = layer.detail;
        }
        card.append(header, detail);
        card.addEventListener("click", () => {
          const expanded = card.getAttribute("aria-expanded") !== "true";
          card.setAttribute("aria-expanded", String(expanded));
          detail.hidden = !expanded;
        });
        layers.append(card);
      });

      demo.append(layers);
      elements.questionInteraction.append(demo);
      elements.questionInteraction.hidden = false;
      return;
    }

    if (interaction.type !== "timeline") return;

    const heading = document.createElement("p");
    heading.className = "timeline-heading";
    heading.textContent = interaction.title;
    const timeline = document.createElement("ol");
    timeline.className = "history-timeline";
    timeline.setAttribute("aria-label", interaction.title);

    interaction.steps.forEach((step, index) => {
      const item = document.createElement("li");
      item.className = `history-timeline-step${step.prompt ? " is-prompt" : ""}`;
      item.style.setProperty("--step-delay", `${index * 240}ms`);

      const label = document.createElement(step.url ? "a" : "span");
      label.className = step.url ? "history-timeline-label history-timeline-link" : "history-timeline-label";
      label.textContent = step.label;
      if (step.url) {
        label.href = step.url;
        label.target = "_blank";
        label.rel = "noopener noreferrer";
      }
      item.append(label);
      if (step.date) {
        const date = document.createElement("span");
        date.className = "history-timeline-date";
        date.textContent = step.date;
        item.append(date);
      }
      timeline.append(item);
    });

    elements.questionInteraction.append(heading, timeline);
    elements.questionInteraction.hidden = false;
  }

  function renderQuestion() {
    const question = data.questions[questionIndex];
    const dimension = data.dimensions[question.dimension];
    const total = data.questions.length;
    const completed = questionIndex;
    const percent = Math.round((completed / total) * 100);

    elements.progressLabel.innerHTML = `QUESTION ${pad(questionIndex + 1)} <span>/ ${total}</span>`;
    elements.progressPercent.textContent = `${pad(percent)}% COMPLETE`;
    elements.progressFill.style.width = `${percent}%`;
    elements.progressTrack.setAttribute("aria-valuenow", String(completed));
    elements.progressTrack.setAttribute("aria-valuemax", String(total));
    elements.dimension.textContent = dimension.label.toUpperCase();
    document.querySelector(".dimension-dot").style.background = dimension.color;
    elements.counter.innerHTML = `${pad(questionIndex + 1)}<span> / ${total}</span>`;
    elements.questionKicker.textContent = question.kicker;
    renderQuestionInteraction(question.interaction, question);
    renderQuestionTitle(question);
    elements.feedback.hidden = true;
    elements.feedbackAside.hidden = true;
    elements.feedbackResource.hidden = true;
    elements.feedbackProof.hidden = true;
    elements.answerList.replaceChildren();

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span class="answer-text"></span><span class="answer-mark" aria-hidden="true"></span>`;
      button.querySelector(".answer-text").textContent = answer;
      button.addEventListener("click", () => chooseAnswer(index));
      elements.answerList.append(button);
    });
    elements.answerList.setAttribute("aria-label", `${dimension.label}: ${question.answers.length} answer choices`);
  }

  function chooseAnswer(selectedIndex) {
    if (answers[questionIndex] !== undefined) return;
    const question = data.questions[questionIndex];
    const correct = selectedIndex === question.correct;
    answers[questionIndex] = selectedIndex;

    [...elements.answerList.children].forEach((button, index) => {
      button.disabled = true;
      if (index === question.correct) button.classList.add("is-correct");
      if (index === selectedIndex && !correct) button.classList.add("is-wrong");
      button.setAttribute("aria-pressed", String(index === selectedIndex));
    });

    elements.feedback.hidden = false;
    elements.feedback.classList.toggle("feedback-correct", correct);
    elements.feedbackIcon.textContent = correct ? "✓" : "×";
    elements.feedbackVerdict.textContent = correct ? "CORRECT. LOOK AT YOU." : "NOT QUITE. THE MACHINE REMAINS UNIMPRESSED.";
    elements.feedbackReaction.textContent = correct ? "NICE." : question.wrong[selectedIndex];
    elements.feedbackCopy.textContent = question.explanation;
    elements.feedbackAside.textContent = question.feedbackAside || "";
    elements.feedbackAside.hidden = !question.feedbackAside;
    if (question.resource) {
      elements.feedbackResource.href = question.resource.url;
      elements.feedbackResource.textContent = question.resource.label;
      elements.feedbackResource.hidden = false;
    }
    if (question.proofImage) {
      elements.feedbackProofImage.src = question.proofImage.src;
      elements.feedbackProofImage.alt = question.proofImage.alt;
      elements.feedbackProofCaption.textContent = question.proofImage.caption;
      elements.feedbackProof.hidden = false;
    }
    elements.next.querySelector("span").textContent = questionIndex === data.questions.length - 1 ? "SEE MY RESULTS" : "NEXT QUESTION";
    elements.feedback.scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
    elements.next.focus({ preventScroll: true });
  }

  function calculateScores() {
    const dimensions = {};
    Object.keys(data.dimensions).forEach((key) => {
      const questions = data.questions.filter((question) => question.dimension === key);
      const correct = questions.reduce((count, question, index) => {
        const originalIndex = data.questions.indexOf(question);
        return count + (answers[originalIndex] === question.correct ? 1 : 0);
      }, 0);
      dimensions[key] = Math.round((correct / questions.length) * 100);
    });

    const overall = Math.round(Object.entries(dimensions).reduce((score, [key, value]) => score + value * data.dimensions[key].weight, 0));
    return { dimensions, overall };
  }

  function getGrade(overall, dimensions) {
    return data.gradeThresholds.find((threshold) =>
      overall >= threshold.overall &&
      Object.values(dimensions).every((score) => score >= threshold.minimumDimension)
    ).grade;
  }

  function showResults(sharedScores = null) {
    const scores = sharedScores || calculateScores();
    const grade = getGrade(scores.overall, scores.dimensions);
    const gradeInfo = data.grades[grade];
    const labels = Object.keys(data.dimensions);
    const sorted = [...labels].sort((a, b) => scores.dimensions[b] - scores.dimensions[a]);
    const strongest = sorted[0];
    const weakest = sorted[sorted.length - 1];
    const lowestScore = scores.dimensions[weakest];
    const missedTopics = new Map();

    if (!sharedScores) {
      data.questions.forEach((question, index) => {
        if (answers[index] !== question.correct) {
          missedTopics.set(question.topic, (missedTopics.get(question.topic) || 0) + 1);
        }
      });
    }

    elements.grade.textContent = String(grade);
    elements.title.textContent = gradeInfo.title;
    elements.description.textContent = gradeInfo.description;
    elements.score.textContent = `${scores.overall}%`;
    elements.scoreBar.style.width = `${scores.overall}%`;
    elements.resultId.textContent = sharedScores ? "LLM/BS — SHARED FIELD REPORT" : `LLM/BS — FIELD REPORT ${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
    elements.gateNote.textContent = grade < 5 && scores.overall >= 90
      ? `Your overall score qualifies for ${grade < 4 ? "a high grade" : "grade 5"}, but at least one dimension is below the minimum competency threshold for the next level.`
      : `Your grade reflects your weighted score and minimum competency across both dimensions.`;
    elements.personalized.textContent = lowestScore === scores.dimensions[strongest]
      ? lowestScore === 100
        ? "A clean sweep: 100% across both dimensions. You’ve earned the bragging rights—now try designing an evaluation that can catch a model bluffing."
        : `Your results are evenly balanced at ${lowestScore}% across both dimensions. Keep building depth across the board with real examples and verified sources.`
      : `${data.dimensions[strongest].label} is your strongest dimension at ${scores.dimensions[strongest]}%. ${data.dimensions[weakest].label} is your best opportunity to level up at ${lowestScore}%.`;
    elements.dimensionScores.replaceChildren();
    labels.forEach((key) => {
      const dimension = data.dimensions[key];
      const row = document.createElement("div");
      row.className = "dimension-score-row";
      row.innerHTML = `<div class="dimension-score-heading"><span></span><b></b><strong></strong></div><div class="dimension-score-track"><span></span></div>`;
      row.querySelector(".dimension-score-heading > span").textContent = dimension.shortLabel;
      row.querySelector(".dimension-score-heading > b").textContent = `${Math.round(dimension.weight * 100)}% WEIGHT`;
      row.querySelector(".dimension-score-heading > strong").textContent = `${scores.dimensions[key]}%`;
      row.querySelector(".dimension-score-heading > span").style.setProperty("--dimension-color", dimension.color);
      row.querySelector(".dimension-score-track > span").style.width = `${scores.dimensions[key]}%`;
      row.querySelector(".dimension-score-track > span").style.background = dimension.color;
      elements.dimensionScores.append(row);
    });
    elements.recommendations.replaceChildren();
    const recommendations = [...missedTopics.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([topic]) => data.recommendations[topic]);
    if (recommendations.length === 0) {
      recommendations.push(data.recommendations.advanced);
    }
    recommendations.forEach((recommendation) => {
      const item = document.createElement("li");
      item.textContent = recommendation;
      elements.recommendations.append(item);
    });

    elements.disclaimer.textContent = sharedScores
      ? "This shared snapshot scores conceptual and practical knowledge; critical thinking isn't scored separately. It is not a verified credential. Take the quiz yourself to get your own report."
      : "This 12-question cut scores conceptual and practical knowledge; critical thinking isn't scored separately. A tiny internet quiz, not a professional qualification. Your score is saved nowhere unless you choose to share it.";
    elements.retake.textContent = sharedScores ? "↻ TAKE THE QUIZ YOURSELF" : "↻ TAKE IT AGAIN";
    updateShareLink(grade, scores);
    setView("results");
  }

  function updateShareLink(grade, scores) {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("report", "1");
    url.searchParams.set("score", String(scores.overall));
    Object.entries(scores.dimensions).forEach(([key, value]) => url.searchParams.set(key, String(value)));
    const shareUrl = url.toString();
    const gradeTitle = data.grades[grade].title;
    const summary = `I got ${grade}/5 — ${gradeTitle} — on LLM or BS?, the AI literacy challenge. How AI literate are you, really?`;
    elements.linkedin.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(summary)}`;
    elements.copy.dataset.resultUrl = shareUrl;
  }

  function showSharedReport() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("report") !== "1") return false;
    const parseScore = (key) => {
      const value = Number(params.get(key));
      return Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : 0;
    };
    const dimensions = Object.fromEntries(Object.keys(data.dimensions).map((key) => [key, parseScore(key)]));
    const overall = Math.round(Object.entries(dimensions).reduce((score, [key, value]) => score + value * data.dimensions[key].weight, 0));
    showResults({ dimensions, overall });
    return true;
  }

  function downloadScorecard() {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const context = canvas.getContext("2d");
    if (!context) {
      showToast("Your browser couldn't create the scorecard. Try taking a screenshot instead.");
      return;
    }

    const grade = elements.grade.textContent;
    const background = context.createLinearGradient(0, 0, 1200, 630);
    background.addColorStop(0, "#11120f");
    background.addColorStop(1, "#1d1b17");
    context.fillStyle = background;
    context.fillRect(0, 0, 1200, 630);
    context.fillStyle = "#caff38";
    context.fillRect(0, 0, 1200, 9);
    context.strokeStyle = "rgba(202,255,56,.11)";
    context.lineWidth = 1;
    for (let x = 40; x < 1200; x += 40) {
      context.beginPath(); context.moveTo(x, 0); context.lineTo(x, 630); context.stroke();
    }
    for (let y = 40; y < 630; y += 40) {
      context.beginPath(); context.moveTo(0, y); context.lineTo(1200, y); context.stroke();
    }
    context.fillStyle = "#f0efe8";
    context.font = "700 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    context.fillText("LLM", 58, 73);
    context.fillStyle = "#85857c";
    context.font = "500 13px 'SFMono-Regular', Consolas, monospace";
    context.fillText("OR", 114, 72);
    context.fillStyle = "#f0efe8";
    context.font = "700 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    context.fillText("BS.", 144, 73);
    context.fillStyle = "#85857c";
    context.font = "500 13px 'SFMono-Regular', Consolas, monospace";
    context.fillText("THE AI LITERACY TEST", 58, 111);
    context.fillStyle = "#caff38";
    context.font = "700 236px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    context.fillText(grade, 48, 373);
    context.fillStyle = "#85857c";
    context.font = "500 14px 'SFMono-Regular', Consolas, monospace";
    context.fillText("OUT OF 5", 70, 414);
    context.fillStyle = "#f0efe8";
    context.font = "700 53px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    context.fillText(elements.title.textContent, 388, 237);
    context.fillStyle = "#caff38";
    context.font = "500 17px 'SFMono-Regular', Consolas, monospace";
    context.fillText(`${elements.score.textContent} OVERALL ACCURACY`, 392, 280);
    context.fillStyle = "#b7b5aa";
    context.font = "500 18px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    wrapCanvasText(context, elements.description.textContent, 392, 329, 700, 29, 3);
    context.fillStyle = "#85857c";
    context.font = "500 12px 'SFMono-Regular', Consolas, monospace";
    const dimensionKeys = Object.keys(data.dimensions);
    const barX = [395, 720];
    dimensionKeys.forEach((key, index) => {
      const dimension = data.dimensions[key];
      const score = Number.parseInt(document.querySelectorAll(".dimension-score-heading strong")[index].textContent, 10);
      context.fillStyle = "#302f29";
      context.fillText(dimension.shortLabel, barX[index], 468);
      context.fillRect(barX[index], 485, 260, 9);
      context.fillStyle = key === "conceptual" ? "#caff38" : "#b59bff";
      context.fillRect(barX[index], 485, 260 * score / 100, 9);
      context.fillStyle = "#f0efe8";
      context.font = "700 16px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      context.fillText(`${score}%`, barX[index], 524);
    });
    context.fillStyle = "#85857c";
    context.font = "500 12px 'SFMono-Regular', Consolas, monospace";
    context.fillText("HOW AI LITERATE ARE YOU, REALLY?  •  TAKE THE TEST", 58, 584);
    context.fillStyle = "#caff38";
    context.fillText("TAKE THE TEST ↗", 1010, 584);

    canvas.toBlob((blob) => {
      if (!blob) {
        showToast("Your browser couldn't export the scorecard. Try taking a screenshot instead.");
        return;
      }
      const link = document.createElement("a");
      link.download = "llm-or-bs-scorecard.png";
      link.href = URL.createObjectURL(blob);
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }, "image/png");
  }

  function wrapCanvasText(context, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = text.split(/\s+/);
    let line = "";
    let lines = 0;
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (context.measureText(next).width > maxWidth && line) {
        context.fillText(line, x, y + lines * lineHeight);
        line = word;
        lines += 1;
        if (lines === maxLines - 1) break;
      } else {
        line = next;
      }
    }
    if (line && lines < maxLines) context.fillText(line, x, y + lines * lineHeight);
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("toast-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => elements.toast.classList.remove("toast-visible"), 3200);
  }

  elements.start.addEventListener("click", startQuiz);
  elements.quit.addEventListener("click", () => {
    if (window.confirm("Leave the quiz? Your progress will be lost.")) setView("intro");
  });
  elements.next.addEventListener("click", () => {
    if (questionIndex < data.questions.length - 1) {
      questionIndex += 1;
      renderQuestion();
      elements.questionTitle.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    } else {
      showResults();
    }
  });
  elements.retake.addEventListener("click", () => {
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState({}, "", url);
    startQuiz();
  });
  elements.download.addEventListener("click", downloadScorecard);
  elements.copy.addEventListener("click", async () => {
    const url = elements.copy.dataset.resultUrl;
    if (!url) {
      showToast("Couldn't create a result link. Please try taking the quiz again.");
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Your score link is copied. Go make it everyone’s problem.");
    } catch (error) {
      showToast("Couldn't copy automatically. Download your scorecard or share it on LinkedIn.");
    }
  });

  if (!showSharedReport()) setView("intro");
})();
