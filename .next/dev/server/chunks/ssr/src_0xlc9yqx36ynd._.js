(()=>{"use strict";module.exports=["[project]/src/app/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$views$2f$HomePage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/views/HomePage.tsx [app-ssr] (ecmascript)");
'use client';
;
;
function Page() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$views$2f$HomePage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HomePage"], {}, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
}),"[project]/src/components/common/Container.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Container",
    ()=>Container
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function Container({ children, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10 ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/common/Container.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/common/SacredImage.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SacredImage",
    ()=>SacredImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
;
;
;
function SacredImage({ src, fallbackSrc, alt, className = '', loading = 'lazy' }) {
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(src ? 'primary' : fallbackSrc ? 'fallback' : 'emblem');
    const activeSrc = stage === 'primary' ? src : stage === 'fallback' ? fallbackSrc : undefined;
    if (!activeSrc || stage === 'emblem') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `flex flex-col items-center justify-center bg-gradient-to-br from-[#135B6B] via-[#5E1119] to-[#135B6B] text-[#F5D88A] p-4 text-center ${className}`,
            role: "img",
            "aria-label": alt,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                    className: "h-7 w-7 opacity-80 mb-2",
                    strokeWidth: 1.5
                }, void 0, false, {
                    fileName: "[project]/src/components/common/SacredImage.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "font-display text-sm tracking-wide text-[#FAF8F4]/90 line-clamp-2",
                    children: alt
                }, void 0, false, {
                    fileName: "[project]/src/components/common/SacredImage.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/common/SacredImage.tsx",
            lineNumber: 31,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: activeSrc,
        alt: alt,
        loading: loading,
        referrerPolicy: "no-referrer",
        onError: ()=>{
            if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
                setStage('fallback');
            } else {
                setStage('emblem');
            }
        },
        className: className
    }, void 0, false, {
        fileName: "[project]/src/components/common/SacredImage.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FallingPetalsOverlay",
    ()=>FallingPetalsOverlay,
    "GoldFlourish",
    ()=>GoldFlourish,
    "HangingBell",
    ()=>HangingBell,
    "HangingLamp",
    ()=>HangingLamp,
    "LotusEmblem",
    ()=>LotusEmblem,
    "OmEmblem",
    ()=>OmEmblem,
    "OrnamentalDivider",
    ()=>OrnamentalDivider,
    "RingingTempleBell",
    ()=>RingingTempleBell,
    "TempleCardCrest",
    ()=>TempleCardCrest,
    "TrustBar",
    ()=>TrustBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/assets.ts [app-ssr] (ecmascript)");
;
;
function LotusEmblem({ className = 'h-6 w-8' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 64 44",
        fill: "none",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M32 4C27 12 25 22 32 34C39 22 37 12 32 4Z",
                fill: "#EE5A70"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M32 34C23 28 16 20 18 11C25 14 29 22 32 34Z",
                fill: "#F58FA0"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M32 34C41 28 48 20 46 11C39 14 35 22 32 34Z",
                fill: "#F58FA0"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M32 34C20 33 10 28 8 20C16 21 24 25 32 34Z",
                fill: "#CF3851"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M32 34C44 33 54 28 56 20C48 21 40 25 32 34Z",
                fill: "#CF3851"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16 36C22 39 42 39 48 36C42 34 22 34 16 36Z",
                fill: "#E8B24A"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
function OrnamentalDivider({ className = '', light = false }) {
    const lineColor = light ? 'bg-[#F6CB6B]/85' : 'bg-[#D69E3A]/75 dark:bg-[#F6CB6B]/75';
    const dotColor = light ? 'bg-[#FFE298]' : 'bg-[#D69E3A] dark:bg-[#F6CB6B]';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `flex items-center justify-center gap-3 ${className}`,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `h-px flex-1 max-w-[110px] ${lineColor}`
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `h-1.5 w-1.5 rotate-45 ${dotColor}`
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LotusEmblem, {
                className: "h-5 w-7 shrink-0"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `h-1.5 w-1.5 rotate-45 ${dotColor}`
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `h-px flex-1 max-w-[110px] ${lineColor}`
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
function GoldFlourish({ className = 'h-5 w-10', flip = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 60 28",
        fill: "none",
        className: `${className} ${flip ? '-scale-x-100' : ''}`,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M58 14H28C22 14 18 8 12 8C7 8 4 11 4 14C4 17 7 20 12 20C18 20 22 14 28 14Z",
                stroke: "currentColor",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "text-[#C89234] dark:text-[#F6CB6B]"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M36 14C32 10 27 4 20 4M36 14C32 18 27 24 20 24",
                stroke: "currentColor",
                strokeWidth: "1.3",
                strokeLinecap: "round",
                className: "text-[#E5B44D] dark:text-[#FFE094]"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "14",
                r: "2.3",
                className: "fill-[#C89234] dark:fill-[#F6CB6B]"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
function OmEmblem({ className = 'h-10 w-10' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `inline-flex items-center justify-center rounded-full border-2 border-[#E8BA55] bg-[#FFF8EA]/95 dark:bg-[#196B7D]/95 shadow-md ${className}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-display text-xl font-bold text-[#8E1A26] dark:text-[#FFE08A] leading-none",
            children: "ॐ"
        }, void 0, false, {
            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
            lineNumber: 83,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
function RingingTempleBell({ side, className = 'w-14 h-24 sm:w-20 sm:h-36 lg:w-24 lg:h-44' }) {
    const swingClass = side === 'left' ? 'bell-swing-left' : 'bell-swing-right';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `relative select-none ${swingClass} ${className}`,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 120 120",
                fill: "none",
                className: "pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[140%] aspect-square overflow-visible",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M28 46 C14 60, 14 78, 28 90",
                        stroke: "#FFE498",
                        strokeWidth: "2.4",
                        strokeLinecap: "round",
                        className: "bell-wave-1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M92 46 C106 60, 106 78, 92 90",
                        stroke: "#FFE498",
                        strokeWidth: "2.4",
                        strokeLinecap: "round",
                        className: "bell-wave-1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M16 38 C-2 58, -2 84, 16 100",
                        stroke: "#F6B83C",
                        strokeWidth: "1.9",
                        strokeLinecap: "round",
                        className: "bell-wave-2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M104 38 C122 58, 122 84, 104 100",
                        stroke: "#F6B83C",
                        strokeWidth: "1.9",
                        strokeLinecap: "round",
                        className: "bell-wave-2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PILLAR_ASSETS"].brassBell3d,
                alt: "",
                draggable: false,
                className: "relative z-10 h-full w-full object-contain object-top drop-shadow-[0_12px_20px_rgba(32,16,4,0.58)]"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
function HangingBell({ className = 'w-16 h-28' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RingingTempleBell, {
        side: "left",
        className: className
    }, void 0, false, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 156,
        columnNumber: 10
    }, this);
}
function HangingLamp({ className = 'w-12 h-28' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 60 140",
        fill: "none",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "30",
                y1: "0",
                x2: "30",
                y2: "82",
                stroke: "#D69E3A",
                strokeWidth: "2",
                strokeDasharray: "3 3"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 162,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M30 78C26 88 26 95 30 98C34 95 34 88 30 78Z",
                fill: "#FFDD70"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M30 84C28 89 28 93 30 95C32 93 32 89 30 84Z",
                fill: "#FF8C24"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 98C12 114 48 114 52 98H8Z",
                fill: "url(#lampGold)",
                stroke: "#8A5E14",
                strokeWidth: "1.2"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M26 110H34L36 120H24L26 110Z",
                fill: "#B57E22"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                    id: "lampGold",
                    x1: "8",
                    y1: "98",
                    x2: "52",
                    y2: "112",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            stopColor: "#F8DB8A"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                            lineNumber: 174,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "0.5",
                            stopColor: "#CE9734"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                            lineNumber: 175,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "1",
                            stopColor: "#8E5F14"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                            lineNumber: 176,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                    lineNumber: 173,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 161,
        columnNumber: 5
    }, this);
}
function TempleCardCrest({ className = 'w-full h-7' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 180 30",
        fill: "none",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "52",
                cy: "19",
                r: "3",
                fill: "#F6CB6B",
                stroke: "#9A6614",
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "128",
                cy: "19",
                r: "3",
                fill: "#F6CB6B",
                stroke: "#9A6614",
                strokeWidth: "1"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 29 C38 28, 60 22, 74 13 C81 8, 86 6, 90 4 C94 6, 99 8, 106 13 C120 22, 142 28, 168 29 Z",
                fill: "url(#crestGold)",
                stroke: "#8F5E12",
                strokeWidth: "1.1"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M90 0 L94 7 L90 9 L86 7 Z",
                fill: "#FFF0B8",
                stroke: "#8F5E12",
                strokeWidth: "0.9"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "90",
                cy: "19",
                r: "4.2",
                fill: "#8E1A26",
                stroke: "#FFE08A",
                strokeWidth: "1.2"
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 207,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                    id: "crestGold",
                    x1: "12",
                    y1: "4",
                    x2: "168",
                    y2: "29",
                    gradientUnits: "userSpaceOnUse",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            stopColor: "#E6B249"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                            lineNumber: 210,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "0.5",
                            stopColor: "#FFF0B8"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "1",
                            stopColor: "#C98E2B"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                            lineNumber: 212,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                    lineNumber: 209,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 188,
        columnNumber: 5
    }, this);
}
/**
 * Minimal falling lotus, marigold & jasmine flower petals triggered on shrine card hover.
 */ const PETALS = [
    {
        left: '12%',
        delay: '0s',
        duration: '2.1s',
        drift: '10px',
        color: '#F58DA2'
    },
    {
        left: '28%',
        delay: '0.45s',
        duration: '2.4s',
        drift: '-12px',
        color: '#FBC555'
    },
    {
        left: '46%',
        delay: '0.18s',
        duration: '1.9s',
        drift: '16px',
        color: '#FFF6E8'
    },
    {
        left: '63%',
        delay: '0.68s',
        duration: '2.3s',
        drift: '-10px',
        color: '#F0758B'
    },
    {
        left: '79%',
        delay: '0.32s',
        duration: '2.0s',
        drift: '12px',
        color: '#FCD066'
    },
    {
        left: '88%',
        delay: '0.9s',
        duration: '2.2s',
        drift: '-14px',
        color: '#FFEBF0'
    }
];
function FallingPetalsOverlay() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none absolute inset-0 overflow-hidden z-20",
        "aria-hidden": "true",
        children: PETALS.map((petal, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    left: petal.left,
                    top: '-10px',
                    backgroundColor: petal.color,
                    animationDelay: petal.delay,
                    animationDuration: petal.duration,
                    '--petal-drift': petal.drift
                },
                className: "petal-drop absolute h-2.5 w-3.5 rounded-tl-full rounded-br-full opacity-0 shadow-xs"
            }, idx, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 238,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 233,
        columnNumber: 5
    }, this);
}
function TrustBar() {
    const items = [
        {
            label: 'Divine Blessings for a Better Life',
            icon: 'lotus'
        },
        {
            label: 'Trusted by Millions',
            icon: 'shield'
        },
        {
            label: 'Worldwide Services',
            icon: 'globe'
        },
        {
            label: 'Spiritual Support Always',
            icon: 'heart'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-6xl px-3 sm:px-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-2xl border border-[#E5BC64]/80 dark:border-[#F6CB6B]/45 bg-[#FFFDF8]/95 dark:bg-[#196B7D]/95 shadow-md backdrop-blur-sm",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E8C984]/60 dark:divide-[#F6CB6B]/25",
                children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-center gap-3 px-4 py-4 sm:py-5",
                        children: [
                            item.icon === 'lotus' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LotusEmblem, {
                                className: "h-7 w-9 shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                lineNumber: 274,
                                columnNumber: 41
                            }, this),
                            item.icon === 'shield' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 32 32",
                                className: "h-7 w-7 shrink-0",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M16 3L5 7.5V15.5C5 22.3 9.7 27.6 16 29.5C22.3 27.6 27 22.3 27 15.5V7.5L16 3Z",
                                        fill: "#E8AA34",
                                        stroke: "#8E1A26",
                                        strokeWidth: "1.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                        lineNumber: 277,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M11.5 16L14.8 19.2L20.8 12.8",
                                        stroke: "#FFFFFF",
                                        strokeWidth: "2.4",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        fill: "none"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                        lineNumber: 283,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                lineNumber: 276,
                                columnNumber: 17
                            }, this),
                            item.icon === 'globe' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 32 32",
                                className: "h-7 w-7 shrink-0",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "16",
                                        cy: "16",
                                        r: "12",
                                        fill: "#E6F4F7",
                                        stroke: "#0F4C5C",
                                        strokeWidth: "1.5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                        lineNumber: 295,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "16",
                                        cy: "16",
                                        rx: "6",
                                        ry: "12",
                                        fill: "none",
                                        stroke: "#D69E3A",
                                        strokeWidth: "1.4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                        lineNumber: 296,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "4",
                                        y1: "16",
                                        x2: "28",
                                        y2: "16",
                                        stroke: "#D69E3A",
                                        strokeWidth: "1.4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                        lineNumber: 297,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                lineNumber: 294,
                                columnNumber: 17
                            }, this),
                            item.icon === 'heart' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 32 32",
                                className: "h-7 w-7 shrink-0",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M16 27C16 27 5 20 5 12C5 8.2 8 5.5 11.4 5.5C13.6 5.5 15.2 6.7 16 8.3C16.8 6.7 18.4 5.5 20.6 5.5C24 5.5 27 8.2 27 12C27 20 16 27 16 27Z",
                                    fill: "#EC5E73"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                    lineNumber: 302,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                lineNumber: 301,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs sm:text-[13px] font-semibold leading-snug text-[#2B1B14] dark:text-[#FFF9EE]",
                                children: item.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                                lineNumber: 308,
                                columnNumber: 15
                            }, this)
                        ]
                    }, item.label, true, {
                        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                        lineNumber: 270,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/common/TempleOrnaments.tsx",
                lineNumber: 268,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/common/TempleOrnaments.tsx",
            lineNumber: 267,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/TempleOrnaments.tsx",
        lineNumber: 266,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/FaqSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FaqSection",
    ()=>FaqSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$homeTemples$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/homeTemples.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/Container.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
function FaqSection() {
    const [openFaq, setOpenFaq] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "temple-faq",
        className: "py-10 lg:py-12 parchment-bg",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
            className: "max-w-4xl px-3 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center mb-7 sm:mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                    className: "hidden sm:block h-5 w-11"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/FaqSection.tsx",
                                    lineNumber: 16,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#8E1A26] dark:text-[#FFE08A] text-balance",
                                    children: "Frequently Asked Questions"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/FaqSection.tsx",
                                    lineNumber: 17,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                    className: "hidden sm:block h-5 w-11",
                                    flip: true
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/FaqSection.tsx",
                                    lineNumber: 20,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/FaqSection.tsx",
                            lineNumber: 15,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-xs sm:text-sm font-medium text-[#5A3F31] dark:text-[#D8F2F7]",
                            children: "Everything you need to know before beginning your temple ritual"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/FaqSection.tsx",
                            lineNumber: 22,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/FaqSection.tsx",
                    lineNumber: 14,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-3.5 sm:gap-4",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$homeTemples$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_FAQS"].map((faq, idx)=>{
                        const isOpen = openFaq === idx;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `rounded-2xl border-2 bg-white dark:bg-[#196B7D] shadow-[0_10px_26px_-16px_rgba(120,74,22,0.32)] transition-all duration-200 overflow-hidden ${isOpen ? 'border-[#C89234] dark:border-[#F6CB6B]' : 'border-[#E5BC64]/75 dark:border-[#F6CB6B]/35 hover:border-[#C89234] dark:hover:border-[#F6CB6B]/70'}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setOpenFaq(isOpen ? null : idx),
                                    "aria-expanded": isOpen,
                                    className: "flex w-full items-center justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 text-left cursor-pointer",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3.5 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors duration-200 ${isOpen ? 'gold-cta-gradient text-[#3B180E]' : 'bg-[#FFF3DB] text-[#8E1A26] border border-[#E5BC64]/80'}`,
                                                    children: String(idx + 1).padStart(2, '0')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/FaqSection.tsx",
                                                    lineNumber: 47,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-display text-[15px] sm:text-[17px] font-semibold text-[#2B1B14] leading-snug",
                                                    children: faq.question
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/home/FaqSection.tsx",
                                                    lineNumber: 56,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/home/FaqSection.tsx",
                                            lineNumber: 46,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${isOpen ? 'crimson-cta-gradient text-white' : 'bg-[#FFF3DB] text-[#8E1A26]'}`,
                                            children: isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                                className: "h-4 w-4",
                                                strokeWidth: 2.2
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/FaqSection.tsx",
                                                lineNumber: 68,
                                                columnNumber: 23
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                className: "h-4 w-4",
                                                strokeWidth: 2.2
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/FaqSection.tsx",
                                                lineNumber: 70,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/FaqSection.tsx",
                                            lineNumber: 60,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/FaqSection.tsx",
                                    lineNumber: 40,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                    initial: false,
                                    children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            height: 0
                                        },
                                        animate: {
                                            opacity: 1,
                                            height: 'auto'
                                        },
                                        exit: {
                                            opacity: 0,
                                            height: 0
                                        },
                                        transition: {
                                            duration: 0.22
                                        },
                                        className: "overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "pl-[68px] sm:pl-[76px] pr-5 sm:pr-7 pb-5 text-xs sm:text-sm leading-relaxed text-[#523A2D]",
                                            children: faq.answer
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/FaqSection.tsx",
                                            lineNumber: 83,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/FaqSection.tsx",
                                        lineNumber: 76,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/FaqSection.tsx",
                                    lineNumber: 74,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, faq.question, true, {
                            fileName: "[project]/src/components/home/FaqSection.tsx",
                            lineNumber: 32,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/home/FaqSection.tsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/FaqSection.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/FaqSection.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/HomeHeroSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HomeHeroSection",
    ()=>HomeHeroSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/assets.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/Container.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
;
function HomeHeroSection({ totalTemples, onExploreTemples }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "relative overflow-hidden bg-[#FFF9F0]",
        style: {
            paddingTop: 'max(0.5rem, env(safe-area-inset-top))'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
            className: "px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-7 w-full",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-9 items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 12
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.45,
                            ease: [
                                0.16,
                                1,
                                0.3,
                                1
                            ]
                        },
                        className: "order-1 lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "inline-flex items-center gap-2 rounded-full border border-[#E5BC64]/80 bg-[#FFF3DB] px-3.5 py-1 mb-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OmEmblem"], {
                                        className: "h-5 w-5 shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 39,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E1A26]",
                                        children: "AstroVed Temple Services"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 40,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 38,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-center lg:justify-start gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                        className: "hidden sm:block lg:hidden h-4 w-9"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 46,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "font-display text-[clamp(2rem,3.6vw,3.4rem)] font-bold leading-[1.08] text-[#8E1A26]",
                                        children: [
                                            "Sacred Temples,",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                                lineNumber: 49,
                                                columnNumber: 17
                                            }, this),
                                            "Eternal Blessings"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 47,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                        className: "hidden sm:block lg:hidden h-4 w-9",
                                        flip: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 52,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 45,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OrnamentalDivider"], {
                                className: "my-2.5 w-full max-w-[240px]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-display italic text-base sm:text-lg lg:text-[1.35rem] font-semibold text-[#A46818]",
                                children: "Experience the Divine. Embrace the Sacred."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 57,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hidden lg:block mt-3 max-w-lg text-[15px] leading-relaxed text-[#523A2D]",
                                children: [
                                    "Connect with ",
                                    totalTemples,
                                    " ancient shrines across India. Participate in authentic Abhishekam, Homa, and Pooja performed by temple-trained Vedic priests in your name for peace, protection, and prosperity."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hidden lg:block mt-2 max-w-lg text-[14px] leading-relaxed text-[#6A4C3C]",
                                children: "Every ritual is performed with strict Agamic precision and heartfelt devotion, bringing timeless temple blessings directly to you and your family."
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 66,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden lg:flex mt-3.5 items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#8E1A26]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Abhishekam"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#C89234]",
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 72,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Homa"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 73,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#C89234]",
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 74,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Pooja"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 75,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#C89234]",
                                        children: "•"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 76,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Special Services"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 77,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden lg:flex mt-5 items-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onExploreTemples,
                                    className: "inline-flex min-h-[48px] items-center gap-2.5 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.03]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Explore Sacred Temples"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                            lineNumber: 86,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                            lineNumber: 87,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            scale: 0.98
                        },
                        animate: {
                            opacity: 1,
                            scale: 1
                        },
                        transition: {
                            duration: 0.5,
                            delay: 0.06,
                            ease: [
                                0.16,
                                1,
                                0.3,
                                1
                            ]
                        },
                        className: "order-2 lg:col-span-6 flex flex-col items-center lg:items-end",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-full max-w-[440px] flex flex-col items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pointer-events-none absolute inset-4 rounded-t-[220px] rounded-b-[28px] bg-[#FFE29A]/45 blur-2xl",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                    lineNumber: 101,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-[72%] -mb-1 relative z-10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TempleCardCrest"], {
                                        className: "w-full h-7 sm:h-8 drop-shadow-md"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 108,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                    lineNumber: 107,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative z-10 w-full rounded-t-[220px] sm:rounded-t-[250px] rounded-b-[24px] border-[3px] border-[#D69E3A] bg-gradient-to-b from-[#FFE8AA] via-[#D89F3C] to-[#9E6A1A] p-2 shadow-[0_24px_56px_-16px_rgba(168,112,20,0.48)] ring-2 ring-[#FFE9AD]/60",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "overflow-hidden rounded-t-[210px] sm:rounded-t-[240px] rounded-b-[16px] border-2 border-[#FFF6DE] bg-[#1B334D]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TEMPLE_ART"].heroCholaTempleHd,
                                                alt: "Ancient Chola-style South Indian sandstone temple against a vibrant blue sky",
                                                className: "w-full h-auto aspect-[4/3.6] sm:aspect-[4/3.8] lg:max-h-[430px] object-cover object-center"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                                lineNumber: 114,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                            lineNumber: 113,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-1.5 h-2 w-full rounded-full bg-gradient-to-r from-[#8C5B12] via-[#FFF1C6] to-[#8C5B12] opacity-90",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                            lineNumber: 121,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                    lineNumber: 112,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative z-10 mt-1 h-1.5 w-[92%] rounded-b-full bg-gradient-to-r from-transparent via-[#C89234]/55 to-transparent",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                    lineNumber: 128,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                            lineNumber: 99,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "order-3 lg:hidden text-center flex flex-col items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "max-w-md text-[13.5px] sm:text-sm leading-relaxed text-[#523A2D]",
                                children: [
                                    "Connect with ",
                                    totalTemples,
                                    " ancient shrines across India. Participate in authentic Abhishekam, Homa, and Pooja performed by temple-trained Vedic priests in your name for peace, protection, and prosperity."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onExploreTemples,
                                className: "mt-4 inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.02]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Explore Sacred Temples"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 145,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                        lineNumber: 146,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                                lineNumber: 140,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/home/HomeHeroSection.tsx",
                lineNumber: 30,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/home/HomeHeroSection.tsx",
            lineNumber: 28,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/HomeHeroSection.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/SacredTemplesSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SacredTemplesSection",
    ()=>SacredTemplesSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/Container.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$SacredImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/SacredImage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
function SacredTemplesSection({ temples, totalCount, searchInput, showAll, onSearchChange, onToggleShowAll }) {
    const query = searchInput.trim();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "our-sacred-temples",
        className: "py-8 lg:py-10 parchment-bg scroll-mt-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
            className: "px-2.5 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center mb-6 sm:mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center gap-2 sm:gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                    className: "hidden sm:block h-5 w-12"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#8E1A26] dark:text-[#FFE08A] text-balance",
                                    children: showAll || query ? 'All Sacred Temples' : 'Our Sacred Temples'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                    className: "hidden sm:block h-5 w-12",
                                    flip: true
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                    lineNumber: 46,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1.5 text-xs sm:text-base font-medium text-[#5A3F31] dark:text-[#D8F2F7]",
                            children: "AstroVed Temple Services"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-md mx-auto mb-7 sm:mb-9",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E1A26] dark:text-[#F6CB6B]",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                lineNumber: 56,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: searchInput,
                                onChange: (e)=>onSearchChange(e.target.value),
                                placeholder: "Search any temple...",
                                "aria-label": "Filter temples by name",
                                className: "w-full h-11 rounded-full border-2 border-[#E5BC64] dark:border-[#F6CB6B]/55 bg-white dark:bg-[#196B7D] pl-10 pr-10 text-sm text-[#2B1B14] dark:text-[#FFF9EE] placeholder:text-[#866B5A] dark:placeholder:text-[#B9DEE6] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F4C863]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                lineNumber: 60,
                                columnNumber: 13
                            }, this),
                            searchInput && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onSearchChange(''),
                                "aria-label": "Clear search",
                                className: "absolute right-3 top-1/2 -translate-y-1/2 text-[#866B5A] hover:text-[#8E1A26] dark:text-[#D4EEF3] cursor-pointer",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                    lineNumber: 75,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                lineNumber: 69,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                        lineNumber: 55,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                temples.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-3xl border-2 border-[#E5BC64] bg-white dark:bg-[#196B7D] py-12 px-6 text-center shadow-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-display text-xl sm:text-2xl font-bold text-[#8E1A26] dark:text-[#FFE08A]",
                            children: [
                                "No temples found for “",
                                searchInput,
                                "”"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                            lineNumber: 83,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>onSearchChange(''),
                            className: "mt-5 inline-flex min-h-[44px] items-center rounded-full crimson-cta-gradient px-6 text-sm font-semibold text-white cursor-pointer",
                            children: "Show Featured Temples"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                            lineNumber: 86,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                    lineNumber: 82,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-5 lg:gap-6",
                    children: temples.map((temple)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].article, {
                            initial: {
                                opacity: 0,
                                y: 12
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true,
                                amount: 0.05
                            },
                            transition: {
                                duration: 0.25
                            },
                            className: "group relative min-w-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/${temple.slug}`,
                                className: "flex h-full flex-col items-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-[82%] -mb-0.5 sm:-mb-1 relative z-10 transition-transform duration-300 group-hover:scale-105",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TempleCardCrest"], {
                                            className: "w-full h-5 sm:h-7 drop-shadow-sm"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                            lineNumber: 111,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                        lineNumber: 110,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative w-full flex flex-1 flex-col overflow-hidden rounded-t-[54px] sm:rounded-t-[98px] rounded-b-xl sm:rounded-b-2xl border-[1.5px] sm:border-2 border-[#D69E3A] dark:border-[#F6CB6B]/85 bg-gradient-to-b from-[#FFE6A3] via-[#D89F3C] to-[#9E6A1A] p-1 sm:p-1.5 pb-0 shadow-[0_10px_24px_-12px_rgba(92,50,12,0.34)] group-hover:shadow-[0_18px_36px_-12px_rgba(208,152,40,0.58)] transition-shadow duration-300",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FallingPetalsOverlay"], {}, void 0, false, {
                                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                lineNumber: 116,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "shrine-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent z-10",
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                lineNumber: 118,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative aspect-[1/1.05] w-full overflow-hidden rounded-t-[48px] sm:rounded-t-[88px] rounded-b-lg sm:rounded-b-xl border border-[#FFF5D8]/90 bg-[#3C2416] dark:bg-[#0D4A58]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$SacredImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SacredImage"], {
                                                        src: temple.imageUrl,
                                                        fallbackSrc: temple.fallbackImage,
                                                        alt: temple.name,
                                                        loading: "lazy",
                                                        className: "h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                        lineNumber: 124,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B1E10]/35 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                        lineNumber: 131,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                lineNumber: 123,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative mt-1 sm:mt-1.5 -mx-1 sm:-mx-1.5 flex-1 bg-[#FFFDF8] dark:bg-[#196B7D] border-t-[1.5px] sm:border-t-2 border-[#E5BC64] dark:border-[#F6CB6B]/70 px-2 py-2 sm:px-2.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-2 transition-colors duration-300 group-hover:bg-[#FFF5DC] dark:group-hover:bg-[#217C90]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "min-w-0 flex-1 text-center font-display text-[11px] min-[380px]:text-[12px] sm:text-[13.5px] font-semibold leading-tight tracking-[-0.01em] text-[#7E1420] dark:text-[#FFF9EE] group-hover:text-[#A81F2F] dark:group-hover:text-[#FFE08A] transition-colors",
                                                        children: temple.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                        lineNumber: 139,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full crimson-cta-gradient dark:bg-none dark:bg-[#F6CB6B] text-white dark:text-[#0B3A46] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            className: "h-3 w-3 sm:h-3.5 sm:w-3.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                            lineNumber: 143,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                                lineNumber: 138,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                        lineNumber: 115,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                lineNumber: 105,
                                columnNumber: 17
                            }, this)
                        }, temple.slug, false, {
                            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                            lineNumber: 97,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                    lineNumber: 95,
                    columnNumber: 11
                }, this),
                !query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-10 flex justify-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onToggleShowAll,
                        className: "inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full gold-cta-gradient px-9 py-3 text-sm sm:text-base font-bold text-[#3B180E] whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.03]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: showAll ? 'Show Featured Temples' : `Explore All Temples`
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                lineNumber: 161,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                className: `h-4 w-4 transition-transform duration-200 ${showAll ? '-rotate-90' : ''}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                                lineNumber: 164,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                        lineNumber: 156,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
                    lineNumber: 155,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
            lineNumber: 39,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/SacredTemplesSection.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/SectionSplit.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SectionSplit",
    ()=>SectionSplit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)");
;
;
function SectionSplit() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex items-center justify-center py-2 px-4 sm:px-8 parchment-bg overflow-hidden",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex w-full max-w-4xl items-center gap-3 sm:gap-5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D69E3A]/60 to-[#C89234]"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SectionSplit.tsx",
                    lineNumber: 10,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-2 w-2 rotate-45 bg-[#C89234] shrink-0"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SectionSplit.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "inline-flex h-9 w-12 shrink-0 items-center justify-center rounded-full border border-[#E5BC64] bg-[#FFF8EA] shadow-[0_4px_14px_-4px_rgba(180,122,28,0.35)]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LotusEmblem"], {
                        className: "h-5 w-7"
                    }, void 0, false, {
                        fileName: "[project]/src/components/home/SectionSplit.tsx",
                        lineNumber: 13,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SectionSplit.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-2 w-2 rotate-45 bg-[#C89234] shrink-0"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SectionSplit.tsx",
                    lineNumber: 15,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#D69E3A]/60 to-[#C89234]"
                }, void 0, false, {
                    fileName: "[project]/src/components/home/SectionSplit.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/SectionSplit.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/SectionSplit.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/home/WhyChooseSection.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "WhyChooseSection",
    ()=>WhyChooseSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.js [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.js [app-ssr] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$handshake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartHandshake$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart-handshake.js [app-ssr] (ecmascript) <export default as HeartHandshake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.js [app-ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/Container.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
const PROMISE_ITEMS = [
    {
        id: 'remedy',
        stat: 'Personalized',
        title: 'The Right Ritual for You',
        description: 'Every Abhishekam, Homa, and Pooja is matched to your intention and birth star (Nakshatra) for authentic spiritual benefit.',
        icon: 'target'
    },
    {
        id: 'priests',
        stat: 'Agama Trained',
        title: 'Real Priests, Real Rituals',
        description: 'Performed by temple-trained Agamic priests — with your name in the Sankalpam and done strictly as per Vedic texts.',
        icon: 'flame'
    },
    {
        id: 'guidance',
        stat: 'Authentic',
        title: 'Genuine Vedic Guidance',
        description: 'Honest traditions passed down for generations. Pure devotion, complete transparency, and heartfelt spiritual care.',
        icon: 'heart'
    },
    {
        id: 'legacy',
        stat: '25+ Years',
        title: 'Serving Devotees Since 2000',
        description: 'Trusted by millions of families and seekers across more than 120 countries with authentic temple rituals.',
        icon: 'award'
    },
    {
        id: 'global',
        stat: '120+ Countries',
        title: 'Join from Anywhere Worldwide',
        description: 'We perform the sacred ritual at the temple shrine — you receive divine blessings, Prasad, and peace of mind at home.',
        icon: 'globe'
    },
    {
        id: 'privacy',
        stat: '100% Private',
        title: 'Your Details Stay Safe',
        description: 'Never shared. Never sold. Your personal and Sankalpam details are used strictly for your sacred rituals.',
        icon: 'lock'
    }
];
function PromiseIcon({ type }) {
    const cls = 'h-6 w-6';
    switch(type){
        case 'target':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                className: cls,
                strokeWidth: 1.9
            }, void 0, false, {
                fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                lineNumber: 76,
                columnNumber: 14
            }, this);
        case 'flame':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                className: cls,
                strokeWidth: 1.9
            }, void 0, false, {
                fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                lineNumber: 78,
                columnNumber: 14
            }, this);
        case 'heart':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2d$handshake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HeartHandshake$3e$__["HeartHandshake"], {
                className: cls,
                strokeWidth: 1.9
            }, void 0, false, {
                fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                lineNumber: 80,
                columnNumber: 14
            }, this);
        case 'award':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                className: cls,
                strokeWidth: 1.9
            }, void 0, false, {
                fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                lineNumber: 82,
                columnNumber: 14
            }, this);
        case 'globe':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                className: cls,
                strokeWidth: 1.9
            }, void 0, false, {
                fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                lineNumber: 84,
                columnNumber: 14
            }, this);
        case 'lock':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                className: cls,
                strokeWidth: 1.9
            }, void 0, false, {
                fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                lineNumber: 86,
                columnNumber: 14
            }, this);
    }
}
function WhyChooseSection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "py-10 lg:py-12 bg-[#FFF3DB]/75",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
            className: "px-3 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center mb-12 sm:mb-14",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                    className: "hidden sm:block h-5 w-12"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#8E1A26] dark:text-[#FFE08A] leading-tight text-balance",
                                    children: "Why Choose AstroVed"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 97,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                    className: "hidden sm:block h-5 w-12",
                                    flip: true
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 100,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-xs sm:text-sm font-medium text-[#5A3F31] dark:text-[#D8F2F7]",
                            children: "Trusted devotion paired with modern care for seekers worldwide"
                        }, void 0, false, {
                            fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                    lineNumber: 94,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-11 pt-2",
                    children: PROMISE_ITEMS.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].article, {
                            initial: {
                                opacity: 0,
                                y: 14
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true,
                                amount: 0.1
                            },
                            transition: {
                                duration: 0.28,
                                delay: idx * 0.05
                            },
                            className: "group relative flex flex-col items-center text-center rounded-[26px] border-2 border-[#DFB65F]/85 dark:border-[#F6CB6B]/50 bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF7] to-[#FFF6E3] dark:from-[#1C7487] dark:to-[#135B6B] px-6 pt-11 pb-7 shadow-[0_16px_36px_-20px_rgba(120,74,22,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89234] hover:shadow-[0_22px_42px_-18px_rgba(196,138,34,0.45)]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute -top-7 left-1/2 -translate-x-1/2 h-14 w-14 rounded-full border-[3px] border-[#FFF9F0] dark:border-[#135B6B] crimson-cta-gradient dark:bg-none dark:bg-[#F6CB6B] text-[#FFE08A] dark:text-[#0B3A46] shadow-[0_8px_20px_-6px_rgba(142,26,38,0.55)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PromiseIcon, {
                                        type: item.icon
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                        lineNumber: 119,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 118,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pointer-events-none absolute inset-2 rounded-[20px] border border-[#E5BC64]/35 dark:border-[#F6CB6B]/20",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 123,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative z-10 inline-flex items-center rounded-full border border-[#E5BC64]/80 dark:border-[#F6CB6B]/45 bg-[#FFF5DF] dark:bg-[#0D4A58]/75 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8E1A26] dark:text-[#FFE08A]",
                                    children: item.stat
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 129,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "relative z-10 mt-3 font-display text-lg sm:text-[1.2rem] font-bold text-[#2B1B14] dark:text-[#FFF9EE] leading-snug",
                                    children: item.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 133,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative z-10 my-3 flex items-center gap-2 w-24",
                                    "aria-hidden": "true",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "h-px flex-1 bg-gradient-to-r from-transparent to-[#D69E3A]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                            lineNumber: 142,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "h-1.5 w-1.5 rotate-45 bg-[#C89234] dark:bg-[#F6CB6B]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                            lineNumber: 143,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "h-px flex-1 bg-gradient-to-l from-transparent to-[#D69E3A]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                            lineNumber: 144,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 138,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "relative z-10 text-xs sm:text-[13.5px] leading-relaxed text-[#5C4133] dark:text-[#DDF3F7]",
                                    children: item.description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                                    lineNumber: 147,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                            lineNumber: 109,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/home/WhyChooseSection.tsx",
                    lineNumber: 107,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/home/WhyChooseSection.tsx",
            lineNumber: 93,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/home/WhyChooseSection.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
}),"[project]/src/config/homeTemples.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HOME_FAQS",
    ()=>HOME_FAQS,
    "HOME_TEMPLES",
    ()=>HOME_TEMPLES,
    "WHY_CHOOSE_ASTROVED",
    ()=>WHY_CHOOSE_ASTROVED,
    "fetchHomeTemples",
    ()=>fetchHomeTemples
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/assets.ts [app-ssr] (ecmascript)");
;
const HOME_TEMPLES = [
    {
        id: 2110,
        slug: 'ketu',
        name: 'Ketu Bhagavan Temple',
        deity: 'Lord Ketu',
        imageKey: 'sanctum'
    },
    {
        id: 2111,
        slug: 'lakshmi-narayan',
        name: 'Lakshmi Narayana Temple',
        deity: 'Lord Lakshmi Narayana',
        imageKey: 'pooja'
    },
    {
        id: 2112,
        slug: 'budhan-bhagavan-temple',
        name: 'Budhan Bhagavan Temple',
        deity: 'Lord Mercury (Budha)',
        imageKey: 'sanctum'
    },
    {
        id: 2113,
        slug: 'rahu-bhagavan-temple',
        name: 'Rahu Bhagavan Temple',
        deity: 'Lord Rahu',
        imageKey: 'sanctum'
    },
    {
        id: 2114,
        slug: 'guru-bhagavan-temple',
        name: 'Guru Bhagavan Temple',
        deity: 'Lord Jupiter (Guru)',
        imageKey: 'sanctum'
    },
    {
        id: 2115,
        slug: 'chevvai-bhagavan-temple',
        name: 'Chevvai Bhagavan Temple',
        deity: 'Lord Mars (Mangal)',
        imageKey: 'homa'
    },
    {
        id: 2116,
        slug: 'sukra-bhagavan-temple',
        name: 'Shukra Bhagavan Temple',
        deity: 'Lord Venus (Shukra)',
        imageKey: 'pooja'
    },
    {
        id: 2117,
        slug: 'chandra-bhagavan-temple',
        name: 'Chandra Bhagavan Temple',
        deity: 'Lord Moon (Chandra)',
        imageKey: 'abhishekam'
    },
    {
        id: 2118,
        slug: 'shani-bhagavan-temple',
        name: 'Shani Bhagavan Temple',
        deity: 'Lord Saturn (Shani)',
        imageKey: 'sanctum'
    },
    {
        id: 2119,
        slug: 'surya-bhagavan-temple',
        name: 'Surya Bhagavan Temple',
        deity: 'Lord Sun (Surya)',
        imageKey: 'homa'
    }
].map((t)=>({
        id: t.id,
        slug: t.slug,
        name: t.name,
        deity: t.deity,
        imageUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAstroVedTempleImage"])(t.slug) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleArtwork"])(t.slug, t.imageKey),
        fallbackImage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleArtwork"])(t.slug, t.imageKey),
        subtitle: 'AstroVed Temple Service'
    }));
async function fetchHomeTemples(apiUrl) {
    if (apiUrl) {
        const res = await fetch(apiUrl, {
            headers: {
                Accept: 'application/json'
            }
        });
        if (!res.ok) {
            throw new Error(`Failed to fetch temples (${res.status})`);
        }
        const payload = await res.json();
        return Array.isArray(payload) ? payload.slice(0, 10) : HOME_TEMPLES;
    }
    return HOME_TEMPLES;
}
const WHY_CHOOSE_ASTROVED = [
    {
        id: 'legacy',
        stat: '25+ Yrs',
        title: 'Legacy of 25 Years',
        detail: 'Serving global devotees with authentic Vedic temple traditions since 2000.',
        icon: 'legacy'
    },
    {
        id: 'millions',
        stat: '10M+',
        title: 'Trusted by Millions',
        detail: 'Beloved by families and seekers across more than 120 countries worldwide.',
        icon: 'millions'
    },
    {
        id: 'priests',
        stat: 'Agama',
        title: 'Expert Vedic Priests',
        detail: 'Experienced temple priests trained in sacred Agamic chanting and rituals.',
        icon: 'priests'
    },
    {
        id: 'rating',
        stat: '4.8 / 5',
        title: '4.8/5 Global Rating',
        detail: 'Consistently appreciated for devotion, timeliness, and heartfelt care.',
        icon: 'rating'
    },
    {
        id: 'privacy',
        stat: '100%',
        title: '100% Data Privacy',
        detail: 'Your Sankalpa details and personal information remain strictly confidential.',
        icon: 'privacy'
    }
];
const HOME_FAQS = [
    {
        question: 'How do temple services work if I cannot visit in person?',
        answer: 'Trained Vedic priests perform your chosen Abhishekam, Homa, or Pooja right at the temple shrine on your behalf, reciting your name and birth star (Nakshatra) during the Sankalpa prayer.'
    },
    {
        question: 'What rituals are available inside each temple page?',
        answer: 'Every temple offers authentic Pooja (Archana), Abhishekam (sacred hydration ceremonies), and Homa (sacred fire labs) with flexible durations from single-day to 365-day offerings and live pricing.'
    },
    {
        question: 'Can I book a ritual for my family or someone living abroad?',
        answer: 'Yes. You can include family members in your Sankalpa regardless of where they live, and choose your preferred currency directly inside the temple details page.'
    },
    {
        question: 'Is my personal and Sankalpa information kept private?',
        answer: 'Absolutely. We uphold 100% data privacy—your name, birth star, and contact details are used solely to conduct your ritual and send updates.'
    },
    {
        question: 'How can I browse all 49 sacred temples?',
        answer: 'Tap the Explore All Temples button in the hero or below the featured shrines to expand all 49 temples right on this page, or type any deity or temple name in the search box.'
    },
    {
        question: 'What is the difference between Pooja, Abhishekam, and Homa?',
        answer: 'Pooja involves Vedic chanting and flower/lamp offerings to invoke a deity’s blessings. Abhishekam is a sacred hydration ceremony bathing the deity with water, milk, honey, or sandalwood paste. Homa is a sacred fire lab where offerings are made into consecrated fire accompanied by Vedic mantras.'
    },
    {
        question: 'When will my ritual be performed after booking?',
        answer: 'Once your booking is confirmed, our temple priests schedule and perform the ritual on the auspicious day or across the duration you selected (single day, 7 days, 48 days, or up to 365 days).'
    },
    {
        question: 'Will I receive updates or Prasad after the ritual?',
        answer: 'Yes. Depending on the selected service package, devotees receive ritual completion updates and consecrated Prasad (sacred ash, kumkum, or offerings) as per temple availability.'
    }
];
}),"[project]/src/config/productConfig.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CURRENCY_OPTIONS",
    ()=>CURRENCY_OPTIONS,
    "GLOBAL_RITUAL_PRODUCT_IDS",
    ()=>GLOBAL_RITUAL_PRODUCT_IDS,
    "RITUAL_CATEGORY_META",
    ()=>RITUAL_CATEGORY_META,
    "VERIFIED_PRODUCT_IDS",
    ()=>VERIFIED_PRODUCT_IDS
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/assets.ts [app-ssr] (ecmascript)");
;
const VERIFIED_PRODUCT_IDS = {
    ketu: {
        abhishekam: [
            66175
        ],
        pooja: [
            99
        ],
        homa: [
            59
        ],
        special: [
            66175,
            59
        ]
    },
    lakshmiNarayana: {
        abhishekam: [
            65453
        ],
        pooja: [
            65449
        ],
        homa: [
            72
        ],
        special: [
            65453,
            72
        ]
    },
    vyasaDraupadi: {
        pooja: [
            64679
        ],
        abhishekam: [
            64680
        ],
        homa: [
            65323
        ],
        special: [
            64680,
            65323
        ]
    }
};
const GLOBAL_RITUAL_PRODUCT_IDS = {
    abhishekam: [
        66175,
        65453,
        64680
    ],
    homa: [
        59,
        72,
        65323
    ],
    pooja: [
        99,
        65449,
        64679
    ],
    special: [
        59,
        72,
        65323,
        66175,
        65453,
        64680,
        99,
        65449,
        64679
    ]
};
const RITUAL_CATEGORY_META = [
    {
        key: 'abhishekam',
        title: 'Abhishekam',
        subtitle: 'Sacred Hydration Rituals',
        description: 'Eight auspicious offerings including milk, honey, rose water, and sandalwood paste bathed over consecrated deities.',
        image: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GENERATED_ASSETS"].categoryAbhishekam
    },
    {
        key: 'homa',
        title: 'Homa',
        subtitle: 'Vedic Fire Labs',
        description: 'Traditional sacred fire ceremonies invoking planetary harmony, obstacle removal, and enduring abundance.',
        image: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GENERATED_ASSETS"].categoryHoma
    },
    {
        key: 'pooja',
        title: 'Pooja',
        subtitle: 'Daily Archana & Offerings',
        description: 'Dedicated Vedic prayers performed on your behalf across 7 to 365 days at consecrated temple sanctums.',
        image: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GENERATED_ASSETS"].categoryPooja
    },
    {
        key: 'special',
        title: 'Special Services',
        subtitle: 'Combined Temple Remedies',
        description: 'Curated multi-ritual packages pairing fire labs with extended hydration ceremonies for milestone prayers.',
        image: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GENERATED_ASSETS"].categorySpecial
    }
];
const CURRENCY_OPTIONS = [
    {
        code: 'INR',
        label: 'INR (₹)',
        symbol: '₹'
    },
    {
        code: 'USD',
        label: 'USD ($)',
        symbol: 'US $'
    },
    {
        code: 'EUR',
        label: 'EUR (€)',
        symbol: '€'
    },
    {
        code: 'GBP',
        label: 'GBP (£)',
        symbol: '£'
    },
    {
        code: 'SGD',
        label: 'SGD (S$)',
        symbol: 'S$'
    }
];
}),"[project]/src/config/templeConfig.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ALL_TEMPLES",
    ()=>ALL_TEMPLES,
    "TEMPLE_TRADITIONS",
    ()=>TEMPLE_TRADITIONS
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/productConfig.ts [app-ssr] (ecmascript)");
;
const DEFAULT_PROCEDURE = [
    {
        step: '01',
        title: 'Select Your Sacred Ritual',
        description: 'Choose Abhishekam, Homa, or Pooja along with your preferred offering medium and duration.'
    },
    {
        step: '02',
        title: 'Share Your Sankalpa Intent',
        description: 'Provide your name, birth star (Nakshatra), and prayer intention during checkout so priests recite your lineage.'
    },
    {
        step: '03',
        title: 'Performed by Temple Priests',
        description: 'Vedic scholars perform the ritual at the auspicious hour in accordance with traditional Agama scriptures.'
    },
    {
        step: '04',
        title: 'Confirmation & Blessed Prasadam',
        description: 'Receive ritual completion confirmation through your AstroVed account along with sacred prasadam delivery where eligible.'
    }
];
function createBenefits(deity, focus) {
    return [
        {
            title: 'Karmic Alignment',
            description: `Invoke the serene grace of ${deity} to dissolve lingering obstacles and clarify your path forward.`,
            icon: 'compass'
        },
        {
            title: 'Spiritual Protection',
            description: `Traditional chants shield your household with steadiness, calm resilience, and ${focus}.`,
            icon: 'shield'
        },
        {
            title: 'Clarity & Wisdom',
            description: 'Steady daily offerings cultivate discernment, inner stillness, and balanced decision-making.',
            icon: 'sun'
        },
        {
            title: 'Family Well-Being',
            description: 'Shared family Sankalpa prayers nourish harmony, mutual understanding, and gratitude at home.',
            icon: 'heart'
        }
    ];
}
function createFaqs(templeName, deity) {
    return [
        {
            question: `How are rituals performed at ${templeName}?`,
            answer: `Experienced Vedic priests conduct your chosen Abhishekam, Homa, or Pooja in the consecrated presence of ${deity}, reciting your name and birth star (Nakshatra) during the Sankalpa vow.`
        },
        {
            question: 'Are prices updated directly from the AstroVed catalog?',
            answer: 'Yes. For verified shrines, package durations, offering mediums, and currency pricing are loaded live from the official AstroVed product webservice in INR, USD, EUR, GBP, or SGD.'
        },
        {
            question: 'Can I book a ritual for family members living abroad?',
            answer: 'Certainly. Vedic proxy rituals are performed remotely on behalf of devotees worldwide regardless of time zone or location.'
        },
        {
            question: 'Which duration should I choose for Pooja or Abhishekam?',
            answer: 'Short schedules such as 7, 9, or 11 days suit focused prayers during planetary transits, while 48-day (one mandala), 108-day, or 365-day packages support sustained devotional practice.'
        }
    ];
}
const TEMPLE_SEEDS = [
    // Featured Live Verified Shrines
    {
        id: 2110,
        slug: 'ketu',
        name: 'Ketu Bhagavan Temple',
        deity: 'Lord Ketu (Descending Node)',
        tradition: 'Navagraha',
        location: 'Keezhperumpallam Tradition · Tamil Nadu',
        shortDescription: 'Premier shrine for spiritual awakening, ancestral balance, and clearing sudden karmic hurdles.',
        aboutDescription: 'Ketu governs spiritual insight, detachment from material restlessness, and deep inner transformation. Daily Abhishekam, Pooja, and Fire Lab ceremonies dedicated to Ketu help soothe planetary afflictions, strengthen intuition, and invite steady clarity.',
        imageKey: 'sanctum',
        focus: 'deep spiritual insight',
        featured: true,
        liveProductIds: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VERIFIED_PRODUCT_IDS"].ketu
    },
    {
        id: 1520,
        slug: 'lakshmi-narayan',
        name: 'Lakshmi Narayana Temple',
        deity: 'Lord Narayana & Goddess Lakshmi',
        tradition: 'Vishnu & Krishna',
        location: 'Vellore & Chennai Sanctum Tradition · Tamil Nadu',
        shortDescription: 'Revered dual shrine invoking enduring wealth, marital harmony, and sustaining divine protection.',
        aboutDescription: 'Worshipping Lord Vishnu alongside Goddess Lakshmi unites preservation with abundance. Their combined temple rituals are traditionally sought for family prosperity, debt relief, harmonious partnerships, and lasting peace of mind.',
        imageKey: 'pooja',
        focus: 'abundant grace and stability',
        featured: true,
        liveProductIds: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VERIFIED_PRODUCT_IDS"].lakshmiNarayana
    },
    // Remaining 47 Authentic AstroVed Temple Shrines
    {
        id: 2015,
        slug: 'budhan-bhagavan-temple',
        name: 'Budhan Bhagavan Temple',
        deity: 'Lord Budha (Mercury)',
        tradition: 'Navagraha',
        location: 'Thiruvenkadu Tradition · Tamil Nadu',
        shortDescription: 'Invokes sharp intellect, articulate communication, and prosperity in trade and learning.',
        aboutDescription: 'Dedicated to Mercury, the planetary ruler of wisdom, commerce, and speech. Sacred Budha offerings support students, analysts, writers, and entrepreneurs seeking clear judgment.',
        imageKey: 'pooja',
        focus: 'clarity of speech and intellect'
    },
    {
        id: 2062,
        slug: 'rahu-bhagavan-temple',
        name: 'Rahu Bhagavan Temple',
        deity: 'Lord Rahu (Ascending Node)',
        tradition: 'Navagraha',
        location: 'Thirunageswaram Tradition · Tamil Nadu',
        shortDescription: 'Balances ambitious desires, foreign opportunities, and relief from Rahu planetary transits.',
        aboutDescription: 'Rahu governs innovation, unconventional breakthroughs, and worldly ascent. Regular Abhishekam and Homa rituals calm restlessness and direct Rahu’s energy toward constructive growth.',
        imageKey: 'homa',
        focus: 'calm ambition and foresight',
        featured: true
    },
    {
        id: 2027,
        slug: 'guru-bhagavan-temple',
        name: 'Guru Bhagavan Temple',
        deity: 'Lord Brihaspati (Jupiter)',
        tradition: 'Navagraha',
        location: 'Alangudi Tradition · Tamil Nadu',
        shortDescription: 'Honors the celestial preceptor for wisdom, higher education, auspicious marriage, and fortune.',
        aboutDescription: 'Jupiter is revered as the great benefic of Vedic astrology. Offerings at the Guru shrine foster spiritual guidance, healthy children, ethical leadership, and enduring good fortune.',
        imageKey: 'special',
        focus: 'wisdom and expanding fortune',
        featured: true
    },
    {
        id: 2039,
        slug: 'chevvai-bhagavan-temple',
        name: 'Chevvai Bhagavan Temple',
        deity: 'Lord Mangal (Mars)',
        tradition: 'Navagraha',
        location: 'Vaitheeswaran Koil Tradition · Tamil Nadu',
        shortDescription: 'Bestows vitality, courage, land prosperity, and harmony during Mars or Kuja afflictions.',
        aboutDescription: 'Mars embodies disciplined action, resilience, and protective strength. Traditional prayers appease Mars imbalances, supporting property matters, energy recovery, and confident resolve.',
        imageKey: 'homa',
        focus: 'courage and vitality'
    },
    {
        id: 2050,
        slug: 'sukra-bhagavan-temple',
        name: 'Shukra Bhagavan Temple',
        deity: 'Lord Shukra (Venus)',
        tradition: 'Navagraha',
        location: 'Kanjanur Tradition · Tamil Nadu',
        shortDescription: 'Attracts artistic refinement, relational warmth, comfort, and balanced luxury.',
        aboutDescription: 'Venus governs devotion, beauty, partnerships, and material ease. Worshipping Shukra invites affection, creative inspiration, and graceful prosperity.',
        imageKey: 'pooja',
        focus: 'harmony and refined grace'
    },
    {
        id: 2071,
        slug: 'chandra-bhagavan-temple',
        name: 'Chandra Bhagavan Temple',
        deity: 'Lord Chandra (Moon)',
        tradition: 'Navagraha',
        location: 'Thingaloor Tradition · Tamil Nadu',
        shortDescription: 'Nurtures emotional serenity, restful sleep, intuition, and maternal well-being.',
        aboutDescription: 'The Moon presides over the mind and emotional tides. Chandra Abhishekam using milk and sacred water cultivates calm focus and gentle reassurance.',
        imageKey: 'abhishekam',
        focus: 'emotional calm and steadiness'
    },
    {
        id: 2079,
        slug: 'shani-bhagavan-temple',
        name: 'Shani Bhagavan Temple',
        deity: 'Lord Shani (Saturn)',
        tradition: 'Navagraha',
        location: 'Thirunallar Tradition · Karaikal',
        shortDescription: 'Eases Sade Sati and Saturn transits through patience, justice, and disciplined grace.',
        aboutDescription: 'Saturn rewards perseverance, humility, and ethical duty. Devotees offer prayers to Shani Bhagavan to lighten karmic delays and build lasting career foundations.',
        imageKey: 'special',
        focus: 'resilience and steady justice',
        featured: true
    },
    {
        id: 2087,
        slug: 'surya-bhagavan-temple',
        name: 'Surya Bhagavan Temple',
        deity: 'Lord Surya (Sun)',
        tradition: 'Navagraha',
        location: 'Suriyanar Koil Tradition · Tamil Nadu',
        shortDescription: 'Illuminates leadership, radiant health, self-assurance, and auspicious vitality.',
        aboutDescription: 'As the soul of the solar system, Surya sustains vigor, authority, and clarity. Sunrise rituals honor the Sun deity for renewed energy and dignified recognition.',
        imageKey: 'hero',
        focus: 'radiant vitality and leadership'
    },
    {
        id: 83,
        slug: 'ganesha-statue',
        name: 'Ganesha Temple',
        deity: 'Lord Maha Ganapati',
        tradition: 'Ganesha',
        location: 'AstroVed Sanctum · Chennai',
        shortDescription: 'First-invoked remover of obstacles for new ventures, journeys, and serene beginnings.',
        aboutDescription: 'Every auspicious Vedic undertaking opens with salutations to Lord Ganesha. Regular Pooja and Abhishekam clear hidden impediments and awaken grounded wisdom.',
        imageKey: 'sanctum',
        focus: 'smooth new beginnings',
        featured: true
    },
    {
        id: 922,
        slug: 'vyasa-draupadi',
        name: 'Vyasa Draupadi Temple',
        deity: 'Sage Vyasa & Draupadi',
        tradition: 'Siddhas & Guardians',
        location: 'AstroVed Sanctum · Chennai',
        shortDescription: 'Sacred shrine dedicated to scriptural wisdom, righteous courage, and karmic protection.',
        aboutDescription: 'Honoring the compiler of the Vedas alongside Draupadi’s unwavering devotion brings resolute strength, eloquence, and clarity through demanding chapters of life.',
        imageKey: 'pooja',
        focus: 'righteous courage and wisdom',
        featured: true,
        liveProductIds: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["VERIFIED_PRODUCT_IDS"].vyasaDraupadi
    },
    {
        id: 241,
        slug: 'shiva-lingam',
        name: 'Shiva Lingam Temple',
        deity: 'Lord Shiva',
        tradition: 'Shiva & Muruga',
        location: 'AstroVed Sanctum · Chennai',
        shortDescription: 'Ancient lingam worship for deep peace, dissolution of negativity, and spiritual liberation.',
        aboutDescription: 'The sacred Shiva Lingam symbolizes boundless stillness and cosmic renewal. Traditional Abhishekam offerings of milk, water, and bilva leaves bring profound calm.',
        imageKey: 'abhishekam',
        focus: 'inner stillness and renewal',
        featured: true
    },
    {
        id: 1565,
        slug: 'navagraha',
        name: 'Navagraha Temple',
        deity: 'Nine Planetary Deities',
        tradition: 'Navagraha',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Unified planetary altar offering harmonized prayers across all nine celestial influences.',
        aboutDescription: 'When multiple planetary periods overlap, devotees turn to the collective Navagraha sanctum to restore balance across health, career, finances, and family life.',
        imageKey: 'hero',
        focus: 'complete planetary harmony',
        featured: true
    },
    {
        id: 657,
        slug: 'dhanvantri',
        name: 'Dhanvantri Temple',
        deity: 'Lord Dhanvantri',
        tradition: 'Vishnu & Krishna',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Divine physician shrine prayed to for restorative wellness, longevity, and vitality.',
        aboutDescription: 'Lord Dhanvantri embodies the healing science of Ayurveda. Offerings seek recovery strength, preventive balance, and dedicated guidance for caregivers.',
        imageKey: 'abhishekam',
        focus: 'restorative wellness and vitality'
    },
    {
        id: 703,
        slug: 'nandi',
        name: 'Nandi Temple',
        deity: 'Lord Nandi',
        tradition: 'Shiva & Muruga',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Shiva’s sacred gatekeeper honored for steadfast devotion, patience, and swift prayers.',
        aboutDescription: 'Devotees whisper their heartfelt prayers to Nandi, believing his unwavering focus carries sincere intentions directly into Lord Shiva’s grace.',
        imageKey: 'special',
        focus: 'patient, steadfast devotion'
    },
    {
        id: 256,
        slug: 'varahi-devi',
        name: 'Varahi Amman Temple',
        deity: 'Goddess Varahi',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Fierce yet compassionate guardian deity protecting prosperity, land, and mental resolve.',
        aboutDescription: 'One of the seven Matrikas, Varahi Amman is worshipped during twilight hours for fearless protection, legal clarity, and grounded abundance.',
        imageKey: 'homa',
        focus: 'fearless protective grace'
    },
    {
        id: 709,
        slug: 'pratyangira-devi',
        name: 'Pratyangira Devi Temple',
        deity: 'Goddess Maha Pratyangira',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Revered sanctum invoked to neutralize negativity, restore peace, and safeguard truth.',
        aboutDescription: 'Goddess Pratyangira represents supreme moral justice and serene transformation of heavy energy into steady spiritual clarity.',
        imageKey: 'homa',
        focus: 'peaceful transformation'
    },
    {
        id: 812,
        slug: 'lakshmi-devi',
        name: 'Lakshmi Devi Temple',
        deity: 'Goddess Maha Lakshmi',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Sanctum of auspicious abundance, gratitude, radiant grace, and household prosperity.',
        aboutDescription: 'Devotees honor Goddess Lakshmi with lotus offerings, kumkum archana, and ghee lamps to welcome ethical wealth and generous harmony.',
        imageKey: 'pooja',
        focus: 'auspicious prosperity',
        featured: true
    },
    {
        id: 720,
        slug: 'murugan',
        name: 'Muruga Temple',
        deity: 'Lord Subramanya (Muruga)',
        tradition: 'Shiva & Muruga',
        location: 'Six Abodes Tradition · Tamil Nadu',
        shortDescription: 'Beloved South Indian deity of valor, sharp discernment, victory, and youthful grace.',
        aboutDescription: 'Carrying the golden Vel of supreme wisdom, Lord Muruga helps devotees rise above doubt, resolve disputes, and act with serene conviction.',
        imageKey: 'sanctum',
        focus: 'discernment and victory',
        featured: true
    },
    {
        id: 729,
        slug: 'maha-vishnu',
        name: 'Maha Vishnu Temple',
        deity: 'Lord Maha Vishnu',
        tradition: 'Vishnu & Krishna',
        location: 'Divya Desam Tradition · Tamil Nadu',
        shortDescription: 'All-sustaining protector worshipped for stability, righteous success, and serene order.',
        aboutDescription: 'Sacred Tulsi garlands and Vaishnava chants invoke Maha Vishnu’s steady preservation across family milestones, career shifts, and spiritual growth.',
        imageKey: 'sanctum',
        focus: 'sustaining peace and order'
    },
    {
        id: 646,
        slug: 'goddess-angali',
        name: 'Goddess Angali Temple',
        deity: 'Goddess Angali',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Primeval Shakti shrine praised for awakening inner courage and clearing ancestral blocks.',
        aboutDescription: 'Goddess Angali represents raw compassionate awakening, helping sincere seekers step beyond fear into decisive inner peace.',
        imageKey: 'special',
        focus: 'awakening inner strength'
    },
    {
        id: 264,
        slug: 'shreem-brzee-lakshmi',
        name: 'Shreem Brzee Lakshmi Temple',
        deity: 'Goddess Shreem Brzee Lakshmi',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Chennai',
        shortDescription: 'Dedicated mantra-sound sanctum focused on modern wealth consciousness and grace.',
        aboutDescription: 'Combining the classical seed syllable Shreem with Brzee, this unique sanctum hosts sustained Abhishekam and archana offerings for uplifting abundance.',
        imageKey: 'pooja',
        focus: 'uplifted abundance mindset'
    },
    {
        id: 839,
        slug: 'ganesha-anjenaya',
        name: 'Ganesha Anjaneya Temple',
        deity: 'Lord Ganesha & Lord Hanuman',
        tradition: 'Ganesha',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Combined shrine uniting obstacle removal with unwavering strength and humble service.',
        aboutDescription: 'Ideal for students, professionals, and travelers wishing to move ahead cleanly with both wise planning and tireless determination.',
        imageKey: 'special',
        focus: 'wise planning and stamina'
    },
    {
        id: 821,
        slug: 'saraswati',
        name: 'Saraswati Temple',
        deity: 'Goddess Saraswati',
        tradition: 'Divine Feminine',
        location: 'Koothanur Tradition · Tamil Nadu',
        shortDescription: 'Shrine of learning, music, fine arts, clarity of thought, and inspired expression.',
        aboutDescription: 'Dressed in pure ivory and seated upon a lotus, Goddess Saraswati blesses students, creators, educators, and lifelong learners with lucid comprehension.',
        imageKey: 'pooja',
        focus: 'creative mastery and learning'
    },
    {
        id: 638,
        slug: 'agastya-rishi',
        name: 'Agastya Rishi Temple',
        deity: 'Sage Agastya',
        tradition: 'Siddhas & Guardians',
        location: 'Pothigai Hills Tradition · Tamil Nadu',
        shortDescription: 'Ancient Siddha master revered for Nadi wisdom, healing herbs, and compassionate guidance.',
        aboutDescription: 'Father of Tamil Siddha tradition and master of sacred medicine, Sage Agastya guides devotees seeking authentic mentorship and spiritual depth.',
        imageKey: 'abhishekam',
        focus: 'mentorship and healing wisdom'
    },
    {
        id: 269,
        slug: 'bala-tripura-sundari',
        name: 'Bala Tripurasundari Temple',
        deity: 'Goddess Bala Tripurasundari',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Graceful youthful form of the Divine Mother radiating joy, intuition, and kindness.',
        aboutDescription: 'Beloved by families and spiritual seekers alike, Goddess Bala invites gentle protection, artistic delight, and heartfelt optimism.',
        imageKey: 'pooja',
        focus: 'joyful grace and intuition'
    },
    {
        id: 670,
        slug: 'chakrathalwar',
        name: 'Chakrathalwar Temple',
        deity: 'Lord Sudarshana Chakrathalwar',
        tradition: 'Vishnu & Krishna',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Radiant discus shrine offering brisk protection, fairness, and resolution of delays.',
        aboutDescription: 'Lord Sudarshana embodies Vishnu’s luminous protective energy, traditionally invoked for courageous turnaround and swift clarity.',
        imageKey: 'homa',
        focus: 'luminous protection'
    },
    {
        id: 779,
        slug: 'ayyappa',
        name: 'Ayyappa Temple',
        deity: 'Lord Ayyappa (Dharma Sastha)',
        tradition: 'Shiva & Muruga',
        location: 'Sabarimala Tradition · Kerala & TN',
        shortDescription: 'Shrine of disciplined living, righteous character, and humble unity across devotees.',
        aboutDescription: 'Uniting the grace of Shiva and Vishnu, Lord Ayyappa inspires austerity, compassion, and balanced steadiness in modern life.',
        imageKey: 'special',
        focus: 'disciplined righteous living'
    },
    {
        id: 792,
        slug: 'shirdi-sai-baba',
        name: 'Shirdi Sai Baba Temple',
        deity: 'Dattatreya Shirdi Sai Baba',
        tradition: 'Siddhas & Guardians',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Sanctum of Shraddha and Saburi — unwavering faith and calm patience for every home.',
        aboutDescription: 'Prayers to Shirdi Sai Baba comfort seeking hearts, bridge differences, and encourage quiet generosity and perseverance.',
        imageKey: 'pooja',
        focus: 'faith and calm patience'
    },
    {
        id: 997,
        slug: 'siddhi-buddhi-ganapathi',
        name: 'Siddhi Buddhi Ganapati Temple',
        deity: 'Lord Ganesha with Siddhi & Buddhi',
        tradition: 'Ganesha',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Honors accomplishment (Siddhi) paired with discerning intellect (Buddhi).',
        aboutDescription: 'Flanked by his divine consorts, this form of Ganesha aligns hard work with clear foresight so goals ripen naturally and peacefully.',
        imageKey: 'sanctum',
        focus: 'accomplishment with wisdom'
    },
    {
        id: 1467,
        slug: 'lord-kuber',
        name: 'Lord Kubera Temple',
        deity: 'Lord Kubera',
        tradition: 'Siddhas & Guardians',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Celestial treasurer sanctum prayed to for responsible stewardship and asset preservation.',
        aboutDescription: 'Worship of Kubera nurtures disciplined financial habits, honest wealth retention, and auspicious protection for family savings.',
        imageKey: 'special',
        focus: 'wise stewardship and reserves'
    },
    {
        id: 1448,
        slug: 'hayagriva',
        name: 'Hayagriva Temple',
        deity: 'Lord Lakshmi Hayagriva',
        tradition: 'Vishnu & Krishna',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Supreme patron of memory, focus, academic excellence, and higher scholarship.',
        aboutDescription: 'Invoked before exams, research milestones, and important writing, Lord Hayagriva sharpens recall and clears mental fatigue.',
        imageKey: 'pooja',
        focus: 'memory and sharp scholarship'
    },
    {
        id: 1427,
        slug: 'maa-durga',
        name: 'Durga Devi Temple',
        deity: 'Goddess Maha Durga',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Protective Mother sanctum renewing bravery, dignity, and triumph over hardship.',
        aboutDescription: 'Lighting ghee lamps and offering red hibiscus to Durga cultivates fearless grace and shields families during uncertain seasons.',
        imageKey: 'homa',
        focus: 'fearless dignity and grace'
    },
    {
        id: 1475,
        slug: 'kaala-bhairava',
        name: 'Kala Bhairava Temple',
        deity: 'Lord Kala Bhairava',
        tradition: 'Shiva & Muruga',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Guardian of sacred time helping devotees value each moment and overcome hesitation.',
        aboutDescription: 'Traditionally worshipped on Ashtami days, Kala Bhairava encourages timely action, accountability, and freedom from lingering anxiety.',
        imageKey: 'special',
        focus: 'timely action and composure'
    },
    {
        id: 1442,
        slug: 'hanuman',
        name: 'Hanuman Temple',
        deity: 'Lord Anjaneya (Hanuman)',
        tradition: 'Siddhas & Guardians',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Symbol of boundless devotion, vitality, loyalty, and calm fearlessness.',
        aboutDescription: 'Prayers to Lord Hanuman fortify physical endurance, protect travelers, and awaken cheerful service under challenging circumstances.',
        imageKey: 'homa',
        focus: 'endurance and serene courage'
    },
    {
        id: 1484,
        slug: 'heramba-ganapati',
        name: 'Heramba Ganapati Temple',
        deity: 'Five-Faced Heramba Ganapati',
        tradition: 'Ganesha',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Rare lion-mounted five-faced Ganesha worshipped for gentle protection of loved ones.',
        aboutDescription: 'Heramba Ganapati watches over all five directions, offering reassurance, balanced judgment, and steady household peace.',
        imageKey: 'sanctum',
        focus: 'all-round family protection'
    },
    {
        id: 1673,
        slug: 'lord-bala-murugan',
        name: 'Bala Muruga Temple',
        deity: 'Lord Bala Subramanya',
        tradition: 'Shiva & Muruga',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Child-form Muruga radiating fresh curiosity, joyful vitality, and auspicious blessings.',
        aboutDescription: 'Families offer prayers to Bala Muruga for the well-being, confidence, and bright growth of younger generations.',
        imageKey: 'abhishekam',
        focus: 'joyful vitality and growth'
    },
    {
        id: 1668,
        slug: 'kamadhenu-cow',
        name: 'Kamadhenu Temple',
        deity: 'Sacred Kamadhenu',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Gentle emblem of nourishment, gratitude, generosity, and fulfilled heartfelt wishes.',
        aboutDescription: 'Honoring Kamadhenu celebrates selfless giving, abundance rooted in kindness, and serene domestic harmony.',
        imageKey: 'pooja',
        focus: 'gratitude and gentle nourishment'
    },
    {
        id: 1657,
        slug: 'maha-meru',
        name: 'Maha Meru Temple',
        deity: 'Sacred Sri Chakra Maha Meru',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Three-dimensional Sri Yantra geometry aligning focus, stillness, and auspicious flow.',
        aboutDescription: 'Revered across sacred geometry traditions, Abhishekam to Maha Meru harmonizes spatial energy and deepens meditative clarity.',
        imageKey: 'abhishekam',
        focus: 'meditative spatial harmony'
    },
    {
        id: 1678,
        slug: 'haridra-ganapati',
        name: 'Haridra Ganapati Temple',
        deity: 'Turmeric-Hued Haridra Ganapati',
        tradition: 'Ganesha',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Auspicious golden-turmeric Ganesha invoked for celebrations, warmth, and alliances.',
        aboutDescription: 'Associated with sacred turmeric blessings, Haridra Ganapati brings harmony to family engagements, milestones, and partnerships.',
        imageKey: 'pooja',
        focus: 'warmth and auspicious alliances'
    },
    {
        id: 1556,
        slug: 'kshipra-ganapathi',
        name: 'Kshipra Ganapati Temple',
        deity: 'Lord Kshipra Ganapati',
        tradition: 'Ganesha',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Swift-acting Ganesha celebrated for timely resolutions and graceful breakthroughs.',
        aboutDescription: 'Devotees invoke Kshipra Ganapati when facing tight timelines or pivotal transitions that call for agile wisdom.',
        imageKey: 'sanctum',
        focus: 'timely clarity and momentum'
    },
    {
        id: 1537,
        slug: 'narasimha',
        name: 'Narasimha Temple',
        deity: 'Lord Lakshmi Narasimha',
        tradition: 'Vishnu & Krishna',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Instant protector shrine answering sincere prayers with fierce compassion and calm.',
        aboutDescription: 'Worshipped alongside Goddess Lakshmi, Lord Narasimha shields sincere households and turns turmoil into quiet courage.',
        imageKey: 'homa',
        focus: 'compassionate protection'
    },
    {
        id: 1455,
        slug: 'shri-krishna',
        name: 'Shri Krishna Temple',
        deity: 'Lord Shri Krishna',
        tradition: 'Vishnu & Krishna',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Beloved flute-bearer shrine radiating joyful wisdom, loving devotion, and equanimity.',
        aboutDescription: 'Through the grace of Krishna and the teachings of the Gita, devotees cultivate calm poise amidst life’s changing seasons.',
        imageKey: 'pooja',
        focus: 'joyful poise and devotion',
        featured: true
    },
    {
        id: 1584,
        slug: 'lakshmi-kuberar',
        name: 'Lakshmi Kubera Temple',
        deity: 'Goddess Lakshmi & Lord Kubera',
        tradition: 'Divine Feminine',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Celebrated twin wealth shrine combining auspicious inflow with wise long-term keeping.',
        aboutDescription: 'Especially revered on Fridays and Deepavali, Lakshmi Kubera worship supports flourishing enterprises and responsible household stewardship.',
        imageKey: 'special',
        focus: 'sustained prosperity'
    },
    {
        id: 1575,
        slug: 'natarajar',
        name: 'Nataraja Temple',
        deity: 'Lord Nataraja (Cosmic Dancer)',
        tradition: 'Shiva & Muruga',
        location: 'Chidambaram Tradition · Tamil Nadu',
        shortDescription: 'Honors Lord Shiva’s cosmic dance of rhythm, renewal, creativity, and higher poise.',
        aboutDescription: 'Symbolizing balanced creation and stillness, Nataraja rituals inspire artists, thinkers, and seekers embracing change gracefully.',
        imageKey: 'sanctum',
        focus: 'graceful balance and rhythm'
    },
    {
        id: 1547,
        slug: 'nalvar',
        name: 'Nalvar Temple',
        deity: 'Four Saiva Saints (Nalvar)',
        tradition: 'Shiva & Muruga',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Dedicated to Tamil devotional poets Appar, Sundarar, Sambandar, and Manickavasagar.',
        aboutDescription: 'Celebrating heartfelt lyrical devotion, the Nalvar shrine encourages humility, gratitude, and vibrant spiritual community.',
        imageKey: 'special',
        focus: 'heartfelt lyrical devotion'
    },
    {
        id: 1663,
        slug: 'panchamukhi-ganesha',
        name: 'Panchamukhi Ganesha Temple',
        deity: 'Five-Faced Ganesha',
        tradition: 'Ganesha',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Five-faced guardian aligning mind, body, speech, breath, and inner awareness.',
        aboutDescription: 'Worship of Panchamukhi Ganesha harmonizes home and workspace energy across all directions with grounded tranquility.',
        imageKey: 'sanctum',
        focus: 'five-fold holistic harmony'
    },
    {
        id: 1528,
        slug: 'sharabha',
        name: 'Sarabeshwara Temple',
        deity: 'Lord Sarabeshwara',
        tradition: 'Shiva & Muruga',
        location: 'AstroVed Sanctum · Tamil Nadu',
        shortDescription: 'Compassionate pacifying form of Shiva prayed to for serenity and dissolving conflict.',
        aboutDescription: 'Invoked during high-stress periods, Sarabeshwara gently restores equilibrium, mutual respect, and quiet resilience.',
        imageKey: 'homa',
        focus: 'deep serenity and relief'
    }
];
const ALL_TEMPLES = TEMPLE_SEEDS.map((seed)=>({
        id: seed.id,
        slug: seed.slug,
        name: seed.name,
        deity: seed.deity,
        tradition: seed.tradition,
        location: seed.location,
        shortDescription: seed.shortDescription,
        aboutDescription: seed.aboutDescription,
        imageKey: seed.imageKey,
        availableServices: [
            'abhishekam',
            'homa',
            'pooja'
        ],
        liveProductIds: seed.liveProductIds,
        hasVerifiedDirectApi: Boolean(seed.liveProductIds),
        featured: seed.featured,
        benefits: createBenefits(seed.deity, seed.focus),
        procedure: DEFAULT_PROCEDURE,
        faqs: createFaqs(seed.name, seed.deity)
    }));
const TEMPLE_TRADITIONS = [
    'All',
    'Navagraha',
    'Ganesha',
    'Shiva & Muruga',
    'Vishnu & Krishna',
    'Divine Feminine',
    'Siddhas & Guardians'
];
}),"[project]/src/views/HomePage.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HomePage",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/assets.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$homeTemples$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/homeTemples.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$templeConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/templeConfig.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeHeroSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/HomeHeroSection.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SacredTemplesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/SacredTemplesSection.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$WhyChooseSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/WhyChooseSection.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$FaqSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/FaqSection.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/SectionSplit.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
function HomePage() {
    const [featuredTemples, setFeaturedTemples] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$homeTemples$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HOME_TEMPLES"]);
    const [searchInput, setSearchInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [showAll, setShowAll] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // API-ready loader for initial 10 featured temples
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let active = true;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$homeTemples$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchHomeTemples"])().then((list)=>{
            if (active && list.length > 0) setFeaturedTemples(list);
        }).catch(()=>{
        // Keep bundled 10 featured temples on failure
        });
        return ()=>{
            active = false;
        };
    }, []);
    // Combined 49 temples preserving the curated 10 first with zero duplicates
    const allTemplesList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const seen = new Set(featuredTemples.map((t)=>t.slug));
        const extras = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$templeConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ALL_TEMPLES"].filter((t)=>!seen.has(t.slug)).map((t, idx)=>({
                id: 3000 + idx,
                slug: t.slug,
                name: t.name,
                deity: t.deity,
                imageUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAstroVedTempleImage"])(t.slug) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleArtwork"])(t.slug, t.imageKey),
                fallbackImage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleArtwork"])(t.slug, t.imageKey),
                subtitle: 'AstroVed Temple Service'
            }));
        return [
            ...featuredTemples,
            ...extras
        ];
    }, [
        featuredTemples
    ]);
    const query = searchInput.trim().toLowerCase();
    const displayedTemples = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (query) {
            return allTemplesList.filter((t)=>t.name.toLowerCase().includes(query) || t.deity.toLowerCase().includes(query));
        }
        return showAll ? allTemplesList : featuredTemples;
    }, [
        allTemplesList,
        featuredTemples,
        query,
        showAll
    ]);
    const scrollToTemples = ()=>{
        document.getElementById('our-sacred-temples')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };
    const handleExploreTemples = ()=>{
        setShowAll(false);
        setSearchInput('');
        requestAnimationFrame(()=>scrollToTemples());
    };
    const handleToggleShowAll = ()=>{
        const next = !showAll;
        setShowAll(next);
        if (!next) {
            requestAnimationFrame(()=>scrollToTemples());
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "parchment-bg min-h-screen overflow-x-clip",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$HomeHeroSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HomeHeroSection"], {
                totalTemples: allTemplesList.length,
                onExploreTemples: handleExploreTemples
            }, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SacredTemplesSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SacredTemplesSection"], {
                temples: displayedTemples,
                totalCount: allTemplesList.length,
                searchInput: searchInput,
                showAll: showAll,
                onSearchChange: setSearchInput,
                onToggleShowAll: handleToggleShowAll
            }, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$WhyChooseSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WhyChooseSection"], {}, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$FaqSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FaqSection"], {}, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pb-10 pt-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TrustBar"], {}, void 0, false, {
                    fileName: "[project]/src/views/HomePage.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/HomePage.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/views/HomePage.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
})];})()

//# sourceMappingURL=src_0xlc9yqx36ynd._.js.map