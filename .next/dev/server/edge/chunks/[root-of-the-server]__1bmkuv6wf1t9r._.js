(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push(["chunks/[root-of-the-server]__1bmkuv6wf1t9r._.js",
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
var __TURBOPACK__imported__module__$5b$project$5d2f$public$2f$dummyStyles$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/public/dummyStyles.js [app-edge-route] (ecmascript)");
;
;
;
;
const runtime = "edge";
const s = __TURBOPACK__imported__module__$5b$project$5d2f$public$2f$dummyStyles$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["ogStyles"];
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
    const raw = (value || fallbackYear || String(currentYear)).split(",").map((s)=>Number(s.trim())).filter((y)=>allowedYears.has(y));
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
    const base = results[0];
    const languageTotals = {};
    for (const r of results){
        for (const lang of r.languages){
            languageTotals[lang.name] = (languageTotals[lang.name] || 0) + lang.count;
        }
    }
    const languages = Object.entries(languageTotals).sort((a, b)=>b[1] - a[1]).slice(0, 4).map(([name, count])=>({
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
        for (const k of keys)sum[k] = (sum[k] || 0) + r[k];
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
                    lineNumber: 180,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 179,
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
                        lineNumber: 190,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "3",
                        y1: "12",
                        x2: "9",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 191,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "15",
                        y1: "12",
                        x2: "21",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 192,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 189,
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
                        lineNumber: 202,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "6",
                        cy: "6",
                        r: "3"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 203,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M13 6h3a2 2 0 0 1 2 2v7"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 204,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "6",
                        y1: "9",
                        x2: "6",
                        y2: "21"
                    }, void 0, false, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 205,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 201,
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
                    lineNumber: 215,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 214,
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
                    lineNumber: 225,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 224,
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
                    lineNumber: 235,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 234,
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
    const totalLangCount = languages.reduce((s, l)=>s + l.count, 0) || 1;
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
                lineNumber: 274,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: s.glassBorder
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 275,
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
                        lineNumber: 278,
                        columnNumber: 21
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 276,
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
                                        lineNumber: 284,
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
                                                        lineNumber: 292,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: s.separator,
                                                        children: "-"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 293,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: data.year
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 294,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 291,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.fullName,
                                                children: data.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 296,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.quote,
                                                children: data.quote
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 297,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 290,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 283,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.badge,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: s.badgeDot
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 302,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "GitWrapped"
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 303,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 301,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 282,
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
                                                lineNumber: 310,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.personalityTag,
                                                children: data.tag
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 311,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 309,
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
                                                        lineNumber: 319,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: s.statValue,
                                                        children: value
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 320,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, label, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 318,
                                                columnNumber: 33
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 313,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 308,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: s.tilesContainer,
                                children: statCardDefs.map(([label, key, color, renderIcon])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            ...s.tileBase,
                                            boxShadow: `0 12px 35px rgba(0,0,0,.35), 0 0 30px ${color}18, inset 0 1px 0 rgba(255,255,255,.08)`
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
                                                        lineNumber: 337,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 335,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.tileValue,
                                                children: data.display[key]
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 339,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, label, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 328,
                                        columnNumber: 29
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 326,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 307,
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
                                                lineNumber: 348,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: s.languagesTotal,
                                                children: `${data.contributions.toLocaleString("en")} total contributions`
                                            }, void 0, false, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 349,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 347,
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
                                                lineNumber: 355,
                                                columnNumber: 33
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 353,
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
                                                        lineNumber: 368,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: lang.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 377,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: s.languagePercent,
                                                        children: percent(lang.count, totalLangCount)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/api/wrapped/route.js",
                                                        lineNumber: 378,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, lang.name, true, {
                                                fileName: "[project]/app/api/wrapped/route.js",
                                                lineNumber: 367,
                                                columnNumber: 33
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 365,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 346,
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
                                        lineNumber: 387,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$react$2d$server$2e$js__$5b$app$2d$edge$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: s.footerRightSubtitle,
                                        children: "Made with gitwrapp. Build by- Hexagon Digital Services"
                                    }, void 0, false, {
                                        fileName: "[project]/app/api/wrapped/route.js",
                                        lineNumber: 390,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/api/wrapped/route.js",
                                lineNumber: 386,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/api/wrapped/route.js",
                        lineNumber: 345,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/api/wrapped/route.js",
                lineNumber: 281,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/api/wrapped/route.js",
        lineNumber: 273,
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
"[project]/public/dummyStyles.js [app-edge-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// ----- Home page styles -----
__turbopack_context__.s([
    "homeStyles",
    ()=>homeStyles,
    "ogStyles",
    ()=>ogStyles
]);
const homeStyles = {
    main: "relative h-screen min-h-[700px] overflow-hidden bg-background text-foreground",
    video: "absolute inset-0 z-0 h-full w-full object-cover",
    overlay: "absolute inset-0 z-10 bg-black/50",
    section: "relative z-20 mx-auto flex h-full w-full max-w-screen-xl flex-col items-center justify-center px-5 pb-8 pt-28 text-center sm:px-8",
    nav: "animate-fade-down fixed inset-x-4 top-5 z-30 mx-auto max-w-[1200px] md:inset-x-8",
    navInner: "liquid-glass flex items-center justify-between gap-3 rounded-full px-4 py-3 shadow-[0_24px_80px_rgba(0,0,0,0.24)] sm:px-6",
    navLink: "font-display shrink-0 text-xl leading-none text-white sm:text-3xl",
    starButton: "liquid-glass flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white/90 transition duration-300 hover:scale-[1.03] hover:text-white sm:px-5",
    starIcon: "h-4 w-4",
    idleContainer: "flex w-full flex-col items-center",
    fadeRise: "animate-fade-rise",
    fadeAway: "animate-fade-away",
    title: "font-display w-full max-w-5xl text-[2.5rem] leading-[1.05] tracking-tight text-white break-words sm:text-6xl md:text-7xl lg:whitespace-nowrap lg:text-[5.5rem] xl:text-[6.5rem]",
    emphasis: "not-italic text-muted-foreground",
    subtitle: "animate-fade-rise-delay mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg",
    formWrapper: "animate-fade-rise-delay-2 mt-10 flex w-full max-w-[700px] flex-col items-center gap-4",
    form: "liquid-glass flex w-full flex-col gap-3 rounded-[2rem] p-3 shadow-[0_26px_90px_rgba(0,0,0,0.32)]",
    label: "flex min-w-0 flex-1 items-center gap-3 px-3 py-2 sm:px-4",
    input: "w-full min-w-0 bg-transparent text-base font-medium text-white outline-none placeholder:text-white/48",
    yearRow: "flex flex-col gap-3 sm:flex-row sm:items-center",
    yearSelector: "liquid-glass flex flex-1 flex-wrap items-center gap-2 rounded-[1.5rem] px-3 py-3 text-left",
    yearLabel: "mr-1 text-sm font-semibold text-white/58",
    yearBtnBase: "rounded-full px-3 py-1.5 text-sm font-bold transition",
    yearSelected: "bg-white text-black",
    yearUnselected: "bg-white/[0.06] text-white/68 hover:text-white",
    submitBtn: "liquid-glass rounded-full px-6 py-3 text-sm font-bold text-white transition duration-300 hover:scale-[1.03] hover:bg-white/[0.04] sm:px-7 sm:text-base",
    footerNote: "text-sm font-medium text-muted-foreground",
    loadingContainer: "animate-fade-rise flex w-full max-w-[700px] flex-col items-center",
    loadingCard: "liquid-glass w-full rounded-[2rem] p-7 text-left shadow-[0_26px_90px_rgba(0,0,0,0.32)] sm:p-9",
    loadingTop: "flex items-center justify-between gap-5",
    loadingLabel: "text-sm font-bold uppercase tracking-[0.22em] text-white/48",
    loadingUsername: "mt-3 font-display text-4xl leading-none text-white sm:text-6xl",
    loadingAvatar: "flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03]",
    loadingStatus: "mt-8 flex items-center gap-3 text-base font-semibold text-white",
    loadingDot: "h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_24px_rgba(110,231,183,0.9)]",
    progressTrack: "mt-6 h-3 overflow-hidden rounded-full bg-white/10",
    progressFill: "h-full rounded-full bg-white transition-all duration-300",
    progressFooter: "mt-5 flex items-center justify-between text-sm font-medium text-muted-foreground",
    loadingGrid: "mt-8 grid gap-3 sm:grid-cols-3",
    queueItem: "rounded-2xl border border-white/10 bg-white/[0.035] p-4",
    queueLabel: "text-xs font-bold uppercase tracking-[0.18em] text-white/38",
    queueValue: "mt-2 text-lg font-bold text-white",
    readyContainer: "animate-fade-rise flex w-full max-w-[700px] flex-col items-center",
    readyCard: "liquid-glass w-full rounded-[2rem] p-3 shadow-[0_26px_90px_rgba(0,0,0,0.32)]",
    cardImage: "aspect-[1200/720] w-full rounded-[1.35rem] object-cover",
    actionRow: "mt-5 flex w-full flex-col gap-3 sm:flex-row",
    shareCard: "liquid-glass flex flex-1 flex-col rounded-2xl px-5 py-4 text-left transition duration-300 hover:scale-[1.02] hover:bg-white/[0.04]",
    actionText: "flex items-center gap-2 text-base font-bold text-white",
    actionSub: "mt-1 text-sm text-muted-foreground",
    resetBtn: "mt-4 text-sm font-semibold text-white/60 transition hover:text-white",
    spinner: "h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white",
    errorContainer: "animate-fade-rise flex w-full max-w-[700px] flex-col items-center",
    errorCard: "liquid-glass w-full rounded-[2rem] p-7 text-left shadow-[0_26px_90px_rgba(0,0,0,0.32)] sm:p-9",
    errorLabel: "text-sm font-bold uppercase tracking-[0.22em] text-red-200/70",
    errorTitle: "mt-3 font-display text-4xl leading-none text-white sm:text-5xl",
    errorDesc: "mt-5 text-base leading-7 text-muted-foreground",
    errorBtn: "liquid-glass mt-6 rounded-full px-6 py-3 text-sm font-bold text-white transition duration-300 hover:scale-[1.03] hover:bg-white/[0.04]"
};
const ogStyles = {
    // constants
    cardBg: "linear-gradient(180deg,rgba(24,29,36,.88),rgba(16,20,27,.82))",
    shades: [
        "#161b22",
        "#0e4429",
        "#006d32",
        "#26a641",
        "#39d353"
    ],
    svgBase: {
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        strokeWidth: "2.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    },
    // style objects (for inline styles)
    container: {
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        color: "#f0f6fc",
        background: "#010409",
        fontFamily: "Inter, Arial, sans-serif"
    },
    gradientOverlay: {
        position: "absolute",
        inset: 0,
        background: "radial-gradient(circle at 15% 10%,rgba(56,139,253,.18),transparent 28%),radial-gradient(circle at 85% 15%,rgba(57,211,83,.18),transparent 25%),linear-gradient(145deg,#070b12,#0d1117,#070d16)"
    },
    glassBorder: {
        position: "absolute",
        left: 28,
        right: 28,
        top: 26,
        bottom: 26,
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: 36,
        background: "linear-gradient(180deg,rgba(24,29,36,.88),rgba(16,20,27,.82))",
        backdropFilter: "blur(20px)",
        boxShadow: "0 28px 90px rgba(0,0,0,.58), inset 0 1px 0 rgba(255,255,255,.08)"
    },
    heatmapContainer: {
        position: "absolute",
        right: 72,
        top: 66,
        width: 340,
        display: "flex",
        flexWrap: "wrap",
        gap: 6,
        opacity: 0.76
    },
    heatmapCell: {
        width: 17,
        height: 17,
        borderRadius: 4,
        border: "1px solid rgba(240,246,252,.06)"
    },
    mainContent: {
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px"
    },
    header: {
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between"
    },
    avatarContainer: {
        display: "flex",
        alignItems: "center",
        gap: 32
    },
    avatar: {
        borderRadius: 999,
        border: "4px solid rgba(255,255,255,.12)",
        boxShadow: "0 0 0 8px rgba(57,211,83,.08), 0 20px 45px rgba(0,0,0,.35)"
    },
    nameDetails: {
        display: "flex",
        flexDirection: "column"
    },
    usernameYear: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontSize: 24,
        color: "#8b949e"
    },
    separator: {
        color: "#30363d"
    },
    fullName: {
        marginTop: 8,
        maxWidth: 560,
        fontSize: 64,
        fontWeight: 900,
        lineHeight: 0.98,
        letterSpacing: -2.8,
        color: "#f0f6fc"
    },
    quote: {
        marginTop: 10,
        fontSize: 24,
        color: "#8b949e",
        fontWeight: 500
    },
    badge: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "13px 18px",
        borderRadius: 999,
        border: "1px solid rgba(63,185,80,.28)",
        background: "rgba(18,25,31,.9)",
        backdropFilter: "blur(16px)",
        boxShadow: "0 8px 30px rgba(0,0,0,.4), 0 0 24px rgba(63,185,80,.18)",
        color: "#c9d1d9",
        fontSize: 22,
        fontWeight: 700
    },
    badgeDot: {
        width: 12,
        height: 12,
        borderRadius: 999,
        background: "#3fb950"
    },
    statsRow: {
        display: "flex",
        alignItems: "stretch",
        gap: 32
    },
    personalityCard: {
        width: 390,
        height: 260,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 22,
        borderRadius: 26,
        border: "1px solid rgba(255,255,255,.08)",
        background: "linear-gradient(180deg,rgba(24,29,36,.88),rgba(16,20,27,.82))",
        backdropFilter: "blur(20px)"
    },
    personalityCardContent: {
        display: "flex",
        flexDirection: "column"
    },
    personalityLabel: {
        fontSize: 20,
        color: "#8b949e",
        fontWeight: 700
    },
    personalityTag: {
        marginTop: 14,
        fontSize: 25,
        fontWeight: 800,
        lineHeight: 1.06,
        letterSpacing: -0.8,
        color: "#f0f6fc"
    },
    personalityStatsRow: {
        display: "flex",
        gap: 12,
        marginTop: 14
    },
    personalityStatItem: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        padding: 12,
        borderRadius: 18,
        background: "rgba(48,54,61,.46)",
        border: "1px solid rgba(139,148,158,.15)"
    },
    statLabel: {
        fontSize: 16,
        color: "#8b949e"
    },
    statValue: {
        marginTop: 4,
        fontSize: 28,
        fontWeight: 800
    },
    tilesContainer: {
        flex: 1,
        display: "flex",
        flexWrap: "wrap",
        gap: 16,
        height: 260
    },
    tileBase: {
        width: 195,
        height: 122,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 20,
        borderRadius: 24,
        border: "1px solid rgba(255,255,255,.08)",
        background: "linear-gradient(180deg,rgba(24,29,36,.88),rgba(16,20,27,.82))",
        backdropFilter: "blur(20px)"
    },
    tileHeader: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontSize: 17,
        color: "#8b949e",
        fontWeight: 500
    },
    tileValue: {
        fontSize: 36,
        fontWeight: 800,
        letterSpacing: -1,
        color: "#f0f6fc"
    },
    footer: {
        display: "flex",
        width: "100%",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 32
    },
    languagesContainer: {
        width: 600,
        display: "flex",
        flexDirection: "column"
    },
    languagesHeader: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
    },
    languagesTitle: {
        fontSize: 21,
        fontWeight: 800,
        color: "#c9d1d9"
    },
    languagesTotal: {
        fontSize: 17,
        color: "#8b949e"
    },
    progressBar: {
        display: "flex",
        width: "100%",
        height: 16,
        marginTop: 8,
        borderRadius: 999,
        overflow: "hidden",
        background: "#161b22",
        boxShadow: "inset 0 1px 2px rgba(255,255,255,.06)"
    },
    languagesList: {
        display: "flex",
        gap: 16,
        marginTop: 8,
        flexWrap: "wrap"
    },
    languageItem: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        color: "#c9d1d9",
        fontSize: 16,
        fontWeight: 500
    },
    languagePercent: {
        color: "#8b949e"
    },
    footerRight: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        width: 380,
        color: "#8b949e",
        fontSize: 20,
        lineHeight: 1.35,
        textAlign: "right"
    },
    footerRightTitle: {
        color: "#f0f6fc",
        fontSize: 28,
        fontWeight: 900
    },
    footerRightSubtitle: {
        marginTop: 4,
        fontSize: 18,
        fontWeight: 400
    }
};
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1bmkuv6wf1t9r._.js.map