/* =====================================
   ZARABABY'S ADVENT CALENDAR
===================================== */


/* BEALLITASOK */

// Teszteléskor true.
// Éles használatkor false.
const TEST_MODE = true;


/* SZEMELYES UZENETEK */

const messages = [
    "szia kisedes szeretnem ha minel tobb emleket szereznenk es minel tobbet legyunk egyutt majd lesz ennel erdekesebb is igerem 🙄🙄de ezt szeretnem ha tudnad💕💕szeretlek picim nagyon buszke vagyok rad es fontos vagy nekem",

    {
        type: "list",
        title: "Why are you special to me? 💗",
        items: [
            "Your smile brings me joy (🥺🥺)",
            "Your beauty is breathtaking.",
            "There is no one like you.",
            "olyan tokeletes vagy, please marry me"
        ]
    },

    "emlekszel amikor sokszor hajnalig beszelgettunk🥺🥺 szerintem ott ismertuk meg igazan egymast es nagyon orulok hogy ittvagy nekem es hogy ilyenjol kijovunk egymassal😊😊❣️ veled szeretnem leelni az egesz eletem szerelmes vagyok beled",

        {
        type: "award",
        title: "kaptal cukim valamit szerintem👀👀",
        award: "THE PRETTIEST GIRL AWARD",
        recipient: "Awarded to: Zarababy 💕",
        description: "mert effortlessly te vagy a leggyonyorubb lany az egesz vilagon picim💞",
        footer: "Officially approved by crlnd22 (bocs szeretlek). ♡"
    },

    {
        type: "sentence",
        title: "Lecci fejezd be a mondatot(fr ne viccelodj tenyleg erdekel)",
        question: "Azt élveztem veled a legjobban eddig amikor...",
        button: "Send🤤🤤",
        success: "Szeretnek minel tobb ilyet veled csinalni hogy boldogga tegyelek edesem"
    },

    {
    type: "fiveThings",
    title: "lecci sorolj fel 5 dolgot amit ki szeretnel velem probalni",
    questions: [
        "1. dolog...",
        "2. dolog...",
        "3. dolog...",
        "4. dolog...",
        "5. dolog..."
    ],
    button: "Send 💌",
    success: "megfogjuk mindegyiket csinalni igerem🤤🤤💞"
},
    {
    type: "compliment",
    title: "mi az ami legjobban tetszik bennem??",
    button: "Send🤤🤤",
    success: "love you my beautiful angel💕"
},
    {
    type: "music",
    title: "34+35",
    artist: "Ariana Grande",
    artwork: "34-35-cover.jpg",
    message: "Mindig amikor Ariana Grandet hallgatok te jutsz eszembe foleg ennel a zenenel annyira te vagy es gondolom emlekszel hogy ez volt az elso gondolatom rolad nagyonregen hogy szebb vagy mint ariana grande.💕💕"
},
    
{
    type: "reasons",
    title: "Reasons why I adore you 💗",
    reasons: [
        {
            title: "Your smile",
            text: "Your smile is my favourite thing in the world and you know that.🥺"
        },
        {
            title: "Your beautiful soul",
            text: "I love the way you are, and I wouldn't change a single thing about you."
        },
        {
            title: "Your laugh",
            text: "I want to see and hear your cute laugh forever."
        },
        {
            title: "The way you talk to me",
            text: "It means so much to me that we could talk like this i will never get bored of you."
        },
        {
            title: "Your beauty",
            text: "You are sexy asf and you look like a cute pretty bunny."
        },
        {
            title: "Your skin🤤🤤🤤",
            text: "I love how you take care of yourself its so attractive to me and your skin is so soft i want to kiss your body everywhere."
        },
        {
            title: "You make me the happiest boy",
            text: "Even with the smallest things you can make me happy just kiss me."
        },
        {
            title: "You",
            text: "No one can replace you and you mean the world to me mylove."
        },
        {
            title: "The way you make me feel",
            text: "You make me feel loved and i need you more than anything."
        },
        {
            title: "Spam",
            text: "You should spam me with anything text me what you are thinking about or send me pics and videos i love seeing my pretty baby"
        }
    ],
    ending: "And I could write a thousand more reasons, but 10 wouldnt even be enough to explain how special you are to me. I love you, Zarababy. 💕"
},

    {
    type: "trustMusic",
    title: "Trust",
    artist: "Brent Faiyaz",
    artwork: "trust-cover.jpg",
    heading: "Just us.",
    message: "I love the way we trust each other and how comfortable we can be together and I love when we goon together it brings us so much closer. 💗"
},
    {
    type: "ourFuture",
    title: "Our Future ♡",

    steps: [
        {
            number: "01",
            title: "More time w each other",
            text: "Mindennap oleles rengeteg puszi es sokat szeretnek veled lenni. 🥺"
        },
        {
            number: "02",
            title: "Closeness",
            text: "Megtobbet talalkozni, jobban megismerni egymast so we can be comfortable w each other. 💗"
        },
        {
            number: "03",
            title: "Bf/gf",
            text: "Szeretnem ha a baratnom lennel es new us forever."
        },
        {
            number: "04",
            title: "Us",
            text: "Rengeteget legyunk egymassal mindent kiprobalunk egyutt es jol erezzuk magunkat🥺🥺💕"
        },
        {
            number: "05",
            title: "💍",
            text: "I want to marry you so we can be a beautiful family."
        }
    ],

    ending: "I dont want to rush anything i just want to achieve these goals and be with you forever baby because there is no way im loving an other girl. You are the love of my life."
},
    {
    type: "notification",
    title: "You are my favorite notification 💗",
    sender: "Cukim",
    preview: "I have something to tell you... 🥺",
    message: "I could receive a thousand notifications but yours will always be my favorite. I love seeing your name pop up on my screen, every time you text me, you make my day much better. Never forget how special you are to me my pretty princess. 💗",
    footer: "mylove"
},
    {
    type: "bunny",
    title: "My little bunny ♡",
    message: "Out of all these little bunnies, there's only one I'd choose. My tiny, beautiful, light brown bunny. You're my favorite. 🐰💗"
},
    {
    type: "wholeWorld",
    title: "You are my whole world ♡",
    message: "I think of you all the time and i love you with all my heart forever baby.❣️🥺"
},
    {
    type: "futureList",
    title: "I SEE MY FUTURE WITH YOU ♡",
    items: [
        {
            icon: "🏡",
            title: "Our home",
            text: "I want to live with you forever and love you and be by your side everyday of your life."
        },
        {
            icon: "✈️",
            title: "Travelling the world",
            text: "I want to travel the world with you and bring you everywhere you have ever dreamed of."
        },
        {
            icon: "💞",
            title: "My priority",
            text: "I want to know all your dreams and make it come true."
        },
        {
            icon: "💍",
            title: "Forever",
            text: "I want us to countinue choosing each other every day for the rest of our lives."
        },
        {
            icon: "🥺",
            title: "Our cute asf family",
            text: "I want us to have a perfect family with 2-3 kids.💞"
        }
    ],
    ending: "I am not excactly planning our future i just want to make sure you will be in it."
},
 {
    type: "everyLittleThing",
    title: "EVERY LITTLE THING ABOUT YOU ♡"
},
    {
    type: "mirror",
    title: "IF YOU COULD SEE YOURSELF THROUGH MY EYES ♡",
    message: "Maybe then you would understand how perfect you really are mylove."
},
{
    type: "daydream",
    title: "YOU'RE MY FAVORITE DAYDREAM ♡",
    message: "I dream about you every second."
},
    {
    type: "heartbeat",
    title: "YOU MAKE MY HEART SKIP A BEAT ♡",
    message: "When I see you it makes my heart go faster🥺💞"
},
    {
    type: "calendar",
    title: "This could be us."
},
{
    type: "takeCare",
    title: "TAKE CARE ♡",
    message: "I want to take care of you on another level I want to make sure you always feel loved and appreciated because you deserve all the happiness in the world, my sexy bunny. I wish I could help you with everything rn baby."
},
{
    type: "handwrittenLetter",
    title: "MY DARLING, MY IRREPLACEABLE ANGEL, MY TREASURE ♡"
},
{
    type: "littleDachshund",
    title: "OUR LITTLE DACHSHUND ♡",
    message: "It will be us and a cute mini daschund🥺💕💕"
},
   {
    type: "christmasFinale",
    title: "Merry Christmas, Zarababy! I love you! ❤️"
}
];


/* KVIZKERDESEK */

const quizQuestions = [
    {
        question: "sziacuki szerinted mi tesz a legboldogabba??!",
        answers: [
            "Rocket League szmegtivel",
            "a cuki babymmel lenni",
            "goonolas"
        ],
        correct: 1
    },
    {
        question: "mit szeretnek a legjobban",
        answers: [
            "edzesre jarni",
            "tiktokozni",
            "teged boldogga tenni"
        ],
        correct: 2
    },
    {
        question: "mi a legcukibb amit tudsz nekem csinálni",
        answers: [
            "nátánt",
            "goonolni ram",
            "ignoralni engem"
        ],
        correct: 1
    },
    {
        question: "este goonolas utan milyen vagyo😴😴?",
        answers: [
            "almos😴😴",
            "still horny",
            "szomoru"
        ],
        correct: 0
    },
    {
        question: "mit szeretek veled csinálni",
        answers: [
            "barmit",
            "tiktokozni",
            "enni"
        ],
        correct: 0
    }
];


/* KVIZ ALLAPOT */

let currentQuestion = 0;
let quizScore = 0;


/* DATUMELLENORZES */

const today = new Date();
const month = today.getMonth();
const day = today.getDate();

let availableDoors = 0;

if (TEST_MODE) {
    availableDoors = 24;
} else if (month === 11) {
    availableDoors = Math.min(day, 24);
}


/* OLDALAK ELEMEI */

const welcome = document.getElementById("welcome");
const calendarPage = document.getElementById("calendarPage");
const enterButton = document.getElementById("enterButton");
const calendar = document.getElementById("calendar");

const surprise = document.getElementById("surprise");
const surpriseTitle = document.getElementById("surpriseTitle");
const surpriseMessage = document.getElementById("surpriseMessage");
const closeButton = document.getElementById("closeButton");
const quizContainer = document.getElementById("quizContainer");

const finale = document.getElementById("finale");
const finaleClose = document.getElementById("finaleClose");


/* NYITOOLDAL */

enterButton.addEventListener("click", () => {
    welcome.classList.add("hidden");
    calendarPage.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* ADVENTI AJTOK LETREHOZASA */

for (let i = 1; i <= 24; i++) {

    const door = document.createElement("button");

    door.className = "door";
    door.type = "button";

    door.innerHTML = `
        <span>${i}</span>
        <span class="door-icon">💕</span>
    `;

    if (i <= availableDoors) {
        door.classList.add("unlocked");
    } else {
        door.classList.add("locked");

        door.innerHTML = `
            <span>🔒</span>
            <span class="door-icon">${i}</span>
        `;
    }

    calendar.appendChild(door);


    /* AJTOK KATTINTASA */

    door.addEventListener("click", () => {

        if (i > availableDoors) {
            return;
        }


        

        /* KORABBI ŰRLAP ELTAVOLITASA */

        const oldForm = document.getElementById("memoryForm");

        if (oldForm) {
            oldForm.remove();
        }


        /* MEGLEPETES ABLAK */

        surpriseTitle.textContent = "Day " + i + " ♡";

        surprise.classList.remove("hidden");
        door.classList.add("opened");


        /* 3. NAP: KVIZ */

        if (i === 3) {

            surpriseMessage.classList.add("hidden");
            quizContainer.classList.remove("hidden");

            currentQuestion = 0;
            quizScore = 0;

            showQuizQuestion();

        } else {

            quizContainer.classList.add("hidden");
            quizContainer.innerHTML = "";

            surpriseMessage.classList.remove("hidden");

            const message = messages[i - 1];


            /* LISTAS UZENET */
/* LISTAS UZENET */

/* LISTAS UZENET */
/* 1. NAP: KINYITHATO LEVEL 💌 */

if (i === 1) {

    surpriseTitle.textContent = "A little letter for you 💗";

    surpriseMessage.innerHTML = `
        <div class="letter-scene" id="letterScene">

            <div class="letter-heading">
                ♡ A LITTLE LETTER ♡
            </div>

            <div class="letter-date">
                ugyesvagy szerelmem🤤
            </div>

            <button class="letter-envelope" id="letterEnvelope" type="button">
                <span class="envelope-icon">💌</span>
                <span>Tap to open</span>
            </button>

            <div class="letter-paper">
                <div class="letter-paper-inner">
                    <div class="letter-greeting">
                        My dearest Zarababy,
                    </div>

                    <p id="dayOneLetterText"></p>

                    <div class="letter-signature">
                        a cukidtol💕
                    </div>
                </div>
            </div>

            <div class="letter-bottom">
                You mean the whole world to me💞
            </div>

        </div>
    `;

    document.getElementById("dayOneLetterText").textContent = message;

    document.getElementById("letterEnvelope").addEventListener("click", () => {
        document.getElementById("letterScene").classList.add("opened");
    });

}
else if (message && typeof message === "object" && message.type === "list") {

    surpriseMessage.innerHTML = `
        <strong>${message.title}</strong>

        <ul class="message-list">
            ${message.items.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;

}


/* 5. NAP: MONDATBEFEJEZES */

else if (message && typeof message === "object" && message.type === "sentence") {

    surpriseTitle.textContent = message.title;

    surpriseMessage.innerHTML = `
        <p>${message.question}</p>

        <form id="memoryForm">

            <textarea
                id="memoryAnswer"
                name="answer"
                placeholder="Irj ide valamit kisedesem.."
                required
            ></textarea>

            <button id="memorySubmit" class="quiz-next" type="submit">
                ${message.button}
            </button>

            <p id="memoryResult" class="hidden"></p>

        </form>
    `;

    document.getElementById("memoryForm").addEventListener("submit", async (event) => {

        event.preventDefault();

        const answer = document.getElementById("memoryAnswer").value.trim();
        const result = document.getElementById("memoryResult");
        const button = document.getElementById("memorySubmit");
        const textarea = document.getElementById("memoryAnswer");

        if (!answer) {
            result.textContent = "kerlek valaszolj valami babym🥺";
            result.classList.remove("hidden");
            return;
        }

        button.disabled = true;
        button.textContent = "SENT";

        const data = new FormData();

        data.append("answer", answer);
        data.append("_subject", "Zara adventi kalendáriumának válasza 💗");

        try {

            const response = await fetch(
                "https://formspree.io/f/xrpqwabd",
                {
                    method: "POST",
                    body: data,
                    headers: {
                        Accept: "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error("A küldés nem sikerült.");
            }

            result.textContent = message.success;
            result.classList.remove("hidden");

            textarea.disabled = true;
            button.remove();

        } catch (error) {

            result.textContent = "Jaj, most nem sikerült elküldeni. Próbáld újra! 💕";
            result.classList.remove("hidden");

            button.disabled = false;
            button.textContent = message.button;

        }

    });

}


/* 6. NAP: OT KIPROBALANDO DOLOG */

else if (message && typeof message === "object" && message.type === "fiveThings") {

    surpriseTitle.textContent = message.title;

    surpriseMessage.innerHTML = `
        <form id="fiveThingsForm">

            ${message.questions.map((question, index) => `
                <textarea
                    name="thing${index + 1}"
                    placeholder="Irj ide valamit kisedesem.."
                    required
                ></textarea>
            `).join("")}

            <button id="fiveThingsSubmit" class="quiz-next" type="submit">
    Send🤤🤤
</button>

            <p id="fiveThingsResult" class="hidden"></p>

        </form>
    `;

    document.getElementById("fiveThingsForm").addEventListener("submit", async (event) => {

        event.preventDefault();

        const form = event.target;
        const button = document.getElementById("fiveThingsSubmit");
        const result = document.getElementById("fiveThingsResult");

        button.disabled = true;
        button.textContent = "SENT";

        const data = new FormData(form);

        data.append("_subject", "Zara 6. napi válaszai 💗");

        try {

            const response = await fetch(
                "https://formspree.io/f/xrpqwabd",
                {
                    method: "POST",
                    body: data,
                    headers: {
                        Accept: "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error("A küldés nem sikerült.");
            }

            result.textContent = message.success;
            result.classList.remove("hidden");

            form.querySelectorAll("textarea").forEach(textarea => {
                textarea.disabled = true;
            });

            button.remove();

        } catch (error) {

            result.textContent = "Jaj, most nem sikerült elküldeni. Próbáld újra! 💕";
            result.classList.remove("hidden");

            button.disabled = false;
            button.textContent = message.button;

        }

    });

}
/* 8. NAP: ARIANA GRANDE MUSIC CARD */

else if (message && typeof message === "object" && message.type === "music") {

    surpriseTitle.textContent = "A song that reminds me of you ♡";

    surpriseMessage.innerHTML = `
        <div class="music-card">

            <img
                class="music-artwork"
                src="${message.artwork}"
                alt="34+35 Ariana Grande artwork"
            >

            <div class="music-info">
                <div class="music-song">${message.title}</div>
                <div class="music-artist">${message.artist}</div>
            </div>

            <div class="music-note">♡</div>

            <div class="music-message">
                ${message.message}
            </div>

        </div>
    `;
}
/* 7. NAP: BOK */

else if (message && typeof message === "object" && message.type === "compliment") {

    surpriseTitle.textContent = message.title;

    surpriseMessage.innerHTML = `
        <form id="complimentForm">

            <textarea
                name="answer"
                placeholder="Irj ide valamit kisedesem.."
                required
            ></textarea>

            <button id="complimentSubmit" class="quiz-next" type="submit">
                ${message.button}
            </button>

            <p id="complimentResult" class="hidden"></p>

        </form>
    `;

    document.getElementById("complimentForm").addEventListener("submit", async (event) => {

        event.preventDefault();

        const form = event.target;
        const button = document.getElementById("complimentSubmit");
        const result = document.getElementById("complimentResult");

        button.disabled = true;
        button.textContent = "SENDING...";

        const data = new FormData(form);
        data.append("_subject", "Zara 7. napi válasza 💗");

        try {
            const response = await fetch("https://formspree.io/f/xrpqwabd", {
                method: "POST",
                body: data,
                headers: { Accept: "application/json" }
            });

            if (!response.ok) throw new Error("A küldés nem sikerült.");

            result.textContent = message.success;
            result.classList.remove("hidden");

            form.querySelector("textarea").disabled = true;
            button.remove();

        } catch (error) {
            result.textContent = "Jaj, most nem sikerült elküldeni. Próbáld újra! 💕";
            result.classList.remove("hidden");

            button.disabled = false;
            button.textContent = message.button;
        }
    });
}
/* 4. NAP: LITTLE AWARD */

else if (message && typeof message === "object" && message.type === "award") {

    surpriseTitle.textContent = message.title;

    surpriseMessage.innerHTML = `
        <div class="award-card">
            <div class="award-icon">🏆</div>
            <div class="award-label">SPECIAL AWARD</div>
            <h2>${message.award}</h2>
            <p class="award-recipient">${message.recipient}</p>
            <div class="award-divider">♡ ✧ ♡</div>
            <p>${message.description}</p>
            <div class="award-footer">${message.footer}</div>
        </div>
    `;
}

/* 9. NAP: REASONS WHY I ADORE YOU */

else if (message && typeof message === "object" && message.type === "reasons") {

    let currentReason = 0;

    function showReason() {
        const reason = message.reasons[currentReason];

        surpriseMessage.innerHTML = `
            <div class="reasons-container">

                <div class="reason-counter">
                    ${String(currentReason + 1).padStart(2, "0")} / ${message.reasons.length}
                </div>

                <div class="reason-card">
                    <div class="reason-heart">♡</div>

                    <h2>${reason.title}</h2>

                    <p>${reason.text}</p>
                </div>

                <button class="reason-next" id="reasonNext">
                    ${currentReason === message.reasons.length - 1
                        ? "One last thing ♡"
                        : "Next ♡"}
                </button>

            </div>
        `;

        document.getElementById("reasonNext").addEventListener("click", () => {

    // HEART EXPLOSION 💗
    const heartEmojis = ["💕", "💗", "💖", "♡", "💞"];

    const button = document.getElementById("reasonNext");
    const rect = button.getBoundingClientRect();

    for (let i = 0; i < 16; i++) {
        const heart = document.createElement("span");

        heart.className = "reason-heart-particle";
        heart.textContent = heartEmojis[
            Math.floor(Math.random() * heartEmojis.length)
        ];

        heart.style.left = (rect.left + rect.width / 2) + "px";
        heart.style.top = (rect.top + rect.height / 2) + "px";

        heart.style.setProperty("--heart-x", (Math.random() * 260 - 130) + "px");
        heart.style.setProperty("--heart-y", (Math.random() * -240 - 40) + "px");
        heart.style.setProperty("--heart-rotation", (Math.random() * 100 - 50) + "deg");

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1200);
    }

            if (currentReason < message.reasons.length - 1) {
                currentReason++;
                showReason();
            } else {
                surpriseMessage.innerHTML = `
                    <div class="reasons-ending">
                        <div class="reason-heart">💕</div>
                        <h2>And one last thing...</h2>
                        <p>${message.ending}</p>
                    </div>
                `;
            }

        });
    }

    surpriseTitle.textContent = message.title;

    showReason();
}
/* 10. NAP: TRUST */
else if (message && typeof message === "object" && message.type === "trustMusic") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="trust-scene">

            <div class="trust-music">
                <div class="trust-label">A SONG THAT REMINDS ME OF US</div>

                <img src="${message.artwork}" class="trust-cover" alt="Trust - Brent Faiyaz">

                <h2>${message.title}</h2>
                <p class="trust-artist">${message.artist}</p>

                <div class="trust-line"></div>
                <div class="trust-small-heart">♡</div>
                <div class="trust-hint">
    varj egy picit cuki..
</div>
            </div>

            <div class="trust-message">
                <div class="trust-glow">♡</div>
                <h2>${message.heading}</h2>
                <p>${message.message}</p>
            </div>

        </div>
    `;

    const scene = surpriseMessage.querySelector(".trust-scene");
    const music = scene.querySelector(".trust-music");
    const personalMessage = scene.querySelector(".trust-message");

    personalMessage.style.display = "none";

    setTimeout(() => {
        music.classList.add("trust-disappear");
    }, 3500);

    setTimeout(() => {
        music.style.display = "none";
        personalMessage.style.display = "block";
        personalMessage.classList.add("trust-appear");
    }, 4700);
}
/* 11. NAP: OUR FUTURE */

else if (message && typeof message === "object" && message.type === "ourFuture") {

    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="future-scene">

            <div class="future-heading">
                <span class="future-small">A LITTLE DREAM OF MINE</span>
                <h1>Our Future <span>♡</span></h1>
                <p>One step at a time...</p>
            </div>

            <div class="future-timeline">

                ${message.steps.map((step, index) => `
                    <div class="future-step" style="--step-index: ${index}">
                        <div class="future-number">${step.number}</div>

                        <div class="future-content">
                            <h2>${step.title}</h2>
                            <p>${step.text}</p>
                        </div>
                    </div>
                `).join("")}

            </div>

            <div class="future-ending">
                <div class="future-ending-heart">♡</div>
                <h2>Our future</h2>
                <p>${message.ending}</p>
                <div class="future-final">♡ forever a dream of ours ♡</div>
            </div>

        </div>
    `;

}
/* 12. NAP: FAVORITE NOTIFICATION */

else if (message && typeof message === "object" && message.type === "notification") {

    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="notification-scene">

            <div class="notification-clock">
                <div class="notification-date">A LITTLE MESSAGE FOR YOU</div>
                <div class="notification-time">09:16</div>
                <div class="notification-day">♡</div>
            </div>

            <div class="notification-card">

                <div class="notification-top">
                    <div class="notification-app-icon">♡</div>

                    <div class="notification-sender">
                        <strong>${message.sender}</strong>
                        <span>now</span>
                    </div>

                    <div class="notification-app-name">MESSAGE</div>
                </div>

                <div class="notification-preview">
                    <strong>${message.title}</strong>
                    <p>${message.preview}</p>
                    <button class="notification-open" type="button">
                        Tap to open ♡
                    </button>
                </div>

                <div class="notification-full">
                    <p>${message.message}</p>
                    <div class="notification-footer">${message.footer}</div>
                </div>

            </div>

            <div class="notification-bottom">
                made with love ♡
            </div>

        </div>
    `;

    const notificationCard = surpriseMessage.querySelector(".notification-card");
    const openButton = surpriseMessage.querySelector(".notification-open");

    openButton.addEventListener("click", () => {
        notificationCard.classList.add("opened");
    });

}
/* 13. NAP: MY LITTLE BUNNY */

else if (message && typeof message === "object" && message.type === "bunny") {

    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
    <div class="bunny-scene">

        <img
            src="bunny-meadow.png"
            alt="A meadow full of little bunnies"
            class="bunny-meadow-image"
        >

        <div class="bunny-particles">
            <span class="bunny-petal petal-1"></span>
            <span class="bunny-petal petal-2"></span>
            <span class="bunny-petal petal-3"></span>
            <span class="bunny-petal petal-4"></span>
            <span class="bunny-petal petal-5"></span>

            <span class="bunny-sparkle sparkle-1">✧</span>
            <span class="bunny-sparkle sparkle-2">✦</span>
            <span class="bunny-sparkle sparkle-3">✧</span>
            <span class="bunny-sparkle sparkle-4">✦</span>
            <span class="bunny-sparkle sparkle-5">✧</span>
        </div>

    </div>
`;
}
else if (message && typeof message === "object" && message.type === "heartbeat") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="heartbeat-scene">

            <div class="heartbeat-glow"></div>

            <div class="two-hearts">

                <div class="heart-character me-heart">
                    <div class="character-heart">♥</div>
                    <span>ME</span>
                </div>

                <div class="heart-character zara-heart">
                    <div class="character-heart">♥</div>
                    <span>ZARA ♡</span>
                </div>

            </div>

            <div class="heartbeat-monitor">

                <div class="monitor-top">
                    <span>HEART RATE</span>
                    <span class="monitor-live"><i></i> LIVE</span>
                </div>

                <div class="heartbeat-number">
                    <strong id="heartRateNumber">60</strong>
                    <span>BPM</span>
                </div>

                <div class="heartbeat-line">
                    <svg viewBox="0 0 500 100" preserveAspectRatio="none">
                        <polyline points="0,50 80,50 105,50 125,20 145,80 165,50 220,50 245,50 265,10 285,90 305,50 350,50 375,50 395,25 415,75 435,50 500,50"/>
                    </svg>
                </div>

            </div>

            <div class="heartbeat-final">
                <span>YOU MAKE MY</span>
                <strong>HEART SKIP</strong>
                <strong>A BEAT ♡</strong>
                <p>When I see you it makes my heart go faster🥺💞</p>
                <small>Even before I get to you my heart already knows you are near.</small>
            </div>

        </div>
    `;

    const scene = surpriseMessage.querySelector(".heartbeat-scene");
    const heartRateNumber = scene.querySelector("#heartRateNumber");
    const zaraHeart = scene.querySelector(".zara-heart");
    const meHeart = scene.querySelector(".me-heart");

    const duration = 6000;
    const start = performance.now();

    function animateHeartbeat(now) {
        const progress = Math.min((now - start) / duration, 1);

        // A pulzus csak közeledés közben emelkedik.
        const bpm = Math.round(60 + 100 * progress);
        heartRateNumber.textContent = bpm;

        // Zara szíve jobbra indul, majd balra, a másik szív felé mozog.
        const movement = -55 * progress;
        zaraHeart.style.transform = `translateX(${movement}px)`;

        // Ahogy közeledik, mindkét szív egyre erősebben dobban.
        const beatScale = 1 + Math.sin(now / (300 - progress * 130)) * 0.045;
        meHeart.querySelector(".character-heart").style.transform =
            `scale(${beatScale})`;
        zaraHeart.querySelector(".character-heart").style.transform =
            `scale(${beatScale})`;

        if (progress < 1) {
            requestAnimationFrame(animateHeartbeat);
        } else {
            zaraHeart.classList.add("hearts-together");
            meHeart.classList.add("hearts-together");
        }
    }

    requestAnimationFrame(animateHeartbeat);
}
/* 14. NAP: YOU ARE MY WHOLE WORLD */

else if (message && typeof message === "object" && message.type === "wholeWorld") {

    surpriseTitle.textContent = "";

    const stars = Array.from({ length: 65 }, (_, i) => {
        const x = (i * 47 + 13) % 100;
        const y = (i * 67 + 19) % 100;
        const delay = (i % 7) * 0.4;
        const size = i % 5 === 0 ? 4 : 2;

        return `
            <span class="space-star"
                style="
                    left:${x}%;
                    top:${y}%;
                    width:${size}px;
                    height:${size}px;
                    animation-delay:${delay}s;
                ">
            </span>
        `;
    }).join("");

    surpriseMessage.innerHTML = `
        <div class="world-universe">

            <div class="world-nebula nebula-one"></div>
            <div class="world-nebula nebula-two"></div>

            <div class="world-starfield">
                ${stars}
            </div>

            <div class="world-floating-hearts">
                <span>♡</span>
                <span>♡</span>
                <span>✧</span>
                <span>♡</span>
                <span>✦</span>
                <span>♡</span>
            </div>

            <div class="world-planet-container">

                <div class="world-back-ring"></div>

                <div class="world-planet">
                    <div class="world-planet-surface">
                        <div class="world-land land-one"></div>
                        <div class="world-land land-two"></div>
                        <div class="world-land land-three"></div>
                    </div>

                    <div class="world-planet-shine"></div>
                    <div class="world-planet-shadow"></div>
                </div>

                <div class="world-front-ring"></div>

                <div class="world-orbiting-heart">♡</div>

            </div>

            <div class="world-heading">
                <div class="world-eyebrow">My thoughts.</div>

                <h2>
                    YOU ARE MY
                    <span>WHOLE WORLD</span>
                </h2>

                <div class="world-decoration">✧ ─── ♡ ─── ✧</div>

                <p>${message.message}</p>

                <div class="world-ending">
                    IN EVERY UNIVERSE, YOU. ♡
                </div>
            </div>

        </div>
    `;
}
else if (message && typeof message === "object" && message.type === "futureList") {
    surpriseTitle.textContent = message.title;

    surpriseMessage.innerHTML = `
        <div class="future-list">
            ${message.items.map((item, index) => `
                <div class="future-item" style="--item-index: ${index}">
                    <div class="future-icon">${item.icon}</div>
                    <div class="future-item-content">
                        <h3>${item.title}</h3>
                        <p>${item.text}</p>
                    </div>
                    <div class="future-heart">♡</div>
                </div>
            `).join("")}

            <div class="future-ending">
                <div class="future-ending-heart">💗</div>
                <p>${message.ending}</p>
            </div>
        </div>
    `;
}
else if (message && typeof message === "object" && message.type === "everyLittleThing") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="little-scene">

            <div class="little-orbit orbit-one"></div>
            <div class="little-orbit orbit-two"></div>

            <div class="little-heart">
                <div class="little-heart-shine"></div>
                <span>♥</span>
            </div>

            <span class="little-word word-one">YOUR DREAMS</span>
            <span class="little-word word-two">YOUR SMILE</span>
            <span class="little-word word-three">YOUR THOUGHTS</span>
            <span class="little-word word-four">HOW AND WHEN YOU GOON</span>
            <span class="little-word word-five">YOUR MEMORIES</span>
            <span class="little-word word-six">YOUR LITTLE HABITS</span>

            <div class="little-final">
    EVERY LITTLE THING
    <span>ABOUT YOU ♡</span>
</div>

        </div>
    `;
}

else if (message && typeof message === "object" && message.type === "treasure") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="treasure-scene">

            <div class="treasure-glow"></div>

            <div class="treasure-sparkles">
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
            </div>

            <div class="treasure-box">
                <div class="treasure-lid">
                    <div class="lid-decoration">♡</div>
                    <div class="lid-edge"></div>
                </div>

                <div class="treasure-inside">
                    <div class="treasure-light"></div>

                    <div class="treasure-gem">
                        <div class="gem-shine"></div>
                        <div class="gem-facet"></div>
                    </div>
                </div>

                <div class="treasure-base">
                    <div class="box-front-decoration">♡</div>
                </div>
            </div>

            <div class="treasure-words">
                <span class="treasure-word word-darling">
                    MY DARLING ♡
                </span>

                <span class="treasure-word word-angel">
                    MY IRREPLACEABLE ANGEL ♡
                </span>

                <span class="treasure-word word-treasure">
                    MY TREASURE ♡
                </span>

                <p class="treasure-message">
                    Some treasures are priceless. You're mine. ♡
                </p>
            </div>

        </div>
    `;
}

else if (message && typeof message === "object" && message.type === "mirror") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="mirror-scene">

            <div class="mirror-glow"></div>

            <div class="mirror-stars">
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
            </div>

            <div class="magic-mirror">
                <div class="mirror-frame">
                    <div class="mirror-inner">
                        <div class="mirror-reflection"></div>
                        <div class="mirror-shine"></div>
                        <div class="mirror-heart">♡</div>
                    </div>
                </div>
                <div class="mirror-base"></div>
            </div>

            <div class="mirror-title">
                IF YOU COULD SEE YOURSELF
                <span>THROUGH MY EYES ♡</span>
            </div>

            <p class="mirror-message">${message.message}</p>

        </div>
    `;
}
else if (message && typeof message === "object" && message.type === "littleDachshund") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="dachshund-scene">

            <div class="dachshund-heading">
                OUR CUTE FUTURE
                <span>♡</span>
            </div>

            <div class="dachshund-photo-wrap">
                <img
                    src="tacsi.png"
                    alt="Our little dachshund"
                    class="dachshund-photo"
                >
            </div>

            <div class="dachshund-divider"></div>

            <div class="dachshund-message">
                ${message.message}
            </div>

            <div class="dachshund-footer">
                YOU, ME & OUR LITTLE DOG ♡
            </div>

        </div>
    `;
}
else if (message && typeof message === "object" && message.type === "calendar") {
    surpriseTitle.textContent = "";

    const pinkDays = [7, 14, 21, 28];

    const days = Array.from({ length: 31 }, (_, i) => {
        const day = i + 1;
        const isPink = pinkDays.includes(day);

        return `
            <div class="calendar-day">
                <span class="calendar-number ${isPink ? "pink-day" : ""}">
                    ${day}
                </span>
                <span class="calendar-heart"
                    style="animation-delay: ${2.5 + i * 0.12}s">
                    ♥
                </span>
            </div>
        `;
    }).join("");

    surpriseMessage.innerHTML = `
        <div class="calendar-scene">

            <div class="calendar-intro">
                <img
                    src="this-could-be-us.png"
                    alt="Rae Sremmurd - This Could Be Us cover"
                >
                <div class="calendar-song-title">This Could Be Us</div>
                <div class="calendar-artist">RAE SREMMURD</div>
            </div>

            <div class="calendar-content">

    <img
        src="flo-logo.webp"
        alt="Flo"
        class="calendar-top-logo"
    >

    <div class="calendar-grid">
        ${days}
    </div>

                <div class="calendar-caption">
                    I could eat that cute pussy everyday for the rest of my life.🤤🥺💞
                </div>
            </div>

        </div>
    `;
}

else if (message && typeof message === "object" && message.type === "handwrittenLetter") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="letter-scene handwritten-scene">

            <div class="letter-paper">

                <div class="letter-content">
                    <div class="letter-line" id="letterLine1"></div>
                    <div class="letter-line" id="letterLine2"></div>
                    <div class="letter-line" id="letterLine3"></div>

                    <div class="letter-divider"></div>

                    <p class="letter-extra" id="letterExtra"></p>

                    <div class="letter-signature" id="letterSignature"></div>
                </div>

                <div class="letter-bottom-heart">♡</div>

            </div>

        </div>
    `;

    const typeText = (element, text, speed, delay) => {
        setTimeout(() => {
            let index = 0;

            const timer = setInterval(() => {
                element.textContent += text[index];
                index++;

                if (index >= text.length) {
                    clearInterval(timer);
                }
            }, speed);
        }, delay);
    };

    typeText(
        surpriseMessage.querySelector("#letterLine1"),
        "My darling,",
        95,
        700
    );

    typeText(
        surpriseMessage.querySelector("#letterLine2"),
        "My irreplaceable angel,",
        75,
        2300
    );

    typeText(
        surpriseMessage.querySelector("#letterLine3"),
        "My treasure. ♡",
        95,
        4700
    );

    typeText(
        surpriseMessage.querySelector("#letterExtra"),
        "Some treasures are priceless and you are mine baby,",
        55,
        6500
    );

    typeText(
        surpriseMessage.querySelector("#letterSignature"),
        "a cukid🥺💞",
        120,
        9500
    );
}
else if (message && typeof message === "object" && message.type === "takeCare") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="take-care-scene">

            <img
                src="take-care.png"
                alt="A warm pink bathroom with a foggy mirror"
                class="take-care-image"
            >

            <div class="take-care-heading">My perfect pretty princess forever.</div>

            <div class="take-care-message">
                ${message.message}
            </div>

        </div>
    `;
}
else if (message && typeof message === "object" && message.type === "christmasFinale") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="christmas-finale">

            <div class="christmas-snow"></div>
            <div class="christmas-lights"></div>

            <div class="christmas-glow"></div>

            <div class="christmas-heart">
                <div class="christmas-heart-shine"></div>
                <span>♥</span>
            </div>

            <div class="christmas-final-text">
                <span>MERRY CHRISTMAS,</span>
                <strong>ZARABABY!</strong>
                <p>I love you and you mean the world to me, you are beautiful asf and perfect. I love seeing your cute smile and I hope you loved my gift for this december.🤤💕 ❤️</p>
            </div>

            <div class="christmas-bottom">♡</div>

        </div>
    `;
}
else if (message && typeof message === "object" && message.type === "daydream") {
    surpriseTitle.textContent = "";

    surpriseMessage.innerHTML = `
        <div class="daydream-scene">

            <div class="daydream-glow"></div>

            <div class="daydream-cloud cloud-left"></div>
            <div class="daydream-cloud cloud-right"></div>
            <div class="daydream-cloud cloud-back"></div>

            <div class="daydream-stars">
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
                <span>✧</span>
            </div>

            <div class="daydream-glass-heart">
                <div class="glass-heart-shine"></div>
                <span>♡</span>
            </div>

            <div class="daydream-text">
                <span>YOU'RE MY FAVORITE</span>
                <strong>DAYDREAM ♡</strong>
                <p>I dream about you every second.</p>
            </div>

        </div>
    `;
}
    } // closes the else block
    }); // closes the door click handler
} // closes the for loop

/* KVIZ KERDES MEGJELENITESE */

function showQuizQuestion() {

    quizContainer.innerHTML = "";

    const questionData = quizQuestions[currentQuestion];

    const questionNumber = document.createElement("p");
    questionNumber.className = "quiz-feedback";

    questionNumber.textContent =
        `${currentQuestion + 1}. kérdés / ${quizQuestions.length}`;

    const question = document.createElement("h3");
    question.className = "quiz-question";
    question.textContent = questionData.question;

    const answersContainer = document.createElement("div");
    answersContainer.className = "quiz-answers";

    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";

    quizContainer.appendChild(questionNumber);
    quizContainer.appendChild(question);
    quizContainer.appendChild(answersContainer);
    quizContainer.appendChild(feedback);


    questionData.answers.forEach((answer, index) => {

        const answerButton = document.createElement("button");

        answerButton.type = "button";
        answerButton.className = "quiz-answer";
        answerButton.textContent = answer;

        answerButton.addEventListener("click", () => {

            const allAnswers =
                answersContainer.querySelectorAll(".quiz-answer");

            allAnswers.forEach(button => {
                button.disabled = true;
            });


            if (index === questionData.correct) {

                quizScore++;
                feedback.textContent = "buszkevagyok rad 💗";

            } else {

                feedback.textContent = "aah almost almost 💕";

            }


            const nextButton = document.createElement("button");

            nextButton.type = "button";
            nextButton.className = "quiz-next";

            if (currentQuestion < quizQuestions.length - 1) {
                nextButton.textContent = "Következő kérdés ♡";
            } else {
                nextButton.textContent = "Eredmény ♡";
            }

            nextButton.addEventListener("click", () => {

                currentQuestion++;

                if (currentQuestion < quizQuestions.length) {
                    showQuizQuestion();
                } else {
                    showQuizResult();
                }

            });

            quizContainer.appendChild(nextButton);

        });

        answersContainer.appendChild(answerButton);

    });

}


/* KVIZ EREDMENY */

function showQuizResult() {

    quizContainer.innerHTML = "";

    const resultTitle = document.createElement("h3");
    resultTitle.className = "quiz-question";
    resultTitle.textContent = "Vége a kvíznek! 💗";

    const resultText = document.createElement("p");
    resultText.className = "quiz-feedback";

    resultText.textContent =
        `${quizQuestions.length} kérdésből ${quizScore} helyes válasz! 🥺`;

    const closeQuizButton = document.createElement("button");

    closeQuizButton.type = "button";
    closeQuizButton.className = "quiz-next";
    closeQuizButton.textContent = "Befejezés ♡";

    closeQuizButton.addEventListener("click", () => {
        closeSurprise();
    });

    quizContainer.appendChild(resultTitle);
    quizContainer.appendChild(resultText);
    quizContainer.appendChild(closeQuizButton);

}


/* MEGLEPETESABLAK BEZARASA */

function closeSurprise() {

    surprise.classList.add("hidden");

    const memoryForm = document.getElementById("memoryForm");

    if (memoryForm) {
        memoryForm.remove();
    }

    quizContainer.classList.add("hidden");
    quizContainer.innerHTML = "";

    surpriseMessage.classList.remove("hidden");

}


closeButton.addEventListener("click", closeSurprise);


surprise.addEventListener("click", (event) => {

    if (event.target === surprise) {
        closeSurprise();
    }

});


/* ESC GOMB */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeSurprise();
        finale.classList.add("hidden");
    }

});


/* FINÁLÉ BEZARASA */

finaleClose.addEventListener("click", () => {
    finale.classList.add("hidden");
});


/* KARACSONYI VISSZASZAMLALO */

function updateCountdown() {

    const now = new Date();

    let christmas = new Date(
        now.getFullYear(),
        11,
        24,
        0, 0, 0
    );

    if (now > christmas) {

        christmas = new Date(
            now.getFullYear() + 1,
            11,
            24,
            0, 0, 0
        );

    }

    const difference = christmas - now;

    const days = Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );

    const countdown = document.getElementById("countdown");

    if (countdown) {
        countdown.textContent =
            days + " days until Christmas 🎄";
    }

}

updateCountdown();


/* HULLÓ HÓ */

function createSnowflake() {

    const snow = document.createElement("div");

    snow.className = "snowflake";

    snow.textContent = Math.random() > 0.5 ? "❄" : "✧";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize =
        (Math.random() * 12 + 10) + "px";

    snow.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    const snowContainer = document.getElementById("snow-container");

    if (snowContainer) {
        snowContainer.appendChild(snow);

        snow.addEventListener("animationend", () => {
            snow.remove();
        });
    }

}

setInterval(createSnowflake, 300);
