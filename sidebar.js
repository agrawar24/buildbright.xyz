


(function () {
    "use strict";

    function initializeSidebar() {

        if (document.querySelector(".bb-dashboard-sidebar")) {
            document.body.classList.add("bb-has-sidebar");
            return;
        }

        const currentPage =
            window.location.pathname.split("/").pop() || "index.html";

        const menuItems = [
            {
                name: "Dashboard",
                href: "index.html",
                pages: ["index.html"],
                icon: '<path d="M3 10l9-7 9 7v11h-6v-7H9v7H3Z"/>'
            },
            {
                name: "My Courses",
                href: "courses.html",
                pages: ["courses.html", "course.html", "lesson.html"],
                icon: '<path d="M12 5v16M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2Z"/>'
            },
            {
                name: "Roadmaps",
                href: "jee.html",
                pages: [
                    "jee.html",
                    "jee-subject.html",
                    "jee-chapter.html",
                    "jee-lesson.html"
                ],
                icon: '<circle cx="5" cy="5" r="3"/><circle cx="19" cy="10" r="3"/><circle cx="5" cy="19" r="3"/><path d="M8 6l8 3M16 12l-8 5M5 8v8"/>'
            },
            {
                name: "Practice",
                href: "jee-questions.html",
                pages: ["jee-practice.html", "jee-questions.html"],
                icon: '<path d="M4 16L16 4l4 4L8 20l-5 1Z"/><path d="M13 7l4 4"/>'
            },
            {
                name: "Mock Tests",
                href: "jee-subject.html?subject=mathematics",
                pages: ["jee-test.html"],
                icon: '<rect x="4" y="5" width="16" height="16" rx="2"/><rect x="8" y="2" width="8" height="5" rx="1"/><path d="M8 14l3 3 5-6"/>'
            },
            {
                name: "Performance",
                href: "jee-progress.html",
                pages: ["jee-progress.html"],
                icon: '<path d="M4 21v-6M12 21V9M20 21V3"/>'
            },
            {
                name: "Bookmarks",
                href: null,
                pages: [],
                icon: '<path d="M5 3h14v18l-7-5-7 5Z"/>'
            },
            {
                name: "Settings",
                href: null,
                pages: [],
                icon: '<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'
            }
        ];

        const menuHTML = menuItems.map(item => {

            const active = item.pages.includes(currentPage);

            const content = `
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    ${item.icon}
                </svg>
                <span>${item.name}</span>
            `;

            if (!item.href) {
                return `
                    <span class="bb-sidebar-link bb-sidebar-unavailable"
                        aria-disabled="true">
                        ${content}
                    </span>
                `;
            }

            return `
                <a href="${item.href}"
                    class="bb-sidebar-link${active ? " active" : ""}"
                    aria-label="${item.name}"
                    ${active ? 'aria-current="page"' : ""}>
                    ${content}
                </a>
            `;

        }).join("");

        const sidebar = document.createElement("aside");

        sidebar.className = "bb-dashboard-sidebar";

        sidebar.innerHTML = `
            <a href="index.html" class="bb-sidebar-brand"
                aria-label="BuildBright home">

                <svg viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true">

                    <path d="M2 9l10-5 10 5-10 5L2 9Z"/>
                    <path d="M6 11v6c4 3 8 3 12 0v-6"/>
                    <path d="M22 9v7"/>

                </svg>

                <span>Build<span>Bright</span></span>

            </a>

            <nav class="bb-sidebar-menu"
                aria-label="Dashboard navigation">

                ${menuHTML}

            </nav>

            <div class="bb-sidebar-goal">

                <div class="bb-goal-icon">

                    <svg viewBox="0 0 24 24"
                        aria-hidden="true">

                        <circle cx="11" cy="13" r="9"/>
                        <circle cx="11" cy="13" r="5"/>
                        <path d="M11 13L22 2M17 2h5v5"/>

                    </svg>

                </div>

                <h3>Daily Study Goal</h3>

                <p>Build your learning habit.</p>

                <div class="bb-goal-track">
                    <span></span>
                </div>

                <div class="bb-goal-caption">
                    Progress tracking coming soon
                </div>

            </div>
        `;

        document.body.prepend(sidebar);
        document.body.classList.add("bb-has-sidebar");

    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeSidebar
        );
    } else {
        initializeSidebar();
    }

})();