(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push(["chunks/[root-of-the-server]__1khhinod-p-9j._.js",
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[project]/app/api/wrapped/route.js [app-edge-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.react-server.js [app-edge-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$og$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/og.js [app-edge-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$og$2f$image$2d$response$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/og/image-response.js [app-edge-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$github$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/github.js [app-edge-route] (ecmascript)");
;
;
;
;
const runtime = "edge";
const languageColors = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Java: "#b07219",
    HTML: "#e34c26",
    CSS: "#663399",
    Go: "#00ADD8",
    Rust: "#dea584",
    PHP: "#4F5D95",
    Ruby: "#701516",
    C: "#555555",
    "C++": "#f34b7d",
    "C#": "#178600",
    Swift: "#F05138",
    Kotlin: "#A97BFF",
    Dart: "#00B4AB",
    Shell: "#89e051"
};
function getLanguageColor(name) {
    return languageColors[name] || "#7ee787";
}
function percent(value, total) {
    if (!total) return "0%";
    return `${Math.round(value / total * 100)}%`;
}
function compact(n) {
    return Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(n || 0);
}
function getDeveloperPersonality(totals, topLanguage) {
    if (totals.longestStreak > 60) return {
        tag: "Unstoppable Force",
        quote: "Ship every day. Don't break the streak."
    };
    if (totals.commits > 3000) return {
        tag: "Commit Machine",
        quote: "Machine-like precision. Unstoppable velocity."
    };
    if (totals.pullRequests > 150) return {
        tag: "Collaboration Master",
        quote: "A master of teamwork and shipping features."
    };
    if (totals.stars > 100) return {
        tag: "Open Source Champion",
        quote: "Building things that people actually love."
    };
    if (totals.reviews > 200) return {
        tag: "Guardian Of Code",
        quote: "Protecting the main branch one review at a time."
    };
    if (totals.activeDays > 280) return {
        tag: "Perpetual Builder",
        quote: "Consistency is key. Code is a second language."
    };
    if (totals.contributions > 1500) return {
        tag: "Powerhouse Shipper",
        quote: "Incredible productivity and consistent impact."
    };
    if (topLanguage && topLanguage !== "Code") return {
        tag: `${topLanguage} Specialist`,
        quote: `Crafting elegant solutions primarily in ${topLanguage}.`
    };
    return {
        tag: "Consistent Shipper",
        quote: "Building clean code. Solving real problems."
    };
}
function cleanYears(value, fallbackYear) {
    const currentYear = new Date().getFullYear();
    const allowedYears = new Set(Array.from({
        length: 6
    }, (_, i)=>currentYear - i));
    const raw = (value || fallbackYear || String(currentYear)).split(",").map((s1)=>Number(s1.trim())).filter((y)=>allowedYears.has(y));
    const unique = [
        ...new Set(raw)
    ];
    return unique.length ? unique.sort((a, b)=>b - a) : [
        currentYear
    ];
}
function formatYearsLabel(years) {
    const sorted = [
        ...years
    ].sort((a, b)=>a - b);
    const contigous = sorted.every((y, i)=>i === 0 || y === sorted[i - 1] + 1);
    if (sorted.length === 1) return String(sorted[0]);
    if (contigous) return `${sorted[0]}-${sorted[sorted.length - 1]}`;
    return sorted.join(", ");
}
function buildWrapped(results, years) {
    const base = result.length === 1 ? results[0] : results[0];
    const langusgeTotals = {};
    for (const r of results){
        for (const lang of r.languages){
            langusgeTotals[lang.name] = (langusgeTotals[lang.name] || 0) + lang.count;
        }
    }
    const languages = Object.entries(languageTotals).sort((a, b)=>b[1] - a[1]).slice(0, 4).map(({ name, count })=>({
            name,
            count
        }));
    const keys = [
        "contributions",
        "commits",
        "pullRequests",
        "reviews",
        "repoCount",
        "stars",
        "activeDays"
    ];
    const totals = results.reduce((sum, r)=>{
        for (const key of keys)sum[k] = (sum[k] || 0) + r[k];
        sum.longestStreak = Math.max(sum.longestStreak || 0, r.longestStreak);
        return sum;
    }, {});
    const personality = getDeveloperPersonality(totals, languages[0]?.name || base.topLanguage);
    return {
        ...base,
        ...totals,
        year: formatYearsLabel(years),
        topLanguage: languages[0]?.name || base.topLanguage || "Code",
        languages,
        tag: personality.tag,
        quote: personality.quote,
        display: {
            contributions: compact(totals.contributions),
            commits: compact(totals.commits),
            prs: compact(totals.pullRequests),
            reviews: compact(totals.reviews),
            repos: compact(totals.repoCount),
            stars: compact(totals.stars),
            activeDays: compact(totals.activeDays),
            streak: `${totals.longestStreak}d`
        }
    };
}
const statCardDefs = [
    [
        "Contributions",
        "contributions",
        "#3fb950",
        (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ...s.svgBase,
                stroke: c,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    points: "22 12 18 12 15 21 9 3 6 12 2 12"
                }, void 0, false, {
                    fileName: "[project]/app/api/wrapped/route.js",
                    lineNumber: 181,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 180,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
    ],
    [
        "Commits",
        "commits",
        "#58a6ff",
        (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ...s.svgBase,
                stroke: c,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "3"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 191,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "3",
                        y1: "12",
                        x2: "9",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 192,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "15",
                        y1: "12",
                        x2: "21",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 193,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 190,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
    ],
    [
        "PRs",
        "prs",
        "#bc8cff",
        (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ...s.svgBase,
                stroke: c,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "18",
                        cy: "18",
                        r: "3"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 203,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "6",
                        cy: "6",
                        r: "3"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 204,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M13 6h3a2 2 0 0 1 2 2v7"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 205,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "6",
                        y1: "9",
                        x2: "6",
                        y2: "21"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 206,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 202,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
    ],
    [
        "Best streak",
        "streak",
        "#f2cc60",
        (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ...s.svgBase,
                stroke: c,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
                }, void 0, false, {
                    fileName: "[project]/app/api/wrapped/route.js",
                    lineNumber: 216,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 215,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
    ],
    [
        "Reviews",
        "reviews",
        "#ff7b72",
        (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ...s.svgBase,
                stroke: c,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                }, void 0, false, {
                    fileName: "[project]/app/api/wrapped/route.js",
                    lineNumber: 226,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 225,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
    ],
    [
        "Stars",
        "stars",
        "#ffa657",
        (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                ...s.svgBase,
                stroke: c,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                    points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                }, void 0, false, {
                    fileName: "[project]/app/api/wrapped/route.js",
                    lineNumber: 236,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 235,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
    ]
];
async function GET(request) {
    const params = new URL(request.url).searchParams;
    const username = params.get("user") || "octocat";
    const currentYear = new Date().getFullYear();
    const years = cleanYears(params.get("years"), params.get("year"));
    let data;
    try {
        const yearlyData = await Promise.all(years.map((y)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$github$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["getWrapped"])(username, y)));
        data = buildWrapped(yearlyData, years);
    } catch (error) {
        return Response.json({
            errors: error.message
        }, {
            status: 400
        });
    }
    const languages = data.languages.length ? data.languages : [
        {
            name: "Code",
            count: 1
        }
    ];
    const totalLangCount = languages.reduce((s1, l)=>s1 + l.count, 0) || 1;
    const featured = languages.slice(0, 4);
    const cells = Array.from({
        length: 98
    }, ()=>{
        const r = Math.random();
        if (r < 0.3) return s.shades[0];
        if (r < 0.52) return s.shades[1];
        if (r < 0.72) return s.shades[2];
        if (r < 0.9) return s.shades[3];
        return s.shades[4];
    });
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$og$2f$image$2d$response$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["ImageResponse"](/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: s.container,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: s.gradientOverlay
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 275,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: s.glassBorder
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 276,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: s.heatmapContainer,
                children: cells.map((color, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            ...s.heatmapCell,
                            background: color
                        }
                    }, i, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 279,
                        columnNumber: 21
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 277,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: s.mainContent,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: s.header,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.avatarContainer,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: data.avatar,
                                        width: 120,
                                        height: 120,
                                        style: s.avatar
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 285,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.nameDetails,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.usernameYear,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: `@${data.login}`
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 293,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: s.separator,
                                                        children: "-"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 294,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: data.year
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 295,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 292,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.fullName,
                                                children: data.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 297,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.quote,
                                                children: data.quote
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 298,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 291,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 284,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.badge,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: s.badgeDot
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 303,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "GitWrapped"
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 304,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 302,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 283,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: s.statsRow,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.personalityCard,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.personalityCardContent,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.personalityLabel,
                                                children: "DEVELOPER PERSONALITY"
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 311,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.personalityTag,
                                                children: data.tag
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 312,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 310,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.personalityStatsRow,
                                        children: [
                                            [
                                                "Active days",
                                                data.display.activeDays
                                            ],
                                            [
                                                "Repos",
                                                data.display.repos
                                            ]
                                        ].map(([label, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.personalityStatItem,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: s.statLabel,
                                                        children: label
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 320,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: s.statValue,
                                                        children: value
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 321,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, label, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 319,
                                                columnNumber: 33
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 314,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 309,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.tilesContainer,
                                children: statCardDefs.map(([label, key, color, renderIcon])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            ...s.tileBase,
                                            boxShadow: `0 12px 35px rgba(0,0,0,.35), 0 0 30px ${color}18, inset 0 1px 0 rgba(255,255,255,08)`
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.tileHeader,
                                                children: [
                                                    renderIcon(color),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: label
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 338,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 336,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.tileValue,
                                                children: data.display[key]
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 340,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, label, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 329,
                                        columnNumber: 29
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 327,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 308,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: s.footer,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.languagesContainer,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.languagesHeader,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.languagesTitle,
                                                children: "Top languages"
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 349,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.languagesTotal,
                                                children: `${data.contributions.toLocaleString("en")} total contributions`
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 350,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 348,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.progressBar,
                                        children: featured.map((lang)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    width: `${Math.max(8, lang.count / totalLangCount * 100)}%`,
                                                    background: getLanguageColor(lang.name)
                                                }
                                            }, lang.name, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 356,
                                                columnNumber: 33
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 354,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.languagesList,
                                        children: featured.map((lang)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.languageItem,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            width: 10,
                                                            height: 10,
                                                            borderRadius: 999,
                                                            background: getLanguageColor(lang.name)
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 369,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: lang.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 378,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: s.languagePercent,
                                                        children: percent(lang.count, totalLangCount)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 379,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, lang.name, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 368,
                                                columnNumber: 33
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 366,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 347,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.footerRight,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.footerRightTitle,
                                        children: `GitHub Wrapped ${data.year}`
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 388,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.footerRightSubtitle,
                                        children: "Made with gitwrapp. Build by- Hexagon Digital Services"
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 391,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 387,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 346,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 282,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/api/wrapped/route.js",
        lineNumber: 274,
        columnNumber: 9
    }, this), {
        width: 1200,
        height: 720
    });
}
}),
"[project]/app/lib/github.js [app-edge-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getWrapped",
    ()=>getWrapped
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$personality$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/personality.js [app-edge-route] (ecmascript)");
;
const currentYear = new Date().getFullYear();
function cleanUser(username) {
    return username.replace(/[^a-zA-Z0-9-]/g, "").slice(0, 39);
}
function cleanYear(value) {
    const year = Number(value) || currentYear;
    return Math.min(currentYear, Math.max(2008, year));
}
function compact(n) {
    return Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(n || 0);
}
async function graphql(query, variables) {
    if (!process.env.GITHUB_TOKEN) throw new Error("Add GITHUB_TOKEN to load full-year GitHub analytics");
    const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            "Content-Type": "application/json",
            "User-Agent": "dev-wrapped"
        },
        body: JSON.stringify({
            query,
            variables
        }),
        next: {
            revalidate: 60 * 60
        }
    });
    const json = await res.json();
    if (!res.ok || json.errors) throw new Error(json.errors?.[0]?.message || "GitHub API limit hit");
    return json.data;
}
function streaks(days) {
    let best = 0;
    let current = 0;
    let activeDays = 0;
    let busiest = {
        date: "",
        count: 0
    };
    for (const day of days){
        if (day.contributionCount > 0) {
            current += 1;
            activeDays += 1;
        } else {
            current = 0;
        }
        if (day.contributionCount > busiest.count) busiest = {
            date: day.date,
            count: day.contributionCount
        };
        best = Math.max(best, current);
    }
    return {
        activeDays,
        busiest,
        longestStreak: best
    };
}
function languageStats(repos) {
    const totals = {};
    for (const item of repos){
        const language = item.repository.primaryLanguage?.name || "Other";
        totals[language] = (totals[language] || 0) + item.contributions.totalCount;
    }
    return Object.entries(totals).sort((a, b)=>b[1] - a[1]).slice(0, 4).map(([name, count])=>({
            name,
            count
        }));
}
const query = `
  query DevWrapped($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      login
      name
      avatarUrl
      followers { totalCount }
      repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, orderBy: { field: UPDATED_AT, direction: DESC }) {
        totalCount
        nodes {
          isFork
          stargazerCount
          createdAt
        }
      }
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalIssueContributions
        totalPullRequestContributions
        totalPullRequestReviewContributions
        totalRepositoryContributions
        restrictedContributionsCount
        commitContributionsByRepository(maxRepositories: 25) {
          contributions { totalCount }
          repository {
            nameWithOwner
            stargazerCount
            primaryLanguage { name }
          }
        }
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;
async function getWrapped(username, requestedYear) {
    const login = cleanUser(username);
    const year = cleanYear(requestedYear);
    if (!login) throw new Error("Enter a GitHub username");
    const from = `${year}-01-01T00:00:00Z`;
    const to = `${year}-12-31T23:59:59Z`;
    const data = await graphql(query, {
        login,
        from,
        to
    });
    if (!data.user) throw new Error("GitHub user not found");
    const user = data.user;
    const collection = user.contributionsCollection;
    const ownedRepos = user.repositories.nodes.filter((repo)=>!repo.isFork);
    const days = collection.contributionCalendar.weeks.flatMap((week)=>week.contributionDays);
    const languages = languageStats(collection.commitContributionsByRepository);
    const yearlyRepos = ownedRepos.filter((repo)=>repo.createdAt.startsWith(`${year}-`)).length;
    const { activeDays, busiest, longestStreak } = streaks(days);
    const stats = {
        year,
        login: user.login,
        name: user.name || user.login,
        avatar: user.avatarUrl,
        followers: user.followers.totalCount,
        commits: collection.totalCommitContributions,
        pullRequests: collection.totalPullRequestContributions,
        reviews: collection.totalPullRequestReviewContributions,
        issues: collection.totalIssueContributions,
        contributions: collection.contributionCalendar.totalContributions,
        repoCount: collection.totalRepositoryContributions || yearlyRepos,
        stars: collection.commitContributionsByRepository.reduce((sum, item)=>sum + item.repository.stargazerCount, 0),
        activeDays,
        busiestDay: busiest.date,
        busiestCount: busiest.count,
        longestStreak,
        privateCount: collection.restrictedContributionsCount,
        topLanguage: languages[0]?.name || "Code",
        languageCount: languages.length,
        languages
    };
    return {
        ...stats,
        tag: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$personality$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["personalityTag"])(stats),
        display: {
            contributions: compact(stats.contributions),
            commits: compact(stats.commits),
            prs: compact(stats.pullRequests),
            reviews: compact(stats.reviews),
            repos: compact(stats.repoCount),
            stars: compact(stats.stars),
            activeDays: compact(stats.activeDays),
            streak: `${stats.longestStreak}d`
        }
    };
}
}),
"[project]/app/lib/personality.js [app-edge-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "personalityTag",
    ()=>personalityTag
]);
function personalityTag(stats) {
    const top = stats.topLanguage || "code";
    if (stats.longestStreak >= 14) return `relentless ${top} shipper with calendar discipline`;
    if (stats.commits >= 500) return `high-output ${top} engine with main-character commit energy`;
    if (stats.repoCount >= 25) return `curious builder collecting side quests in ${top}`;
    if (stats.languageCount >= 6) return `polyglot debugger who speaks fluent ${top}`;
    if (stats.stars >= 50) return `tasteful ${top} maker with repo shelf appeal`;
    return `quietly consistent ${top} crafter with clean-room focus`;
}
}),
"[turbopack-wasm]/edge/loadWasm.ts [app-edge-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "compileModule",
    ()=>compileModule,
    "instantiate",
    ()=>instantiate
]);
// Bundled WebAssembly helper for the edge runtime. Loaded on demand by the
// generated wasm loader instead of living in the default runtime.
//
// In edge runtimes wasm can't be fetched dynamically; it's provided ahead of
// time via the `edgeModule` thunk that the loader passes in. This helper is fully
// self-contained — it needs nothing from the runtime.
function loadEdgeWasm(chunkPath, edgeModule) {
    let module;
    try {
        module = edgeModule();
    } catch (_e) {}
    if (!module) {
        throw new Error(`dynamically loading WebAssembly is not supported in this runtime as global was not injected for chunk '${chunkPath}'`);
    }
    return module;
}
async function instantiate(chunkPath, imports, edgeModule) {
    const module = loadEdgeWasm(chunkPath, edgeModule);
    // inconsistent with the `node` and `dom` runtimes
    // we return the wrong object here. we return `instance`
    // here but the other runtimes return `instance.exports`
    return await WebAssembly.instantiate(module, imports);
}
async function compileModule(chunkPath, edgeModule) {
    return loadEdgeWasm(chunkPath, edgeModule);
}
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__1khhinod-p-9j._.js.map