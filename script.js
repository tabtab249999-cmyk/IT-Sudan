
"use strict";

/* ==========================================
   IT SUDAN - MAIN JAVASCRIPT
   No login - No database - Static website
========================================== */

document.addEventListener("DOMContentLoaded", () => {
     let revealObserver = null;

    /* ======================================
       1. LEARNING ROADMAPS
    ====================================== */

    const roadmaps = [

        {
            id: "frontend",
            title: "Frontend Development",
            icon: "🎨",
            short: "تطوير واجهات المواقع والتطبيقات التي يتعامل معها المستخدم.",
            description: "مسار متخصص في بناء واجهات المواقع، تصميمها وجعلها تفاعلية وسهلة الاستخدام.",
            summary: "مناسب لمحبي بناء المواقع ورؤية نتائج عملهم مباشرة.",
            steps: [
                ["HTML", "تعلم هيكلة صفحات الويب والعناصر الأساسية."],
                ["CSS", "تعلم تنسيق الصفحات والألوان والتصميم المتجاوب."],
                ["JavaScript", "تعلم البرمجة والتفاعل مع المستخدم."],
                ["Git & GitHub", "تعلم إدارة المشاريع وحفظ الأكواد."],
                ["React", "تعلم بناء واجهات تفاعلية باستخدام React."],
                ["Projects", "أنشئ مشاريع حقيقية وانشرها على الإنترنت."]
            ],
            resources: ["freecodecamp", "w3schools", "elzero", "coddy"]
        },

        {
            id: "backend",
            title: "Backend Development",
            icon: "⚙️",
            short: "بناء الأنظمة والخدمات وقواعد البيانات خلف المواقع.",
            description: "مسار متخصص في تطوير الجزء الخلفي للمواقع والتطبيقات وإدارة البيانات وواجهات API.",
            summary: "مناسب لمحبي المنطق وحل المشكلات وبناء الأنظمة.",
            steps: [
                ["Programming Fundamentals", "تعلم أساسيات البرمجة وحل المشكلات."],
                ["Python", "تعلم لغة برمجة مناسبة لتطوير Backend."],
                ["OOP", "تعلم البرمجة كائنية التوجه."],
                ["Databases & SQL", "تعلم تخزين البيانات وإدارتها."],
                ["APIs", "تعلم بناء واستهلاك واجهات API."],
                ["Projects & Deployment", "أنشئ Backend لمشاريع حقيقية وانشرها."]
            ],
            resources: ["freecodecamp", "elzero", "satr", "scrimba"]
        },

        {
            id: "cybersecurity",
            title: "Cybersecurity",
            icon: "🛡️",
            short: "حماية الأنظمة والشبكات واكتشاف الثغرات الأمنية.",
            description: "مسار يهتم بحماية المعلومات والأنظمة وفهم المخاطر الأمنية والتعامل معها بصورة قانونية.",
            summary: "مناسب لمحبي التحقيق والتحليل وحل الألغاز التقنية.",
            steps: [
                ["IT Fundamentals", "افهم أساسيات الحاسوب وأنظمة التشغيل."],
                ["Networking", "تعلم الشبكات والبروتوكولات."],
                ["Linux", "تعلم استخدام نظام Linux والطرفية."],
                ["Security Fundamentals", "تعرف على مبادئ أمن المعلومات."],
                ["Practical Labs", "تدرب في بيئات تعليمية قانونية."],
                ["Specialization", "استكشف مسارات مثل SOC وPenetration Testing."]
            ],
            resources: ["hackthebox", "tryhackme", "satr"]
        },

        {
            id: "networking",
            title: "Networking",
            icon: "🌐",
            short: "تصميم وإدارة الشبكات وربط الأجهزة والأنظمة.",
            description: "مسار متخصص في الشبكات والبنية التحتية والاتصالات وإدارة الأجهزة.",
            summary: "مناسب لمحبي الأجهزة والشبكات والبنية التحتية.",
            steps: [
                ["Network Fundamentals", "تعلم مفهوم الشبكات وأنواعها."],
                ["OSI & TCP/IP", "افهم طبقات الشبكات والبروتوكولات."],
                ["IP Addressing", "تعلم IP وSubnetting."],
                ["Routing & Switching", "تعلم التوجيه والتبديل."],
                ["Network Security", "تعلم حماية الشبكات."],
                ["Practical Labs", "تدرب على بناء وإدارة الشبكات."]
            ],
            resources: ["satr", "hackthebox", "tryhackme"]
        },

        {
            id: "data",
            title: "Data Analysis",
            icon: "📊",
            short: "تحليل البيانات واستخراج المعلومات والأنماط.",
            description: "مسار يهتم بجمع البيانات وتنظيفها وتحليلها وعرض النتائج لدعم اتخاذ القرارات.",
            summary: "مناسب لمحبي الأرقام والتحليل واكتشاف الأنماط.",
            steps: [
                ["Excel", "تعلم تنظيم البيانات والتعامل معها."],
                ["Statistics", "تعلم أساسيات الإحصاء."],
                ["SQL", "تعلم استخراج البيانات من قواعد البيانات."],
                ["Python", "تعلم استخدام Python في تحليل البيانات."],
                ["Visualization", "تعلم إنشاء الرسوم والتقارير."],
                ["Projects", "حلل مجموعات بيانات وأنشئ Portfolio."]
            ],
            resources: ["scrimba", "freecodecamp", "notebooklm"]
        },

        {
            id: "testing",
            title: "Software Testing",
            icon: "🧪",
            short: "اختبار البرامج واكتشاف الأخطاء وتحسين الجودة.",
            description: "مسار يهتم بالتأكد من أن البرامج تعمل بصورة صحيحة وتلبي المتطلبات.",
            summary: "مناسب لمحبي التدقيق والملاحظة والتحقق من التفاصيل.",
            steps: [
                ["Testing Fundamentals", "تعلم مفاهيم اختبار البرمجيات."],
                ["SDLC & STLC", "افهم دورة تطوير واختبار البرامج."],
                ["Manual Testing", "تعلم تنفيذ الاختبارات يدوياً."],
                ["Test Cases", "تعلم كتابة حالات الاختبار وتقارير الأخطاء."],
                ["API & SQL Testing", "تعلم اختبار APIs وقواعد البيانات."],
                ["Automation", "تعرف على أتمتة الاختبارات."]
            ],
            resources: ["freecodecamp", "codecademy", "codechef"]
        },

        {
            id: "uiux",
            title: "UI/UX Design",
            icon: "🖌️",
            short: "تصميم واجهات وتجارب استخدام سهلة وجذابة.",
            description: "مسار يهتم بتجربة المستخدم وطريقة عرض العناصر والتفاعل مع التطبيقات.",
            summary: "مناسب لمحبي التصميم والإبداع وفهم احتياجات المستخدم.",
            steps: [
                ["Design Fundamentals", "تعلم مبادئ التصميم والألوان."],
                ["User Research", "تعلم فهم احتياجات المستخدم."],
                ["Wireframes", "تعلم رسم الهيكل الأولي للواجهات."],
                ["UI Design", "تعلم تصميم واجهات الاستخدام."],
                ["Prototyping", "تعلم بناء النماذج التفاعلية."],
                ["Portfolio", "أنشئ نماذج لتصميماتك."]
            ],
            resources: ["uiverse", "bitsnpixels"]
        },

        {
            id: "itsupport",
            title: "IT Support",
            icon: "💻",
            short: "حل المشكلات التقنية وإدارة الحواسيب والأنظمة.",
            description: "مسار يهتم بمساعدة المستخدمين وإدارة الأجهزة والأنظمة واستكشاف المشكلات التقنية.",
            summary: "مناسب لمحبي التعامل مع الأجهزة وحل المشكلات العملية.",
            steps: [
                ["Computer Fundamentals", "تعلم مكونات الحاسوب وطريقة عملها."],
                ["Operating Systems", "تعلم أنظمة Windows وLinux."],
                ["Troubleshooting", "تعلم تشخيص المشكلات وحلها."],
                ["Networking Basics", "تعلم أساسيات الشبكات."],
                ["System Administration", "تعلم إدارة الأنظمة والمستخدمين."],
                ["Practical Experience", "تدرب على حل مشكلات تقنية حقيقية."]
            ],
            resources: ["satr", "freecodecamp", "notebooklm"]
        }

    ];


    /* ======================================
       2. ROADMAP RENDERING
    ====================================== */

    const roadmapGrid = document.getElementById("roadmapGrid");

    let roadmapDetails = document.getElementById("roadmapDetails");

    if (roadmapGrid) {

        roadmapGrid.innerHTML = roadmaps.map(path => `

            <article class="roadmap-card reveal">

                <div class="roadmap-icon">
                    ${path.icon}
                </div>

                <h3>${path.title}</h3>

                <p>${path.short}</p>

                <button
                    type="button"
                    data-roadmap="${path.id}"
                >
                    استعرض الخريطة ←
                </button>

            </article>

        `).join("");


        if (!roadmapDetails) {

            roadmapDetails = document.createElement("div");

            roadmapDetails.id = "roadmapDetails";
            roadmapDetails.className = "roadmap-details";
            roadmapDetails.hidden = true;

            roadmapGrid.insertAdjacentElement(
                "afterend",
                roadmapDetails
            );

        }

    }


    function openRoadmap(pathId) {

        const path = roadmaps.find(item => item.id === pathId);

        if (!path || !roadmapDetails) return;

        const relatedResources = path.resources
            .map(id => resources.find(item => item.id === id))
            .filter(Boolean);


        roadmapDetails.innerHTML = `

            <h3>
                ${path.icon} ${path.title}
            </h3>

            <p>${path.description}</p>

            <p style="color:var(--gold-light);margin:12px 0;">
                ${path.summary}
            </p>

            <div class="roadmap-steps">

                ${path.steps.map((step, index) => `

                    <div class="roadmap-step">

                        <strong>
                            ${index + 1}. ${step[0]}
                        </strong>

                        <p>${step[1]}</p>

                    </div>

                `).join("")}

            </div>

            <h3 style="margin-top:25px;">
                مصادر مقترحة لهذا المسار
            </h3>

            <div style="display:flex;flex-wrap:wrap;gap:15px;">

                ${relatedResources.map(resource => `

                    <a
                        class="resource-link"
                        href="${resource.url}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        ${resource.name} ↗
                    </a>

                `).join("")}

            </div>

        `;


        roadmapDetails.hidden = false;

        roadmapDetails.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        observeReveals(roadmapDetails);

    }


    if (roadmapGrid) {

        roadmapGrid.addEventListener("click", event => {

            const button = event.target.closest("[data-roadmap]");

            if (!button) return;

            openRoadmap(button.dataset.roadmap);

        });

    }



    /* ======================================
       3. LEARNING RESOURCES
    ====================================== */

    const resources = [

        {
            id: "british",
            name: "British Council",
            icon: "🇬🇧",
            category: "english",
            categoryName: "تعلم الإنجليزية",
            description: "دروس وتمارين لتطوير القراءة والكتابة والاستماع والقواعد الإنجليزية.",
            level: "جميع المستويات",
            type: "تعليمي",
            url: "https://learnenglish.britishcouncil.org/"
        },

        {
            id: "freecodecamp",
            name: "freeCodeCamp",
            icon: "💻",
            category: "programming",
            categoryName: "برمجة",
            description: "تعلم البرمجة وتطوير الويب من خلال دروس ومشاريع تطبيقية.",
            level: "مبتدئ إلى متقدم",
            type: "مجاني",
            url: "https://www.freecodecamp.org/learn"
        },

        {
            id: "w3schools",
            name: "W3Schools",
            icon: "🌐",
            category: "programming",
            categoryName: "برمجة",
            description: "مراجع وأمثلة تفاعلية لتعلم HTML وتقنيات تطوير الويب.",
            level: "مبتدئ",
            type: "تعليمي",
            url: "https://www.w3schools.com/html/tryit.asp?filename=tryhtml_attributes_img_src"
        },

        {
            id: "typing",
            name: "10FastFingers",
            icon: "⌨️",
            category: "practice",
            categoryName: "تدريب عملي",
            description: "تدرب على الكتابة السريعة باستخدام لوحة المفاتيح باللغة العربية.",
            level: "جميع المستويات",
            type: "تدريب",
            url: "https://10fastfingers.com/ar"
        },

        {
            id: "elzero",
            name: "Elzero Web School",
            icon: "🎓",
            category: "programming",
            categoryName: "برمجة",
            description: "تعلم تطوير الويب والبرمجة من خلال الدروس والمسارات المنظمة.",
            level: "مبتدئ إلى متقدم",
            type: "تعليمي",
            url: "https://elzero.org/"
        },

        {
            id: "coddy",
            name: "Coddy",
            icon: "🧩",
            category: "programming",
            categoryName: "برمجة",
            description: "تعلم HTML من خلال مسار تفاعلي وتطبيق المفاهيم مباشرة.",
            level: "مبتدئ",
            type: "تفاعلي",
            url: "https://coddy.tech/journeys/html/fundamentals"
        },

        {
            id: "notebooklm",
            name: "Google NotebookLM",
            icon: "🤖",
            category: "tools",
            categoryName: "أدوات تعليمية",
            description: "مساعد ذكاء اصطناعي يساعدك في قراءة المصادر وفهمها وتلخيصها.",
            level: "جميع المستويات",
            type: "ذكاء اصطناعي",
            url: "https://notebooklm.google.com/"
        },

        {
            id: "codechef",
            name: "CodeChef",
            icon: "🏆",
            category: "practice",
            categoryName: "تدريب عملي",
            description: "تمارين ومشاريع تساعدك على تطبيق ما تعلمته في HTML.",
            level: "مبتدئ",
            type: "تطبيق عملي",
            url: "https://www.codechef.com/learn/course/html/HTMLPROJ01/problems/HCPROJPR01"
        },

        {
            id: "uiverse",
            name: "Uiverse",
            icon: "🎨",
            category: "tools",
            categoryName: "التصميم والواجهات",
            description: "مجموعة من مكونات وتصميمات واجهات المستخدم باستخدام CSS.",
            level: "مناسب للمطورين",
            type: "أدوات",
            url: "https://uiverse.io/akshat-patel28/rare-cobra-61"
        },

        {
            id: "hackthebox",
            name: "Hack The Box Academy",
            icon: "🛡️",
            category: "security",
            categoryName: "الأمن السيبراني",
            description: "تعلم أساسيات الأمن السيبراني من خلال مسارات وبيئات تدريبية.",
            level: "مبتدئ إلى متقدم",
            type: "تدريب",
            url: "https://academy.hackthebox.com/app/dashboard"
        },

        {
            id: "skillshop",
            name: "Google Skillshop",
            icon: "📚",
            category: "tools",
            categoryName: "التعلم والشهادات",
            description: "دورات تعليمية وتدريبية على أدوات وخدمات Google.",
            level: "متعدد",
            type: "تعليمي",
            url: "https://skillshop.exceedlms.com/student/collection/724445/path/2620404/activity/2620391"
        },

        {
            id: "bitsnpixels",
            name: "Bits & Pixels",
            icon: "🖌️",
            category: "tools",
            categoryName: "التصميم",
            description: "موقع لاستكشاف محتوى وأفكار مرتبطة بالتصميم الرقمي.",
            level: "متعدد",
            type: "مصدر",
            url: "https://bitsnpixels.io/"
        },

        {
            id: "satr",
            name: "Satr",
            icon: "⭐",
            category: "programming",
            categoryName: "تعلم البرمجة",
            description: "منصة تعليمية عربية للكورسات والمسارات التقنية.",
            level: "مبتدئ إلى متقدم",
            type: "تعليمي",
            url: "https://satr.codes/"
        },

        {
            id: "tryhackme",
            name: "TryHackMe",
            icon: "🔐",
            category: "security",
            categoryName: "الأمن السيبراني",
            description: "تعلم الأمن السيبراني من خلال غرف وتحديات عملية تعليمية.",
            level: "مبتدئ",
            type: "تطبيق عملي",
            url: "https://tryhackme.com/room/offensivesecurityintro?path=presecurity"
        },

        {
            id: "codecademy",
            name: "Codecademy",
            icon: "⚡",
            category: "programming",
            categoryName: "JavaScript",
            description: "تعلم أساسيات JavaScript من خلال الدروس والتمارين التفاعلية.",
            level: "مبتدئ",
            type: "تفاعلي",
            url: "https://www.codecademy.com/courses/introduction-to-javascript/lessons/introduction-to-javascript/exercises/comments"
        },

        {
            id: "scrimba",
            name: "Scrimba",
            icon: "🗄️",
            category: "programming",
            categoryName: "SQL وقواعد البيانات",
            description: "تعلم أساسيات SQL من خلال الدروس التفاعلية.",
            level: "مبتدئ",
            type: "تفاعلي",
            url: "https://scrimba.com/intro-to-sql-c0aviq0aha/~03jn"
        }

    ];


    /* ======================================
       4. RESOURCES DISPLAY AND FILTER
    ====================================== */

    const resourcesGrid = document.getElementById("resourcesGrid");

    const resourceSearch = document.getElementById("resourceSearch");

    const emptyResources = document.getElementById("emptyResources");

    const filterButtons = document.querySelectorAll(".filter-btn");

    let activeCategory = "all";


    function renderResources() {

        if (!resourcesGrid) return;

        const searchText = resourceSearch
            ? resourceSearch.value.trim().toLocaleLowerCase("ar")
            : "";


        const filteredResources = resources.filter(resource => {

            const matchesCategory =
                activeCategory === "all" ||
                resource.category === activeCategory;

            const searchableText = (
                resource.name + " " +
                resource.description + " " +
                resource.categoryName
            ).toLocaleLowerCase("ar");

            const matchesSearch =
                searchableText.includes(searchText);

            return matchesCategory && matchesSearch;

        });


        resourcesGrid.innerHTML = filteredResources.map(resource => `

            <article class="resource-card reveal">

                <div class="resource-top">

                    <div class="resource-icon">
                        ${resource.icon}
                    </div>

                    <div>

                        <h3>${resource.name}</h3>

                        <span class="resource-category">
                            ${resource.categoryName}
                        </span>

                    </div>

                </div>

                <p>${resource.description}</p>

                <div class="resource-meta">

                    <span>${resource.level}</span>
                    <span>${resource.type}</span>

                </div>

                <a
                    class="resource-link"
                    href="${resource.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    زيارة المصدر ↗
                </a>

            </article>

        `).join("");


        if (emptyResources) {
            emptyResources.hidden = filteredResources.length !== 0;
        }

        observeReveals(resourcesGrid);

    }


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.category;

            renderResources();

        });

    });


    if (resourceSearch) {

        resourceSearch.addEventListener("input", renderResources);

    }

    renderResources();



    /* ======================================
       5. YOUTUBE CHANNELS
    ====================================== */

    const channels = [

        {
            name: "Elzero Web School",
            initial: "E",
            type: "برمجة عربية",
            description: "تعلم تطوير الويب والبرمجة من الأساسيات إلى المستويات المتقدمة.",
            url: "https://www.youtube.com/@ElzeroWebSchool"
        },

        {
            name: "Codezilla",
            initial: "C",
            type: "برمجة عربية",
            description: "تبسيط البرمجة والمفاهيم التقنية من خلال المشاريع العملية.",
            url: "https://www.youtube.com/@Codezilla"
        },

        {
            name: "OctuCode",
            initial: "O",
            type: "برمجة عربية",
            description: "شروحات ومحتوى تقني وبرمجي.",
            url: "https://www.youtube.com/@OctuCode"
        },

        {
            name: "Abdelrahman Gamal",
            initial: "A",
            type: "برمجة عربية",
            description: "دورات في البرمجة وتصميم وتطوير المواقع والتطبيقات.",
            url: "https://www.youtube.com/@AbdelrahmanGamal"
        },

        {
            name: "TheNewBaghdad",
            initial: "N",
            type: "برمجة وتقنية عربية",
            description: "تعلم البرمجة وأمن المعلومات والتقنيات المختلفة.",
            url: "https://www.youtube.com/@thenewbaghdad"
        },

        {
            name: "محمد الدسوقي",
            initial: "D",
            type: "برمجة عربية",
            description: "دروس برمجة وعلوم حاسوب.",
            url: "https://www.youtube.com/@DesoukiEgypt"
        },

        {
            name: "IBO Cybersecurity",
            initial: "I",
            type: "أمن سيبراني عربي",
            description: "محتوى تعليمي في مجال الأمن السيبراني.",
            url: "https://www.youtube.com/@ibo_cybersecurity"
        },

        {
            name: "IT Dose",
            initial: "IT",
            type: "تقنية ومعلومات",
            description: "محتوى تعليمي وتقني.",
            url: "https://www.youtube.com/@ITDose22"
        },

        {
            name: "Programming with Mosh",
            initial: "M",
            type: "برمجة إنجليزية",
            description: "دورات برمجية وشروحات تقنية باللغة الإنجليزية.",
            url: "https://www.youtube.com/@programmingwithmosh"
        },

        {
            name: "freeCodeCamp",
            initial: "F",
            type: "برمجة إنجليزية",
            description: "دورات طويلة ومشاريع عملية في لغات وتقنيات متعددة.",
            url: "https://www.youtube.com/@freecodecamp"
        },

        {
            name: "W3Schools",
            initial: "W",
            type: "تعليم تقني إنجليزي",
            description: "شروحات ومراجع في تطوير الويب وتقنياته.",
            url: "https://www.youtube.com/@w3schools"
        },

        {
            name: "Taleek",
            initial: "T",
            type: "تعلم الإنجليزية",
            description: "قناة لتعلم اللغات، مفيدة لتطوير الإنجليزية التقنية.",
            url: "https://www.youtube.com/@Taleek"
        }

    ];


    const channelsGrid = document.getElementById("channelsGrid");


    if (channelsGrid) {

        channelsGrid.innerHTML = channels.map(channel => `

            <article class="channel-card reveal">

                <div class="channel-logo">
                    ${channel.initial}
                </div>

                <h3>${channel.name}</h3>

                <div class="channel-type">
                    ${channel.type}
                </div>

                <p style="
                    font-size:11px;
                    color:var(--muted);
                    min-height:55px;
                    margin-bottom:14px;
                ">
                    ${channel.description}
                </p>

                <a
                    class="channel-link"
                    href="${channel.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    زيارة القناة ↗
                </a>

            </article>

        `).join("");

        observeReveals(channelsGrid);

    }



    /* ======================================
       6. CAREER DISCOVERY QUIZ
    ====================================== */

    const questions = [

        {
            question: "ما أكثر شيء يجذب اهتمامك في عالم التقنية؟",

            options: [

                {
                    text: "تصميم وبناء المواقع والتطبيقات.",
                    scores: { frontend: 2, uiux: 1 }
                },

                {
                    text: "بناء الأنظمة والبرامج وحل المشكلات البرمجية.",
                    scores: { backend: 2, testing: 1 }
                },

                {
                    text: "حماية الأنظمة واكتشاف الثغرات.",
                    scores: { cybersecurity: 2, networking: 1 }
                },

                {
                    text: "تحليل البيانات والتعامل مع الأرقام.",
                    scores: { data: 3 }
                }

            ]
        },

        {
            question: "عندما تواجه مشكلة تقنية، ماذا تحب أن تفعل؟",

            options: [

                {
                    text: "أبحث في الكود وأحاول معرفة سبب الخطأ.",
                    scores: { backend: 2, frontend: 1, testing: 1 }
                },

                {
                    text: "أبحث عن نقاط الضعف والمخاطر.",
                    scores: { cybersecurity: 3 }
                },

                {
                    text: "أفحص الجهاز أو الشبكة وأحاول إصلاحها.",
                    scores: { networking: 2, itsupport: 2 }
                },

                {
                    text: "أحلل المعلومات وأبحث عن الأنماط.",
                    scores: { data: 3 }
                }

            ]
        },

        {
            question: "أي نوع من الأعمال تفضل؟",

            options: [

                {
                    text: "عمل بصري وإبداعي وتنسيق للواجهات.",
                    scores: { uiux: 3, frontend: 1 }
                },

                {
                    text: "كتابة الأكواد وبناء أنظمة تعمل من الخلف.",
                    scores: { backend: 3 }
                },

                {
                    text: "التحقيق والبحث واكتشاف المشكلات الأمنية.",
                    scores: { cybersecurity: 3, testing: 1 }
                },

                {
                    text: "إدارة الأجهزة والشبكات ومساعدة المستخدمين.",
                    scores: { networking: 1, itsupport: 3 }
                }

            ]
        },

        {
            question: "كيف تنظر إلى تعلم البرمجة؟",

            options: [

                {
                    text: "أحب كتابة الأكواد وبناء المشاريع.",
                    scores: { frontend: 2, backend: 2 }
                },

                {
                    text: "مهتم بها وأرغب في استخدامها حسب الحاجة.",
                    scores: { testing: 2, cybersecurity: 1, data: 1 }
                },

                {
                    text: "أفضل العمل مع الأنظمة والأجهزة والشبكات.",
                    scores: { networking: 2, itsupport: 2 }
                },

                {
                    text: "أفضل التصميم وتجربة المستخدم.",
                    scores: { uiux: 3 }
                }

            ]
        },

        {
            question: "أي موضوع ترغب في استكشافه أكثر؟",

            options: [

                {
                    text: "HTML وCSS وJavaScript.",
                    scores: { frontend: 3 }
                },

                {
                    text: "Python وDatabases وAPIs.",
                    scores: { backend: 3, data: 1 }
                },

                {
                    text: "Linux وأمن المعلومات والاختراق الأخلاقي.",
                    scores: { cybersecurity: 3, networking: 1 }
                },

                {
                    text: "اختبار البرامج واكتشاف الأخطاء.",
                    scores: { testing: 3 }
                }

            ]
        },

        {
            question: "أي الأدوات التالية تثير اهتمامك أكثر؟",

            options: [

                {
                    text: "أدوات تطوير المواقع والمتصفح.",
                    scores: { frontend: 2, testing: 1 }
                },

                {
                    text: "Linux وTerminal وأدوات الشبكات.",
                    scores: { cybersecurity: 2, networking: 2 }
                },

                {
                    text: "Excel وSQL وأدوات تحليل البيانات.",
                    scores: { data: 3 }
                },

                {
                    text: "أدوات التصميم والنماذج المرئية.",
                    scores: { uiux: 3 }
                }

            ]
        },

        {
            question: "أي تحدٍ يبدو ممتعاً بالنسبة لك؟",

            options: [

                {
                    text: "بناء موقع أو تطبيق من الصفر.",
                    scores: { frontend: 2, backend: 2 }
                },

                {
                    text: "اكتشاف ثغرة ومعرفة كيفية إصلاحها.",
                    scores: { cybersecurity: 3 }
                },

                {
                    text: "حل مشكلة اتصال أو عطل في شبكة.",
                    scores: { networking: 2, itsupport: 2 }
                },

                {
                    text: "استخراج نتيجة مفيدة من كمية كبيرة من البيانات.",
                    scores: { data: 3 }
                }

            ]
        },

        {
            question: "ما نوع النتيجة التي تشعرك بالإنجاز؟",

            options: [

                {
                    text: "واجهة جميلة يستخدمها الناس.",
                    scores: { frontend: 2, uiux: 2 }
                },

                {
                    text: "نظام أو خدمة تعمل بكفاءة.",
                    scores: { backend: 3 }
                },

                {
                    text: "نظام آمن وخالٍ من المشكلات الأمنية قدر الإمكان.",
                    scores: { cybersecurity: 2, networking: 1, testing: 1 }
                },

                {
                    text: "تقرير وتحليل يقدم معلومات مفيدة.",
                    scores: { data: 3 }
                }

            ]
        },

        {
            question: "كيف تحب أن تتعلم المهارات الجديدة؟",

            options: [

                {
                    text: "بناء مشاريع وتجربة الأكواد.",
                    scores: { frontend: 2, backend: 2 }
                },

                {
                    text: "مختبرات وتجارب عملية لمحاكاة المشكلات.",
                    scores: { cybersecurity: 2, networking: 1 }
                },

                {
                    text: "تمارين تحليل واختبارات ومراجعة النتائج.",
                    scores: { data: 2, testing: 2 }
                },

                {
                    text: "رسم وتصميم نماذج وتجربة الواجهات.",
                    scores: { uiux: 3 }
                }

            ]
        },

        {
            question: "أي بيئة عمل تتخيل أنك ستستمتع بها أكثر؟",

            options: [

                {
                    text: "فريق تطوير مواقع وتطبيقات.",
                    scores: { frontend: 2, backend: 2 }
                },

                {
                    text: "فريق أمن معلومات ومراقبة وحماية.",
                    scores: { cybersecurity: 3 }
                },

                {
                    text: "إدارة البنية التحتية والشبكات والدعم التقني.",
                    scores: { networking: 2, itsupport: 2 }
                },

                {
                    text: "فريق تحليل بيانات أو اختبار جودة البرامج.",
                    scores: { data: 2, testing: 2 }
                }

            ]
        }

    ];


    let currentQuestion = 0;

    let quizAnswers = Array(questions.length).fill(null);


    const startQuiz = document.getElementById("startQuiz");

    const quizApp = document.getElementById("quizApp");

    const quizContent = document.getElementById("quizContent");

    const quizResult = document.getElementById("quizResult");

    const nextQuestion = document.getElementById("nextQuestion");

    const prevQuestion = document.getElementById("prevQuestion");

    const closeQuiz = document.getElementById("closeQuiz");

    const questionNumber = document.getElementById("questionNumber");

    const progressPercent = document.getElementById("progressPercent");

    const progressFill = document.getElementById("progressFill");

    const quizActions = document.querySelector(".quiz-actions");

    const quizProgress = document.querySelector(".quiz-progress");


    function renderQuestion() {

        const question = questions[currentQuestion];

        const progress = Math.round(
            ((currentQuestion + 1) / questions.length) * 100
        );


        questionNumber.textContent =
            `السؤال ${currentQuestion + 1} من ${questions.length}`;

        progressPercent.textContent = `${progress}%`;

        progressFill.style.width = `${progress}%`;


        quizContent.innerHTML = `

            <h3 class="quiz-question">
                ${question.question}
            </h3>

            <div class="quiz-options">

                ${question.options.map((option, index) => `

                    <button
                        type="button"
                        class="quiz-option ${
                            quizAnswers[currentQuestion] === index
                                ? "selected"
                                : ""
                        }"
                        data-option-index="${index}"
                    >
                        ${String.fromCharCode(0x0661 + index)}.
                        ${option.text}
                    </button>

                `).join("")}

            </div>

        `;


        prevQuestion.disabled = currentQuestion === 0;

        nextQuestion.disabled =
            quizAnswers[currentQuestion] === null;

        nextQuestion.textContent =
            currentQuestion === questions.length - 1
                ? "عرض النتيجة ✦"
                : "التالي ←";

    }


    if (quizContent) {

        quizContent.addEventListener("click", event => {

            const optionButton = event.target.closest("[data-option-index]");

            if (!optionButton) return;

            const selectedIndex = Number(
                optionButton.dataset.optionIndex
            );

            quizAnswers[currentQuestion] = selectedIndex;

            renderQuestion();

        });

    }


    function startQuizFunction() {

        currentQuestion = 0;

        quizAnswers = Array(questions.length).fill(null);

        quizApp.hidden = false;

        quizContent.hidden = false;

        quizResult.hidden = true;

        quizActions.hidden = false;

        quizProgress.hidden = false;

        renderQuestion();

        quizApp.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    if (startQuiz) {

        startQuiz.addEventListener("click", startQuizFunction);

    }


    if (closeQuiz) {

        closeQuiz.addEventListener("click", () => {

            quizApp.hidden = true;

        });

    }


    if (prevQuestion) {

        prevQuestion.addEventListener("click", () => {

            if (currentQuestion > 0) {

                currentQuestion--;

                renderQuestion();

            }

        });

    }


    function calculateResults() {

        const scores = {};

        roadmaps.forEach(path => {
            scores[path.id] = 0;
        });


        questions.forEach((question, index) => {

            const selectedIndex = quizAnswers[index];

            if (selectedIndex === null) return;

            const selectedOption =
                question.options[selectedIndex];

            Object.entries(selectedOption.scores).forEach(
                ([pathId, points]) => {

                    scores[pathId] += points;

                }
            );

        });


        return Object.entries(scores)
            .sort((a, b) => b[1] - a[1])
            .map(([pathId, score]) => ({
                path: roadmaps.find(item => item.id === pathId),
                score
            }));

    }


    function displayResults() {

        const results = calculateResults();

        const mainResult = results[0];

        const topResults = results.slice(0, 3);


        quizContent.hidden = true;

        quizActions.hidden = true;

        quizProgress.hidden = true;

        quizResult.hidden = false;


        quizResult.innerHTML = `

            <div class="quiz-result">

                <span class="section-label">
                    YOUR RECOMMENDED PATH
                </span>

                <h3>
                    ${mainResult.path.icon}
                    ${mainResult.path.title}
                </h3>

                <p>
                    ${mainResult.path.description}
                </p>

                <p style="color:var(--gold-light);">
                    ${mainResult.path.summary}
                </p>

                <h3 style="font-size:17px;margin-top:25px;">
                    مسارات أخرى قريبة من اهتماماتك
                </h3>

                ${topResults.slice(1).map((item, index) => `

                    <div class="quiz-result-item">

                        <strong>
                            ${index + 2}. ${item.path.title}
                        </strong>

                        <p>${item.path.short}</p>

                    </div>

                `).join("")}

                <p style="font-size:11px;color:var(--muted);">
                    هذه النتيجة إرشادية وتعتمد على إجاباتك،
                    وليست حكماً نهائياً على قدراتك أو مستقبلك المهني.
                </p>

                <div style="
                    display:flex;
                    flex-wrap:wrap;
                    gap:12px;
                    margin-top:25px;
                ">

                    <button
                        type="button"
                        class="btn btn-gold"
                        data-open-roadmap="${mainResult.path.id}"
                    >
                        استكشف المسار ←
                    </button>

                    <button
                        type="button"
                        class="btn btn-outline"
                        id="restartQuiz"
                    >
                        أعد الاختبار
                    </button>

                </div>

            </div>

        `;


        quizResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    if (nextQuestion) {

        nextQuestion.addEventListener("click", () => {

            if (quizAnswers[currentQuestion] === null) return;


            if (currentQuestion < questions.length - 1) {

                currentQuestion++;

                renderQuestion();

            } else {

                displayResults();

            }

        });

    }


    if (quizResult) {

        quizResult.addEventListener("click", event => {

            if (event.target.closest("#restartQuiz")) {

                startQuizFunction();

                return;

            }


            const roadmapButton =
                event.target.closest("[data-open-roadmap]");

            if (roadmapButton) {

                const pathId = roadmapButton.dataset.openRoadmap;

                quizApp.hidden = true;

                openRoadmap(pathId);

            }

        });

    }



    /* ======================================
       7. MOBILE NAVIGATION
    ====================================== */

    const menuToggle = document.getElementById("menuToggle");

    const navbar = document.getElementById("navbar");


    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navbar.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });


        navbar.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navbar.classList.remove("open");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }



    /* ======================================
       8. BACK TO TOP
    ====================================== */

    const backToTop = document.getElementById("backToTop");


    window.addEventListener("scroll", () => {

        if (backToTop) {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );

        }


        const sections = document.querySelectorAll(
            "main section[id]"
        );

        let currentSection = "home";

        sections.forEach(section => {

            if (window.scrollY >= section.offsetTop - 180) {

                currentSection = section.id;

            }

        });


        document.querySelectorAll(".nav-link").forEach(link => {

            const active =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", active);

        });

    });


    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }



    /* ======================================
       9. SCROLL REVEAL ANIMATION
    ====================================== */

   


    if ("IntersectionObserver" in window) {

        revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

    }


    function observeReveals(root = document) {

        const elements = root.querySelectorAll(
            ".section-heading, .feature-card, .roadmap-card, " +
            ".resource-card, .channel-card, " +
            ".university-container, .community-container, .discover-container"
        );


        elements.forEach(element => {

            if (element.dataset.revealInitialized) return;

            element.dataset.revealInitialized = "true";

            element.classList.add("reveal");


            if (revealObserver) {

                revealObserver.observe(element);

            } else {

                element.classList.add("visible");

            }

        });

    }


    observeReveals();



    /* ======================================
       10. EXTERNAL LINKS SAFETY
    ====================================== */

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.rel = "noopener noreferrer";

    });


    /* ======================================
       11. FINISHED
    ====================================== */

    console.log(
        "IT Sudan loaded successfully 🚀"
    );

});
