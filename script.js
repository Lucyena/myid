(function () {
    function initializeMyID() {

        // =====================================
        // SLIDE 4 — IMPLEMENTATION CARDS
        // =====================================

        const implementationCards = document.querySelectorAll(
            ".slide-four .implementation-card"
        );

        implementationCards.forEach(card => {
            card.addEventListener("click", () => {
                const isActive = card.classList.contains("active");

                implementationCards.forEach(item => {
                    item.classList.remove("active");
                });

                if (!isActive) {
                    card.classList.add("active");
                }
            });
        });


        // =====================================
        // SLIDE 5 — USED FOR INTERACTION
        // =====================================

        const usageButtons = document.querySelectorAll(".usage-button");
        const usageDescription = document.getElementById("usageDescription");

        const usageInfo = {
            "Loans": "MyID helps verify a customer's identity when applying for loans.",
            "Cards": "Identity verification helps banks securely issue payment cards.",
            "SIM registration": "Users can verify their identity when registering a SIM card.",
            "Insurance": "MyID helps confirm customer identities for insurance services.",
            "Installments": "Identity checks support secure installment purchases.",
            "KYC": "MyID supports Know Your Customer identity verification."
        };

        usageButtons.forEach(button => {
            button.addEventListener("click", () => {

                usageButtons.forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                if (!usageDescription) return;

                usageDescription.classList.add("changing");

                setTimeout(() => {
                    usageDescription.textContent =
                        usageInfo[button.dataset.info] || "";

                    usageDescription.classList.remove("changing");
                }, 150);
            });
        });


        // =====================================
        // SLIDE 5 — ANIMATED STATISTICS
        // =====================================

        const impactNumbers = document.querySelectorAll(".impact-number");

        function animateImpactNumbers() {
            impactNumbers.forEach(number => {

                const target = Number(number.dataset.target);
                const suffix = number.dataset.suffix || "";

                if (!Number.isFinite(target)) return;

                const duration = 1600;
                const startTime = performance.now();

                function updateNumber(currentTime) {
                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const value = Math.floor(target * progress);

                    number.textContent = value + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateNumber);
                    }
                }

                requestAnimationFrame(updateNumber);
            });
        }

        animateImpactNumbers();


        // =====================================
        // SLIDE 6 — PUBLIC OPINION / FEEDBACK
        // =====================================

        const feedbackButtons = document.querySelectorAll(".feedback-trigger");
        const feedbackDetail = document.getElementById("feedbackDetail");
        const feedbackDetailTitle = document.getElementById("feedbackDetailTitle");
        const feedbackDetailText = document.getElementById("feedbackDetailText");
        const closeFeedback = document.getElementById("closeFeedback");

        const feedbackInfo = {
            camera: {
                title: "Camera Issues",
                text: "Some users report that the iPhone camera fails during the identity verification process."
            },

            performance: {
                title: "App Performance",
                text: "Recurring complaints include application lagging and unexpected logouts."
            },

            age: {
                title: "Age Verification",
                text: "In December 2025, users aged 14–18 reported failed card verification checks. Central Bank guidance was also mentioned."
            }
        };

        function closeFeedbackWindow() {
            if (!feedbackDetail) return;

            feedbackDetail.classList.remove("show");

            feedbackButtons.forEach(button => {
                button.classList.remove("selected");
            });
        }

        feedbackButtons.forEach(button => {
            button.addEventListener("click", () => {

                const selectedPanel = button.dataset.panel;
                const info = feedbackInfo[selectedPanel];

                if (!info || !feedbackDetail) return;

                if (feedbackDetailTitle) {
                    feedbackDetailTitle.textContent = info.title;
                }

                if (feedbackDetailText) {
                    feedbackDetailText.textContent = info.text;
                }

                feedbackButtons.forEach(item => {
                    item.classList.remove("selected");
                });

                button.classList.add("selected");
                feedbackDetail.classList.add("show");
            });
        });

        if (closeFeedback) {
            closeFeedback.addEventListener("click", closeFeedbackWindow);
        }

        if (feedbackDetail) {
            feedbackDetail.addEventListener("click", event => {
                if (event.target === feedbackDetail) {
                    closeFeedbackWindow();
                }
            });
        }

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && feedbackDetail) {
                closeFeedbackWindow();
            }
        });