const siteMenu = document.querySelector(".site-menu");
const wideLayout = window.matchMedia("(min-width: 48rem)");

if (siteMenu) {
  let isWideLayout = wideLayout.matches;
  siteMenu.open = isWideLayout;

  const syncMenuWithViewport = () => {
    const isWide = wideLayout.matches;
    if (isWide === isWideLayout) {
      return;
    }

    isWideLayout = isWide;
    siteMenu.open = isWide;
  };

  wideLayout.addEventListener("change", syncMenuWithViewport);
  window.addEventListener("resize", syncMenuWithViewport);
  document.documentElement.classList.add("navigation-js-ready");
}

const homePage = document.querySelector(".home-page");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (homePage) {
  const pointerMotion = window.matchMedia("(hover: hover) and (pointer: fine)");

  const quizForm = document.querySelector(".home-quiz__form");
  if (quizForm) {
    const destinations = [
      {
        id: "punta-cana",
        name: "Punta Cana",
        image: "images/punta-cana.jpg",
        imageAlt: "Turquoise water and small sailboats off the coast of Punta Cana beneath a bright blue sky.",
        description: "A sun-and-sea base with easy access to beaches, watersports, and island excursions.",
        itineraries: {
          weekend: [
            "Day 1: Arrive, settle near the coast, and keep the evening open.",
            "Day 2: Choose a beach morning and one sea outing, then leave time for a relaxed meal.",
            "Departure: Leave a comfortable buffer for your transfer."
          ],
          week: [
            "Days 1–2: Settle in and enjoy the coastline at an unhurried pace.",
            "Days 3–5: Mix beach time with a boat or nature outing.",
            "Days 6–7: Choose a favorite area to revisit and keep your final day flexible."
          ],
          extended: [
            "Days 1–3: Settle in and explore the nearby coast.",
            "Days 4–7: Mix beach days with one or two water-based excursions.",
            "Days 8–11: Explore another stretch of coast or take a day trip.",
            "Days 12+: Keep time open for slower days and a flexible departure."
          ]
        },
        activities: [
          { text: "Spend a relaxed day on Bávaro Beach", tags: ["beaches", "restful", "family", "partner", "weekend", "week", "beach-day", "flexible"] },
          { text: "Snorkel in the Caribbean with a reputable local operator", tags: ["beaches", "adventure", "social", "friends", "week", "extended", "beach-day", "balanced"], familySafe: true },
          { text: "Plan a boat excursion to Saona Island", tags: ["beaches", "scenic", "partner", "friends", "week", "extended", "multiple-places", "comfort"], familySafe: true },
          { text: "Explore the trails and freshwater lagoons at Indigenous Eyes Ecological Park", tags: ["nature", "scenic", "family", "solo", "balanced", "week", "slow-discovery"] },
          { text: "Sample local seafood and Dominican specialties", tags: ["variety", "authentic", "culture", "solo", "value", "flexible", "culture-day"] },
          { text: "Take a quiet sunset walk along the coast", tags: ["beaches", "restful", "partner", "family", "weekend", "slow-discovery"] }
        ]
      },
      {
        id: "samana",
        name: "Samaná",
        image: "images/samana.jpg",
        imageAlt: "Salto El Limón waterfall descending into a pool surrounded by tropical greenery.",
        description: "A greener peninsula pairing waterfalls, beaches, and nature-led outings.",
        itineraries: {
          weekend: [
            "Day 1: Arrive on the peninsula and settle into a coastal base.",
            "Day 2: Choose a beach or a guided nature outing, allowing time for the return journey.",
            "Departure: Keep transport connections in mind when planning your final morning."
          ],
          week: [
            "Days 1–2: Settle in and explore your nearby coast.",
            "Days 3–5: Choose a guided waterfall or boat outing, with a slower day between excursions.",
            "Days 6–7: Explore a different peninsula town and leave time for the return trip."
          ],
          extended: [
            "Days 1–3: Settle into one coastal area and get oriented.",
            "Days 4–7: Explore beaches and plan a guided nature outing.",
            "Days 8–11: Visit another part of the peninsula at a relaxed pace.",
            "Days 12+: Keep extra time for weather, transport, and an unhurried finish."
          ]
        },
        activities: [
          { text: "Visit Salto El Limón with a locally guided, suitable route", tags: ["nature", "adventure", "scenic", "friends", "week", "extended", "outdoor-challenge"], familySafe: false },
          { text: "Explore Las Terrenas and its waterfront", tags: ["variety", "authentic", "social", "family", "partner", "weekend", "week", "multiple-places"] },
          { text: "Take a boat trip through Los Haitises National Park", tags: ["nature", "scenic", "family", "friends", "week", "extended", "multiple-places", "comfort"], familySafe: true },
          { text: "Spend a beach day on Cayo Levantado", tags: ["beaches", "restful", "family", "partner", "week", "beach-day", "balanced"] },
          { text: "Try fresh fish and local dishes in a peninsula town", tags: ["variety", "authentic", "culture", "solo", "value", "flexible", "culture-day"] },
          { text: "Plan a relaxed coastal drive with stops along the way", tags: ["variety", "scenic", "friends", "extended", "multiple-places", "flexible"] }
        ]
      },
      {
        id: "puerto-plata",
        name: "Puerto Plata",
        image: "images/puerto-plata.jpg",
        imageAlt: "Stone walls and rounded towers of Fortaleza San Felipe beneath a blue sky.",
        description: "A north-coast mix of mountain views, historic streets, and outdoor adventures.",
        itineraries: {
          weekend: [
            "Day 1: Arrive and explore the historic center at an easy pace.",
            "Day 2: Choose a cable-car visit or a guided outdoor outing, then enjoy the waterfront.",
            "Departure: Allow time for your transfer and check local schedules."
          ],
          week: [
            "Days 1–2: Get to know the historic center and coast.",
            "Days 3–5: Add a mountain or guided waterfall outing, with a rest day between active plans.",
            "Days 6–7: Choose a beach or cultural stop and keep your departure day simple."
          ],
          extended: [
            "Days 1–3: Explore the city, waterfront, and nearby history.",
            "Days 4–7: Plan one guided outdoor outing and balance it with rest.",
            "Days 8–11: Explore another north-coast area or take a scenic day trip.",
            "Days 12+: Keep plans flexible for weather, transport, and preferred pace."
          ]
        },
        activities: [
          { text: "Ride the cable car and explore Isabel de Torres", tags: ["nature", "adventure", "scenic", "family", "partner", "weekend", "week", "multiple-places"] },
          { text: "Visit Fortaleza San Felipe and the historic waterfront", tags: ["history", "authentic", "culture", "solo", "family", "value", "weekend", "culture-day"] },
          { text: "Explore the 27 Charcos with a qualified local guide", tags: ["adventure", "nature", "friends", "splurge", "week", "extended", "outdoor-challenge"], familySafe: false },
          { text: "Walk the historic center and Malecón", tags: ["variety", "authentic", "social", "family", "partner", "weekend", "multiple-places"] },
          { text: "Choose a north-coast beach for a slower afternoon", tags: ["beaches", "restful", "family", "partner", "value", "week", "beach-day"] },
          { text: "Try local dishes and music in town", tags: ["variety", "culture", "authentic", "friends", "flexible", "culture-day"] }
        ]
      },
      {
        id: "santo-domingo",
        name: "Santo Domingo",
        image: "images/santo-domingo.jpg",
        imageAlt: "Visitors beside turquoise water inside the limestone caverns of Los Tres Ojos.",
        description: "A history-rich capital with colonial architecture, museums, and lively food scenes.",
        itineraries: {
          weekend: [
            "Day 1: Settle in and take an easy orientation walk through the Colonial Zone.",
            "Day 2: Choose a museum, historic landmark, or local food stop and leave time between visits.",
            "Departure: Plan your city transfer ahead and keep the last morning flexible."
          ],
          week: [
            "Days 1–2: Explore the Colonial Zone and its historic streets.",
            "Days 3–5: Mix museums, architecture, local food, and a nearby nature visit.",
            "Days 6–7: Revisit a favorite area and leave space for a slower day."
          ],
          extended: [
            "Days 1–3: Get oriented in the Colonial Zone and central neighborhoods.",
            "Days 4–7: Explore museums, landmarks, and local food at a comfortable pace.",
            "Days 8–11: Add a nearby nature visit or day trip after checking transport.",
            "Days 12+: Keep extra days flexible for events, rest, and changing plans."
          ]
        },
        activities: [
          { text: "Walk the Colonial Zone and its historic streets", tags: ["history", "authentic", "culture", "solo", "family", "value", "weekend", "culture-day"] },
          { text: "Visit Alcázar de Colón and the nearby plazas", tags: ["history", "culture", "authentic", "partner", "family", "week", "culture-day"] },
          { text: "Explore the limestone caverns and lakes at Los Tres Ojos", tags: ["nature", "adventure", "scenic", "family", "friends", "week", "multiple-places"] },
          { text: "Sample Dominican dishes at a local restaurant or market", tags: ["variety", "authentic", "culture", "solo", "value", "flexible", "culture-day"] },
          { text: "Browse a museum or cultural space that matches your interests", tags: ["history", "culture", "restful", "partner", "week", "slow-discovery"] },
          { text: "Enjoy an evening of local music in the city", tags: ["variety", "social", "friends", "flexible", "weekend", "culture-day"] }
        ]
      }
    ];
    // Each score vector follows the destination order defined above.
    const questions = [
      {
        id: "q1",
        title: "What do you want to experience most?",
        help: "Choose the experiences you most want this trip to include.",
        options: [
          { id: "beaches", label: "Beaches & blue water", summary: "beach time", icon: "sun", weights: [4, 2, 1, 0] },
          { id: "nature", label: "Nature & wild landscapes", summary: "nature and scenery", icon: "leaf", weights: [1, 4, 2, 0] },
          { id: "history", label: "History & culture", summary: "history and culture", icon: "landmark", weights: [0, 2, 1, 4] },
          { id: "adventure", label: "Outdoor adventure", summary: "outdoor adventure", icon: "mountain", weights: [1, 3, 4, 1] },
          { id: "variety", label: "A little bit of everything", summary: "a mix of experiences", icon: "compass", weights: [2, 2, 2, 2] }
        ]
      },
      {
        id: "q2",
        title: "What kind of atmosphere feels right?",
        help: "Think about the overall pace and mood you want.",
        options: [
          { id: "restful", label: "Restful & refined", summary: "restful, refined days", icon: "sun", weights: [4, 2, 1, 1] },
          { id: "authentic", label: "Authentic & local", summary: "authentic local experiences", icon: "people", weights: [1, 2, 2, 3] },
          { id: "scenic", label: "Wild & scenic", summary: "scenic, outdoorsy days", icon: "leaf", weights: [1, 4, 3, 1] },
          { id: "social", label: "Lively & social", summary: "a lively social atmosphere", icon: "music", weights: [3, 1, 3, 2] },
          { id: "culture", label: "Culture-rich & historic", summary: "history-rich local culture", icon: "landmark", weights: [0, 2, 1, 4] }
        ]
      },
      {
        id: "q3",
        title: "Who are you traveling with?",
        help: "This helps keep suggested activities suitable for your group.",
        options: [
          { id: "solo", label: "Just me", summary: "solo", icon: "compass", weights: [1, 4, 2, 3] },
          { id: "partner", label: "A partner", summary: "with a partner", icon: "people", weights: [3, 3, 1, 2] },
          { id: "family", label: "Family", summary: "with family", icon: "people", weights: [3, 2, 2, 1] },
          { id: "friends", label: "Friends", summary: "with friends", icon: "people", weights: [2, 2, 3, 2] }
        ]
      },
      {
        id: "q4",
        title: "What is your budget style?",
        help: "There is no wrong answer; this only helps shape your activity mix.",
        options: [
          { id: "comfort", label: "Comfort comes first", summary: "a comfort-first approach", icon: "star", weights: [4, 3, 1, 3] },
          { id: "balanced", label: "Balanced value", summary: "a balance of comfort and value", icon: "scale", weights: [2, 3, 3, 3] },
          { id: "flexible", label: "Flexible", summary: "room to keep your budget flexible", icon: "compass", weights: [2, 2, 3, 2] },
          { id: "value", label: "Keep costs in check", summary: "good value", icon: "leaf", weights: [2, 3, 2, 2] }
        ]
      },
      {
        id: "q5",
        title: "How much time do you have?",
        help: "Your itinerary will change to fit the time you have.",
        options: [
          { id: "weekend", label: "Weekend", summary: "a weekend trip", icon: "clock", weights: [3, 1, 1, 1] },
          { id: "week", label: "4–7 days", summary: "a 4–7 day trip", icon: "calendar", weights: [2, 2, 3, 4] },
          { id: "extended", label: "Two weeks+", summary: "two weeks or more", icon: "calendar", weights: [1, 4, 3, 2] }
        ]
      },
      {
        id: "q6",
        title: "Which day sounds most like you?",
        help: "Pick the kind of day you would most look forward to.",
        options: [
          { id: "beach-day", label: "A slow day by the water", summary: "unhurried time by the water", icon: "sun", weights: [4, 2, 1, 0] },
          { id: "multiple-places", label: "Discovering multiple places", summary: "seeing more than one place", icon: "map", weights: [2, 3, 3, 3] },
          { id: "outdoor-challenge", label: "An outdoor challenge", summary: "an active day outdoors", icon: "mountain", weights: [1, 3, 4, 1] },
          { id: "culture-day", label: "History, food & local life", summary: "history, food, and local life", icon: "landmark", weights: [0, 2, 1, 3] },
          { id: "slow-discovery", label: "A relaxed day of discovery", summary: "a relaxed day of discovery", icon: "compass", weights: [2, 2, 2, 2] }
        ]
      }
    ];
    const durationPhrases = {
      weekend: "weekend",
      week: "week-long",
      extended: "longer"
    };
    const iconShapes = {
      sun: [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" }]],
      leaf: [["path", { d: "M20 4c-9 0-14 3-14 9a5 5 0 0 0 5 5c6 0 9-5 9-14Z" }], ["path", { d: "M4 21c2-5 6-9 12-13" }]],
      landmark: [["path", { d: "m3 8 9-5 9 5M4 20h16M5 9v8m4-8v8m6-8v8m4-8v8M3 17h18" }]],
      mountain: [["path", { d: "m3 20 7-13 4 7 2-3 5 9H3Z" }], ["path", { d: "m10 7 2 3 2-2" }]],
      compass: [["circle", { cx: "12", cy: "12", r: "9" }], ["path", { d: "m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" }]],
      people: [["circle", { cx: "9", cy: "8", r: "3" }], ["path", { d: "M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1" }]],
      music: [["path", { d: "M9 18V5l12-2v13" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["circle", { cx: "18", cy: "16", r: "3" }]],
      star: [["path", { d: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" }]],
      scale: [["path", { d: "M12 3v18m-7 0h14M5 7h14M7 7l-4 7h8L7 7Zm10 0-4 7h8l-4-7Z" }]],
      clock: [["circle", { cx: "12", cy: "12", r: "9" }], ["path", { d: "M12 7v5l3 2" }]],
      calendar: [["rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }], ["path", { d: "M16 3v4M8 3v4M3 10h18" }]],
      map: [["path", { d: "m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" }], ["path", { d: "M9 3v15m6-12v15" }]]
    };
    const stepsContainer = quizForm.querySelector(".home-quiz__steps");
    const quizInner = quizForm.closest(".home-quiz__inner");
    const progressWrap = quizForm.querySelector(".home-quiz__progress-wrap");
    const progress = quizForm.querySelector(".home-quiz__progress");
    const progressLabel = quizForm.querySelector("#quiz-progress-label");
    const stepLabel = quizForm.querySelector("#quiz-step-label");
    const controls = quizForm.querySelector(".home-quiz__controls");
    const backButton = quizForm.querySelector(".home-quiz__back");
    const nextButton = quizForm.querySelector(".home-quiz__next");
    const result = quizForm.querySelector(".home-quiz__result");
    const resultName = result.querySelector(".home-quiz__result-name");
    const resultImage = result.querySelector(".home-quiz__result-primary-image");
    const resultDescription = result.querySelector(".home-quiz__result-description");
    const resultBadges = result.querySelector(".home-quiz__result-badges");
    const preferenceList = result.querySelector(".home-quiz__preference-list");
    const activityList = result.querySelector(".home-quiz__activity-list");
    const itineraryList = result.querySelector(".home-quiz__itinerary-list");
    const planningNote = result.querySelector(".home-quiz__planning-note");
    const tieNote = result.querySelector(".home-quiz__tie-note");
    const secondaryImage = result.querySelector(".home-quiz__secondary-image");
    const secondaryName = result.querySelector(".home-quiz__secondary-name");
    const secondaryDescription = result.querySelector(".home-quiz__secondary-description");
    const scoreList = result.querySelector(".home-quiz__score-list");
    const resultDetails = result.querySelectorAll(".home-quiz__details-item");
    const editButton = result.querySelector(".home-quiz__edit");
    const restartButton = result.querySelector(".home-quiz__restart");
    const resultLink = result.querySelector(".home-quiz__result-link");
    const stepElements = [];
    let currentStep = 0;
    let transitionVersion = 0;
    let resultHideTimer = 0;

    const createIcon = (name, className = "home-quiz__icon") => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", className);
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.8");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");

      iconShapes[name].forEach(([tagName, attributes]) => {
        const shape = document.createElementNS("http://www.w3.org/2000/svg", tagName);
        Object.entries(attributes).forEach(([attribute, value]) => shape.setAttribute(attribute, value));
        svg.appendChild(shape);
      });
      return svg;
    };

    const createCheck = () => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "home-quiz__check");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2.5");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "m5 12 4 4L19 6");
      svg.appendChild(path);
      return svg;
    };

    const buildQuestions = () => {
      questions.forEach((question) => {
        const fieldset = document.createElement("fieldset");
        fieldset.className = "home-quiz__step";
        if (question.id === "q5") {
          fieldset.classList.add("home-quiz__step--duration");
        }
        fieldset.hidden = true;

        const legend = document.createElement("legend");
        legend.textContent = question.title;
        fieldset.appendChild(legend);

        const help = document.createElement("p");
        help.className = "home-quiz__step-help";
        help.id = `${question.id}-help`;
        help.textContent = question.help;
        fieldset.setAttribute("aria-describedby", help.id);
        fieldset.appendChild(help);

        const options = document.createElement("div");
        options.className = "home-quiz__options";

        question.options.forEach((option, index) => {
          const label = document.createElement("label");
          label.className = "home-quiz__choice";

          const input = document.createElement("input");
          input.type = "radio";
          input.name = question.id;
          input.value = option.id;
          if (index === 0) {
            input.setAttribute("aria-required", "true");
          }
          label.appendChild(input);

          const card = document.createElement("span");
          card.className = "home-quiz__choice-card";
          card.appendChild(createIcon(option.icon));

          const text = document.createElement("span");
          text.textContent = option.label;
          card.appendChild(text);
          card.appendChild(createCheck());
          label.appendChild(card);
          options.appendChild(label);
        });

        fieldset.appendChild(options);
        stepsContainer.appendChild(fieldset);
        stepElements.push(fieldset);
      });
    };

    const readAnswers = () => {
      const answers = {};
      questions.forEach((question) => {
        const selected = quizForm.querySelector(`input[name="${question.id}"]:checked`);
        if (selected) {
          answers[question.id] = question.options.find((option) => option.id === selected.value);
        }
      });
      return answers;
    };

    const updateProgress = () => {
      const answers = readAnswers();
      const answeredCount = Object.keys(answers).length;
      progress.value = answeredCount;
      progressLabel.textContent = `${answeredCount} of ${questions.length} answered`;
      stepLabel.textContent = `Question ${currentStep + 1} of ${questions.length}`;
      backButton.disabled = currentStep === 0;
      nextButton.disabled = !answers[questions[currentStep].id];
      nextButton.querySelector(".home-button__content").textContent =
        currentStep === questions.length - 1 ? "Reveal my destination" : "Continue";
    };

    const showStep = (index, shouldFocus) => {
      const previousStep = stepElements[currentStep];
      if (previousStep) {
        previousStep.classList.remove("is-active");
        previousStep.hidden = true;
      }

      currentStep = index;
      const nextStep = stepElements[currentStep];
      nextStep.hidden = false;
      quizForm.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.required = false;
      });
      nextStep.querySelector('input[type="radio"]').required = true;
      const version = ++transitionVersion;
      if (reducedMotion.matches) {
        nextStep.classList.add("is-active");
      } else {
        window.requestAnimationFrame(() => {
          if (version === transitionVersion) {
            nextStep.classList.add("is-active");
          }
        });
      }

      updateProgress();
      if (shouldFocus) {
        window.requestAnimationFrame(() => {
          const focusedInput = nextStep.querySelector("input:checked") || nextStep.querySelector("input");
          focusedInput.focus();
        });
      }
    };

    const showQuestions = (index, shouldFocus) => {
      progressWrap.hidden = false;
      stepsContainer.hidden = false;
      controls.hidden = false;
      if (resultHideTimer) {
        window.clearTimeout(resultHideTimer);
        resultHideTimer = 0;
      }
      if (!result.hidden) {
        result.classList.remove("is-visible");
        result.setAttribute("aria-hidden", "true");
        if (reducedMotion.matches) {
          result.hidden = true;
          quizInner.classList.remove("home-quiz__inner--results");
        } else {
          resultHideTimer = window.setTimeout(() => {
            result.hidden = true;
            quizInner.classList.remove("home-quiz__inner--results");
            resultHideTimer = 0;
          }, 400);
        }
      } else {
        quizInner.classList.remove("home-quiz__inner--results");
      }
      showStep(index, shouldFocus);
    };

    const rankDestinations = (answers) => destinations
      .map((destination, index) => {
        const score = questions.reduce((total, question) => total + answers[question.id].weights[index], 0);
        const preferenceTieBreak = answers.q1.weights[index] + answers.q6.weights[index];
        return { destination, index, score, preferenceTieBreak };
      })
      .sort((first, second) =>
        second.score - first.score ||
        second.preferenceTieBreak - first.preferenceTieBreak ||
        first.index - second.index
      );

    const getRecommendedActivities = (destination, answers) => {
      const selectedTags = new Set(Object.values(answers).map((answer) => answer.id));
      return destination.activities
        .map((activity, index) => ({
          activity,
          index,
          relevance: activity.tags.reduce((total, tag) => total + Number(selectedTags.has(tag)), 0)
        }))
        .filter(({ activity }) => answers.q3.id !== "family" || activity.familySafe !== false)
        .sort((first, second) => second.relevance - first.relevance || first.index - second.index)
        .slice(0, 3)
        .map(({ activity }) => {
          const icon = activity.tags.includes("multiple-places")
            ? "map"
            : activity.tags.includes("history") || activity.tags.includes("culture")
              ? "landmark"
              : activity.tags.includes("beaches") || activity.tags.includes("beach-day")
                ? "sun"
                : activity.tags.includes("adventure")
                  ? "mountain"
                  : activity.tags.includes("nature")
                    ? "leaf"
                    : "compass";
          return { text: activity.text, icon };
        });
    };

    const renderScoreComparison = (rankedDestinations) => {
      scoreList.replaceChildren();
      const bars = rankedDestinations.map(({ destination, score }) => {
        const item = document.createElement("li");
        const heading = document.createElement("div");
        heading.className = "home-quiz__score-heading";

        const name = document.createElement("span");
        name.textContent = destination.name;
        heading.appendChild(name);

        const points = document.createElement("span");
        points.textContent = `${score} / 24`;
        heading.appendChild(points);

        const bar = document.createElement("progress");
        bar.className = "home-quiz__score-bar";
        bar.max = 24;
        bar.value = 0;
        bar.setAttribute("aria-label", `${destination.name}: ${score} points out of 24`);
        item.append(heading, bar);
        scoreList.appendChild(item);
        return { bar, score };
      });
      window.requestAnimationFrame(() => {
        bars.forEach(({ bar, score }) => {
          bar.value = score;
        });
      });
    };

    const renderResult = (answers) => {
      if (resultHideTimer) {
        window.clearTimeout(resultHideTimer);
        resultHideTimer = 0;
      }

      const rankedDestinations = rankDestinations(answers);
      const winner = rankedDestinations[0];
      const runnerUp = rankedDestinations[1];
      const duration = answers.q5.id;
      const activities = getRecommendedActivities(winner.destination, answers);
      const interest = answers.q1.summary;
      const mood = answers.q2.summary;
      const idealDay = answers.q6.summary;

      resultImage.src = winner.destination.image;
      resultImage.alt = winner.destination.imageAlt;
      resultName.textContent = winner.destination.name;
      resultDescription.textContent =
        `A ${durationPhrases[duration]} escape in ${winner.destination.name} is shaped around ${interest} and ${idealDay}, with ${mood} at its heart.`;

      const badgeData = [
        { label: "Your focus", answer: answers.q1 },
        { label: "Traveling", answer: answers.q3 },
        { label: "Trip length", answer: answers.q5 }
      ];
      resultBadges.replaceChildren(...badgeData.map(({ label, answer }) => {
        const badge = document.createElement("li");
        const category = document.createElement("span");
        category.textContent = label;
        const value = document.createElement("strong");
        value.textContent = answer.label;
        badge.append(category, value);
        return badge;
      }));

      preferenceList.replaceChildren(...questions.map((question) => {
        const item = document.createElement("li");
        item.textContent = `${question.title.replace(/\?$/, "")}: ${answers[question.id].label}`;
        return item;
      }));

      activityList.replaceChildren(...activities.map((activity) => {
        const item = document.createElement("li");
        item.className = "home-quiz__activity-card";
        item.appendChild(createIcon(activity.icon, "home-quiz__activity-icon"));
        const label = document.createElement("span");
        label.textContent = activity.text;
        item.appendChild(label);
        return item;
      }));

      itineraryList.replaceChildren(...winner.destination.itineraries[duration].map((phase) => {
        const item = document.createElement("li");
        item.textContent = phase;
        return item;
      }));
      planningNote.hidden = duration !== "extended";

      const equalTopMatch =
        winner.score === runnerUp.score &&
        winner.preferenceTieBreak === runnerUp.preferenceTieBreak;
      tieNote.hidden = !equalTopMatch;
      tieNote.textContent = equalTopMatch
        ? `${winner.destination.name} and ${runnerUp.destination.name} are equally suitable: they share the top score and the same interest/ideal-day tiebreak. They are shown in the site's stable destination order.`
        : "";

      secondaryImage.src = runnerUp.destination.image;
      secondaryImage.alt = runnerUp.destination.imageAlt;
      secondaryName.textContent = runnerUp.destination.name;
      secondaryDescription.textContent = runnerUp.destination.description;
      resultLink.href = `destinations.html#${winner.destination.id}`;
      renderScoreComparison(rankedDestinations);

      progressWrap.hidden = true;
      stepsContainer.hidden = true;
      controls.hidden = true;
      resultDetails.forEach((details) => {
        details.open = false;
      });
      result.hidden = false;
      quizInner.classList.add("home-quiz__inner--results");
      result.removeAttribute("aria-hidden");
      result.classList.remove("is-visible");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          result.classList.add("is-visible");
          resultName.focus();
        });
      });
    };

    buildQuestions();
    showStep(0, false);
    quizForm.classList.add("is-enhanced");
    quizForm.addEventListener("change", updateProgress);
    quizForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const answers = readAnswers();

      if (!answers[questions[currentStep].id]) {
        updateProgress();
        return;
      }

      if (currentStep < questions.length - 1) {
        showStep(currentStep + 1, true);
        return;
      }

      if (Object.keys(answers).length !== questions.length) {
        updateProgress();
        return;
      }

      renderResult(answers);
    });

    backButton.addEventListener("click", () => {
      if (currentStep > 0) {
        showStep(currentStep - 1, true);
      }
    });

    editButton.addEventListener("click", () => showQuestions(0, true));

    restartButton.addEventListener("click", () => {
      quizForm.reset();
      tieNote.hidden = true;
      showQuestions(0, true);
      updateProgress();
    });
  }

  // Reveal sections only when the observer can run; without it, content stays visible.
  const revealTargets = document.querySelectorAll(".home-reveal");
  if (!reducedMotion.matches && "IntersectionObserver" in window && revealTargets.length) {
    document.documentElement.classList.add("home-js-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach((section) => revealObserver.observe(section));
  }

  // Update the progress indicator once per frame rather than for every scroll event.
  const scrollProgress = document.querySelector(".home-scroll-progress");
  if (scrollProgress) {
    let progressFrame = 0;
    const updateScrollProgress = () => {
      if (progressFrame) {
        return;
      }

      progressFrame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0
          ? document.documentElement.scrollTop / scrollable
          : 0;
        homePage.style.setProperty("--home-scroll-progress", String(Math.min(progress, 1)));
        progressFrame = 0;
      });
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    updateScrollProgress();
  }

  if (pointerMotion.matches && !reducedMotion.matches) {
    const resetProperties = (element, properties) => {
      properties.forEach((property) => element.style.setProperty(property, "0px"));
    };

    const getNormalizedOffset = (event, bounds) => ({
      x: (event.clientX - bounds.left) / bounds.width - 0.5,
      y: (event.clientY - bounds.top) / bounds.height - 0.5
    });

    // Keep a fixed, untransformed reference rectangle for the duration of each pointer visit.
    const bindPointerMotion = (element, onMove, onReset) => {
      let referenceBounds = null;

      const cacheBounds = () => {
        referenceBounds = element.getBoundingClientRect();
      };

      const handleMove = (event) => {
        if (!referenceBounds) {
          cacheBounds();
        }
        if (!referenceBounds.width || !referenceBounds.height) {
          return;
        }
        onMove(event, referenceBounds);
      };

      const reset = () => {
        referenceBounds = null;
        onReset();
      };

      element.addEventListener("pointerenter", cacheBounds);
      element.addEventListener("pointermove", handleMove);
      element.addEventListener("pointerleave", reset);
      element.addEventListener("pointercancel", reset);
    };

    // Apply card rotations to the inner surface so the link remains a stable pointer target.
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      const surface = card.querySelector(".destination-card__surface");
      if (!surface) {
        return;
      }

      bindPointerMotion(card, (event, bounds) => {
        const { x, y } = getNormalizedOffset(event, bounds);
        const rotateX = -y * 16;
        const rotateY = x * 16;
        surface.style.setProperty("--home-tilt-x", `${rotateX.toFixed(2)}deg`);
        surface.style.setProperty("--home-tilt-y", `${rotateY.toFixed(2)}deg`);
      }, () => {
        surface.style.setProperty("--home-tilt-x", "0deg");
        surface.style.setProperty("--home-tilt-y", "0deg");
      });
    });

    document.querySelectorAll("[data-magnetic]").forEach((button) => {
      const content = button.querySelector(".home-button__content");
      if (!content) {
        return;
      }

      bindPointerMotion(button, (event, bounds) => {
        const offsetX = event.clientX - bounds.left - bounds.width / 2;
        const offsetY = event.clientY - bounds.top - bounds.height / 2;
        content.style.setProperty("--home-magnetic-x", `${(offsetX * 0.24).toFixed(2)}px`);
        content.style.setProperty("--home-magnetic-y", `${(offsetY * 0.3).toFixed(2)}px`);
      }, () => {
        resetProperties(content, ["--home-magnetic-x", "--home-magnetic-y"]);
      });
    });

    const previewArrows = document.querySelectorAll("[data-preview-magnetic]");
    previewArrows.forEach((button) => {
      const reset = () => {
        resetProperties(button, ["--home-preview-magnetic-x", "--home-preview-magnetic-y"]);
      };

      const moveWithPointer = (event) => {
        const bounds = button.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        const distanceX = event.clientX - centerX;
        const distanceY = event.clientY - centerY;
        const distance = Math.hypot(distanceX, distanceY);
        const attractionRadius = 110;

        if (distance > attractionRadius) {
          reset();
          return;
        }

        const strength = 1 - distance / attractionRadius;
        button.style.setProperty("--home-preview-magnetic-x", `${(distanceX * 0.08 * strength).toFixed(2)}px`);
        button.style.setProperty("--home-preview-magnetic-y", `${(distanceY * 0.08 * strength).toFixed(2)}px`);
      };

      document.addEventListener("pointermove", moveWithPointer, { passive: true });
      button.addEventListener("pointerleave", reset);
      button.addEventListener("pointercancel", reset);
    });

    const heroGallery = document.querySelector(".home-hero__gallery");
    if (heroGallery) {
      bindPointerMotion(heroGallery, (event, bounds) => {
        const { x, y } = getNormalizedOffset(event, bounds);
        heroGallery.style.setProperty("--home-parallax-x", `${(x * 16).toFixed(2)}px`);
        heroGallery.style.setProperty("--home-parallax-y", `${(y * 16).toFixed(2)}px`);
      }, () => {
        resetProperties(heroGallery, ["--home-parallax-x", "--home-parallax-y"]);
      });
    }
  }
}

const aboutPage = document.querySelector(".about-page");

if (aboutPage) {
  const heroImage = aboutPage.querySelector("[data-about-parallax]");
  const revealTargets = [...aboutPage.querySelectorAll("[data-about-reveal]")];
  let revealObserver;
  let parallaxFrame = 0;

  const resetParallax = () => {
    heroImage?.style.removeProperty("--about-parallax-y");
  };

  const updateParallax = () => {
    parallaxFrame = 0;
    if (reducedMotion.matches || !heroImage) {
      resetParallax();
      return;
    }

    const bounds = heroImage.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
      resetParallax();
      return;
    }

    const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
    const offset = (progress - 0.5) * -10;
    heroImage.style.setProperty("--about-parallax-y", `${offset.toFixed(2)}px`);
  };

  const scheduleParallax = () => {
    if (!parallaxFrame && !reducedMotion.matches) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  const updateAboutMotion = () => {
    if (reducedMotion.matches) {
      aboutPage.classList.remove("about-motion-ready");
      revealObserver?.disconnect();
      resetParallax();
      if (parallaxFrame) {
        window.cancelAnimationFrame(parallaxFrame);
        parallaxFrame = 0;
      }
      return;
    }

    if ("IntersectionObserver" in window && revealTargets.length) {
      aboutPage.classList.add("about-motion-ready");
      if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !reducedMotion.matches) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
      }

      revealTargets.forEach((target) => revealObserver.observe(target));
    }
    scheduleParallax();
  };

  updateAboutMotion();
  reducedMotion.addEventListener("change", updateAboutMotion);
  window.addEventListener("scroll", scheduleParallax, { passive: true });
  window.addEventListener("resize", scheduleParallax);
}