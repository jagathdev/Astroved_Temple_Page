(()=>{"use strict";module.exports=["[project]/src/app/[slug]/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$views$2f$TempleDetailPage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/views/TempleDetailPage.tsx [app-ssr] (ecmascript)");
'use client';
;
;
function Page() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$views$2f$TempleDetailPage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TempleDetailPage"], {}, void 0, false, {
        fileName: "[project]/src/app/[slug]/page.tsx",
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
}),"[project]/src/components/products/ProductPrice.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProductPrice",
    ()=>ProductPrice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$currency$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/currency.ts [app-ssr] (ecmascript)");
;
;
function ProductPrice({ sellingPrice, listPrice, currencySymbol, currencyCode, prefix, size = 'md' }) {
    const discount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$currency$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDiscountPercent"])(listPrice, sellingPrice);
    const mainSize = size === 'lg' ? 'text-2xl font-semibold' : size === 'sm' ? 'text-sm font-semibold' : 'text-lg font-semibold';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums",
        children: [
            prefix && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-xs text-[#6B5041] dark:text-[#CFC0DF]",
                children: prefix
            }, void 0, false, {
                fileName: "[project]/src/components/products/ProductPrice.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `${mainSize} text-[#7E0D1B] dark:text-[#F0CB78]`,
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$currency$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(sellingPrice, currencySymbol, currencyCode)
            }, void 0, false, {
                fileName: "[project]/src/components/products/ProductPrice.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            discount && listPrice ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs line-through text-[#8E7768] dark:text-[#A594B8]",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$currency$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(listPrice, currencySymbol, currencyCode)
                    }, void 0, false, {
                        fileName: "[project]/src/components/products/ProductPrice.tsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs font-semibold text-[#162B5F] dark:text-[#F5D88A]",
                        children: [
                            "Save ",
                            discount,
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/products/ProductPrice.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/products/ProductPrice.tsx",
                lineNumber: 38,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/products/ProductPrice.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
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
}),"[project]/src/config/ritualDetailsConfig.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getAbhishekamMediums",
    ()=>getAbhishekamMediums,
    "getHomaDetails",
    ()=>getHomaDetails,
    "getPoojaDetails",
    ()=>getPoojaDetails
]);
function getAbhishekamMediums(deityShort) {
    return [
        {
            name: `Water Abhishekam (Hydration Ceremony) to ${deityShort}`,
            description: `Water symbolizes purity and helps wash away impurities. Performing water Abhishekam to ${deityShort} helps remove negative thoughts and obstacles to progress while improving clarity and focus.`
        },
        {
            name: `Milk Abhishekam (Hydration Ceremony) to ${deityShort}`,
            description: `According to sacred texts, milk is nourishing and Satvik (pure), promoting longevity and harmony. Milk Abhishekam to ${deityShort} bestows a peaceful, prosperous life free of lingering distress.`
        },
        {
            name: `Honey Abhishekam (Hydration Ceremony) to ${deityShort}`,
            description: `Honey is sweet nectar revered in traditional remedies. Offering honey Abhishekam to ${deityShort} helps bring relief from sorrow and restores inner strength and vitality.`
        },
        {
            name: `Tender Coconut Water Abhishekam to ${deityShort}`,
            description: `Traditionally praised for its cooling and healing quality, tender coconut water Abhishekam to ${deityShort} harnesses positive energy and brings calm relief from mental fatigue.`
        },
        {
            name: `Curd Abhishekam (Hydration Ceremony) to ${deityShort}`,
            description: `Curd is offered to clear impediments and support steady well-being. Performing curd Abhishekam to ${deityShort} invites blessings for overall balance and heartfelt wish fulfillment.`
        },
        {
            name: `Rose Water Abhishekam to ${deityShort}`,
            description: `Rose water invites auspiciousness, prosperity, and emotional poise. It helps soften ego and tension while calming the mind and strengthening relationships.`
        },
        {
            name: `Turmeric Abhishekam to ${deityShort}`,
            description: `Turmeric represents sacred auspiciousness associated with Goddess Lakshmi. Offering turmeric Abhishekam to ${deityShort} supports sound health, vitality, and good fortune.`
        },
        {
            name: `Sandal Paste Abhishekam to ${deityShort}`,
            description: `Cooling sandalwood paste elevates spiritual focus and serenity. Performing sandal paste Abhishekam to ${deityShort} enhances intuition, composure, and inner potential.`
        }
    ];
}
function getHomaDetails(temple) {
    const short = temple.deity.replace(/^Lord\s+|^Goddess\s+/i, '').split('(')[0].trim();
    return {
        title: `${short} Homa (Fire Lab for ${short} Blessings)`,
        intro: `According to Vedic tradition, this sacred Fire Lab directly invokes the grace of ${temple.deity}. Performing ${short} Homa helps dissolve karmic imbalances, strengthen clarity, remove stubborn hurdles, and invite lasting prosperity and peace.`,
        frequencies: [
            {
                label: '1 Individual Homa',
                detail: `A single dedicated fire ceremony conducted with your name and birth star (Nakshatra) recited during the Sankalpa vow.`
            },
            {
                label: '3 Months',
                detail: `${short} Homa is performed once every month for 3 consecutive months to sustain steady positive momentum.`
            },
            {
                label: '6 Months',
                detail: `${short} Homa is performed once every month for 6 months for deeper karmic alignment and protection.`
            },
            {
                label: '12 Months',
                detail: `Year-round monthly fire offerings providing continuous protective grace and spiritual support for your family.`
            }
        ],
        benefits: [
            `Invoke the serene blessings and protection of ${temple.deity}`,
            'Dissolve recurring obstacles and karmic delays across life areas',
            'Enhance clarity, intuition, confidence, and calm decision-making',
            'Support household peace, well-being, and auspicious abundance',
            'Strengthen spiritual focus during challenging planetary transits'
        ],
        mantra: temple.slug === 'ketu' ? 'Om Stram Streem Stroum Sah Ketave Namah' : temple.slug === 'budhan-bhagavan-temple' ? 'Om Bram Breem Broum Sah Budhaya Namah' : temple.slug === 'lakshmi-narayan' ? 'Om Shreem Hreem Kleem Lakshmi Narayanaya Namah' : `Om ${short} Namah`,
        receiveNote: 'You will receive sacred grey ash (vibhuti) from the Homa to place on your prayer altar and apply as blessings. Note: Prasad shipment begins after completion of the ritual service.'
    };
}
function getPoojaDetails(temple) {
    const short = temple.deity.replace(/^Lord\s+|^Goddess\s+/i, '').split('(')[0].trim();
    return {
        title: `${short} Archana & Daily Pooja`,
        intro: `Performed inside the consecrated sanctum of ${temple.name}, daily Pooja includes sacred lamp lighting, flower archana, chanting of ${short}'s holy names, and Sankalpa recitation on your behalf.`,
        steps: [
            {
                title: 'Sankalpa Vow Recitation',
                detail: 'Trained priests pronounce your name, Nakshatra, and intention before the deity so the ritual carries your personal prayer.'
            },
            {
                title: 'Sacred Archana & Flower Offering',
                detail: 'Fresh garlands, turmeric, kumkum, and incense are offered while Vedic hymns praise the presiding deity.'
            },
            {
                title: 'Deepa Aradhana (Lamp Offering)',
                detail: 'Glowing ghee lamps and camphor are waved ceremonially in reverence, sealing the daily prayer.'
            },
            {
                title: 'Duration Continuity & Prasad',
                detail: 'Choose 7 to 365 consecutive days (or an Instant Pooja). Confirmation updates inside your AstroVed account.'
            }
        ]
    };
}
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
}),"[project]/src/hooks/useTempleProducts.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useTempleProducts",
    ()=>useTempleProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/productConfig.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productService.ts [app-ssr] (ecmascript)");
;
;
;
function resolveTabProductIds(temple, tab) {
    const mapping = temple.liveProductIds;
    if (mapping) {
        if (tab === 'all') {
            return Array.from(new Set([
                ...mapping.abhishekam ?? [],
                ...mapping.homa ?? [],
                ...mapping.pooja ?? []
            ]));
        }
        return [
            ...mapping[tab] ?? []
        ];
    }
    // Fallback to verified live catalog items clearly marked as cross-temple rituals
    if (tab === 'all') {
        return [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GLOBAL_RITUAL_PRODUCT_IDS"].abhishekam.slice(0, 1),
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GLOBAL_RITUAL_PRODUCT_IDS"].homa.slice(0, 1),
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GLOBAL_RITUAL_PRODUCT_IDS"].pooja.slice(0, 1)
        ];
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GLOBAL_RITUAL_PRODUCT_IDS"][tab] ?? [];
}
function useTempleProducts(temple, activeTab, currency) {
    const ids = temple ? resolveTabProductIds(temple, activeTab) : [];
    const categoryHint = activeTab === 'all' ? 'special' : activeTab;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'temple-products',
            temple?.slug ?? 'unknown',
            activeTab,
            currency,
            ids.join(',')
        ],
        queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleProducts"])(ids, categoryHint, currency),
        enabled: Boolean(temple) && ids.length > 0,
        staleTime: 5 * 60 * 1000,
        gcTime: 15 * 60 * 1000,
        retry: 1
    });
}
}),"[project]/src/services/productService.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "fetchProductsByIds",
    ()=>fetchProductsByIds,
    "getAbhishekamProducts",
    ()=>getAbhishekamProducts,
    "getHomaProducts",
    ()=>getHomaProducts,
    "getPoojaProducts",
    ()=>getPoojaProducts,
    "getProductsByProductId",
    ()=>getProductsByProductId,
    "getTempleProducts",
    ()=>getTempleProducts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/productConfig.ts [app-ssr] (ecmascript)");
;
;
const DEFAULT_API_BASE_URL = 'https://webservice.astroved.com/api/product/GetProductsByProductId';
function getApiBaseUrl() {
    const envUrl = ("TURBOPACK compile-time value", "https://webservice.astroved.com/api/product/GetProductsByProductId")?.trim();
    return (envUrl || DEFAULT_API_BASE_URL).replace(/\/+$/, '');
}
function stripHtml(raw) {
    if (typeof raw !== 'string') return '';
    return raw.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*\n+/g, '\n\n').trim();
}
function sanitizeImageUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return '';
    try {
        const parsed = new URL(url.trim());
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.protocol === 'http:' ? url.trim().replace(/^http:\/\//i, 'https://') : parsed.toString();
        }
    } catch  {
        return '';
    }
    return '';
}
function normalizeUpstreamProduct(raw, currency) {
    const variationsRaw = Array.isArray(raw.Variations) ? raw.Variations : [];
    const variations = variationsRaw.filter((v)=>Boolean(v && typeof v === 'object')).filter((v)=>v.Ishidden !== true).map((v)=>{
        const subRaw = Array.isArray(v.SubVariations) ? v.SubVariations : [];
        const subVariations = subRaw.filter((sv)=>Boolean(sv && typeof sv === 'object')).map((sv)=>({
                subVariationId: String(sv.SubVariationId ?? ''),
                name: typeof sv.SubVariationName === 'string' ? sv.SubVariationName.trim() : '',
                typeName: typeof sv.VariationTypeName === 'string' ? sv.VariationTypeName.trim() : 'Duration',
                listPrice: typeof sv.ListModifier === 'number' ? sv.ListModifier : null,
                sellingPrice: typeof sv.SellingModifier === 'number' ? sv.SellingModifier : null,
                currencyCode: typeof sv.CurrencyCode === 'string' && sv.CurrencyCode ? sv.CurrencyCode : currency,
                currencySymbol: typeof sv.CurrencySymbol === 'string' && sv.CurrencySymbol ? sv.CurrencySymbol : currency === 'INR' ? '₹' : 'US $'
            })).filter((sv)=>sv.name.length > 0);
        return {
            variationId: String(v.VariationId ?? ''),
            name: typeof v.VariationName === 'string' ? v.VariationName.trim() : '',
            typeName: typeof v.VariationTypeName === 'string' ? v.VariationTypeName.trim() : 'Package',
            listPrice: typeof v.ListModifier === 'number' ? v.ListModifier : null,
            sellingPrice: typeof v.SellingModifier === 'number' ? v.SellingModifier : null,
            currencyCode: typeof v.CurrencyCode === 'string' && v.CurrencyCode ? v.CurrencyCode : currency,
            currencySymbol: typeof v.CurrencySymbol === 'string' && v.CurrencySymbol ? v.CurrencySymbol : currency === 'INR' ? '₹' : 'US $',
            imageUrl: sanitizeImageUrl(v.ImageURL),
            subVariations
        };
    }).filter((v)=>v.name.length > 0);
    return {
        productId: Number(raw.ProductId) || 0,
        productName: typeof raw.ProductName === 'string' ? raw.ProductName.trim() : '',
        modelNumber: typeof raw.ModelNumber === 'string' ? raw.ModelNumber.trim() : '',
        departmentName: typeof raw.DepartmentName === 'string' ? raw.DepartmentName.trim() : '',
        imageUrl: sanitizeImageUrl(raw.ImageUrl),
        shortDescription: stripHtml(raw.ShortDescription),
        longDescription: stripHtml(raw.LongDescription),
        active: Boolean(raw.Active),
        isFeatured: Boolean(raw.IsFeatured),
        hasFreeShipping: Boolean(raw.HasFreeShipping),
        variations,
        fetchedAt: new Date().toISOString()
    };
}
function inferCategory(product, fallback) {
    const model = product.modelNumber.toLowerCase();
    if (model.includes('abhishekam')) return 'abhishekam';
    if (model.includes('homa') || model.includes('fire')) return 'homa';
    if (model.includes('pooja') || model.includes('puja')) return 'pooja';
    return fallback;
}
async function getProductsByProductId(productId, options) {
    const locale = options?.locale ?? 'en-US';
    const currency = options?.currency ?? 'INR';
    const categoryHint = options?.categoryHint ?? 'pooja';
    const url = `${getApiBaseUrl()}/${encodeURIComponent(productId)}/${encodeURIComponent(locale)}/${encodeURIComponent(currency)}/1`;
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(url, {
        timeout: 12000,
        headers: {
            Accept: 'application/json'
        }
    });
    if (!data || typeof data !== 'object' || !data.ProductId) {
        throw new Error('Product not found in AstroVed catalog.');
    }
    const normalized = normalizeUpstreamProduct(data, currency);
    return {
        ...normalized,
        category: inferCategory(normalized, categoryHint)
    };
}
async function fetchProductsByIds(ids, options) {
    const uniqueIds = Array.from(new Set(ids));
    const results = await Promise.all(uniqueIds.map((id)=>getProductsByProductId(id, options).catch(()=>null)));
    const valid = results.filter((item)=>item !== null);
    if (uniqueIds.length > 0 && valid.length === 0) {
        throw new Error('Unable to load ritual products from AstroVed right now.');
    }
    return valid;
}
async function getAbhishekamProducts(currency = 'INR') {
    return fetchProductsByIds(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GLOBAL_RITUAL_PRODUCT_IDS"].abhishekam, {
        currency,
        categoryHint: 'abhishekam'
    });
}
async function getHomaProducts(currency = 'INR') {
    return fetchProductsByIds(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GLOBAL_RITUAL_PRODUCT_IDS"].homa, {
        currency,
        categoryHint: 'homa'
    });
}
async function getPoojaProducts(currency = 'INR') {
    return fetchProductsByIds(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$productConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GLOBAL_RITUAL_PRODUCT_IDS"].pooja, {
        currency,
        categoryHint: 'pooja'
    });
}
async function getTempleProducts(ids, category, currency = 'INR') {
    return fetchProductsByIds(ids, {
        currency,
        categoryHint: category
    });
}
}),"[project]/src/services/templeService.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "filterTemples",
    ()=>filterTemples,
    "getAllTemples",
    ()=>getAllTemples,
    "getTempleBySlug",
    ()=>getTempleBySlug
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$templeConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/templeConfig.ts [app-ssr] (ecmascript)");
;
const SLUG_ALIASES = {
    'kethu-bhagavan-temple': 'ketu',
    'ketu-temple': 'ketu',
    'lakshmi-narayana': 'lakshmi-narayan',
    'vyasa-draupathi': 'vyasa-draupadi',
    'vyasa-draupathi-temple': 'vyasa-draupadi'
};
function getAllTemples() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$templeConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ALL_TEMPLES"];
}
function getTempleBySlug(slug) {
    const normalized = slug.trim().toLowerCase();
    const canonical = SLUG_ALIASES[normalized] ?? normalized;
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$templeConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ALL_TEMPLES"].find((t)=>t.slug === canonical);
}
function filterTemples(params) {
    const q = (params.query ?? '').trim().toLowerCase();
    const tradition = params.tradition ?? 'All';
    const sort = params.sort ?? 'featured';
    let filtered = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$templeConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ALL_TEMPLES"].filter((temple)=>{
        const matchesTradition = tradition === 'All' || temple.tradition === tradition;
        if (!matchesTradition) return false;
        if (!q) return true;
        return temple.name.toLowerCase().includes(q) || temple.deity.toLowerCase().includes(q) || temple.tradition.toLowerCase().includes(q) || temple.location.toLowerCase().includes(q) || temple.shortDescription.toLowerCase().includes(q);
    });
    if (sort === 'name-asc') {
        filtered = [
            ...filtered
        ].sort((a, b)=>a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
        filtered = [
            ...filtered
        ].sort((a, b)=>b.name.localeCompare(a.name));
    } else if (sort === 'live-api') {
        filtered = [
            ...filtered
        ].sort((a, b)=>Number(b.hasVerifiedDirectApi) - Number(a.hasVerifiedDirectApi));
    } else {
        filtered = [
            ...filtered
        ].sort((a, b)=>{
            if (a.hasVerifiedDirectApi !== b.hasVerifiedDirectApi) {
                return Number(b.hasVerifiedDirectApi) - Number(a.hasVerifiedDirectApi);
            }
            if (Boolean(a.featured) !== Boolean(b.featured)) {
                return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
            }
            return 0;
        });
    }
    return filtered;
}
}),"[project]/src/utils/currency.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatPrice",
    ()=>formatPrice,
    "getDiscountPercent",
    ()=>getDiscountPercent
]);
function formatPrice(amount, currencySymbol = '₹', currencyCode = 'INR') {
    if (amount === null || amount === undefined || !Number.isFinite(amount)) {
        return 'Select package';
    }
    const locale = currencyCode === 'INR' ? 'en-IN' : 'en-US';
    const hasDecimals = Math.round(amount * 100) % 100 !== 0;
    const formattedNumber = new Intl.NumberFormat(locale, {
        minimumFractionDigits: hasDecimals ? 2 : 0,
        maximumFractionDigits: hasDecimals ? 2 : 0
    }).format(amount);
    const prefix = currencyCode === 'INR' ? '₹' : currencyCode === 'USD' ? 'US $' : currencyCode === 'EUR' ? '€' : currencyCode === 'GBP' ? '£' : currencyCode === 'SGD' ? 'S$' : currencySymbol;
    return `${prefix}${formattedNumber}`;
}
function getDiscountPercent(listPrice, sellingPrice) {
    if (typeof listPrice !== 'number' || typeof sellingPrice !== 'number' || listPrice <= 0 || sellingPrice >= listPrice) {
        return null;
    }
    return Math.round((listPrice - sellingPrice) / listPrice * 100);
}
}),"[project]/src/views/TempleDetailPage.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TempleDetailPage",
    ()=>TempleDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$droplets$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Droplets$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/droplets.js [app-ssr] (ecmascript) <export default as Droplets>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-ssr] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/assets.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$ritualDetailsConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/ritualDetailsConfig.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/Container.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$SacredImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/SacredImage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/TempleOrnaments.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/SectionSplit.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$products$2f$ProductPrice$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/products/ProductPrice.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CurrencyContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CurrencyContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useTempleProducts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useTempleProducts.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$templeService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/templeService.ts [app-ssr] (ecmascript)");
'use client';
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
;
;
;
;
;
;
function TempleDetailPage() {
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug ?? '';
    const { currency } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CurrencyContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCurrency"])();
    const { addItem } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCart"])();
    const temple = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$templeService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleBySlug"])(slug);
    const [activeRitual, setActiveRitual] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('pooja');
    const [selectedVarIdx, setSelectedVarIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedSubIdx, setSelectedSubIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [showStickyNav, setShowStickyNav] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setActiveRitual('pooja');
        setSelectedVarIdx(0);
        setSelectedSubIdx(0);
        window.scrollTo({
            top: 0,
            behavior: 'auto'
        });
    }, [
        slug
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setSelectedVarIdx(0);
        setSelectedSubIdx(0);
    }, [
        activeRitual
    ]);
    // Show sticky section navbar ONLY after user scrolls past the hero
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onScroll = ()=>{
            setShowStickyNav(window.scrollY > 360);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener('scroll', onScroll);
    }, []);
    const { data: products = [], isLoading, isError, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useTempleProducts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTempleProducts"])(temple, activeRitual, currency);
    const activeProduct = products[0];
    const activeVariation = activeProduct?.variations[selectedVarIdx];
    const hasSubVariations = Boolean(activeVariation && activeVariation.subVariations.length > 0);
    const activeSubVariation = hasSubVariations ? activeVariation?.subVariations[selectedSubIdx] ?? activeVariation?.subVariations[0] : undefined;
    const resolvedPrice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (activeSubVariation) {
            return {
                sellingPrice: activeSubVariation.sellingPrice,
                listPrice: activeSubVariation.listPrice,
                currencyCode: activeSubVariation.currencyCode,
                currencySymbol: activeSubVariation.currencySymbol
            };
        }
        return {
            sellingPrice: activeVariation?.sellingPrice ?? null,
            listPrice: activeVariation?.listPrice ?? null,
            currencyCode: activeVariation?.currencyCode ?? currency,
            currencySymbol: activeVariation?.currencySymbol ?? (currency === 'INR' ? '₹' : 'US $')
        };
    }, [
        activeVariation,
        activeSubVariation,
        currency
    ]);
    const jumpToPackage = (ritual)=>{
        setActiveRitual(ritual);
        document.getElementById('ritual-packages')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };
    if (!temple) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pt-32 pb-24 min-h-[70vh] flex items-center justify-center parchment-bg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
                className: "text-center max-w-lg",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "font-display text-4xl font-bold text-[#8E1A26]",
                        children: "Temple Not Found"
                    }, void 0, false, {
                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                        lineNumber: 127,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-7 py-2.5 text-sm font-semibold text-white",
                        children: [
                            "Back to All 49 Temples",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 135,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                        lineNumber: 130,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 126,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/views/TempleDetailPage.tsx",
            lineNumber: 125,
            columnNumber: 7
        }, this);
    }
    const shortDeity = temple.deity.replace(/^Lord\s+|^Goddess\s+/i, '').split('(')[0].trim();
    const abhishekamMediums = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$ritualDetailsConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAbhishekamMediums"])(shortDeity);
    const homaInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$ritualDetailsConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getHomaDetails"])(temple);
    const poojaInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$ritualDetailsConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPoojaDetails"])(temple);
    const handleAddToCart = ()=>{
        if (!activeProduct || !activeVariation || resolvedPrice.sellingPrice === null) {
            return;
        }
        addItem({
            productId: activeProduct.productId,
            productName: activeProduct.productName,
            templeSlug: temple.slug,
            templeName: temple.name,
            category: activeRitual,
            imageUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAstroVedTempleImage"])(temple.slug) || activeProduct.imageUrl || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleArtwork"])(temple.slug, temple.imageKey),
            variationId: activeVariation.variationId,
            variationName: activeVariation.name,
            subVariationId: activeSubVariation?.subVariationId,
            subVariationName: activeSubVariation?.name,
            unitPrice: resolvedPrice.sellingPrice,
            listPrice: resolvedPrice.listPrice,
            currencyCode: resolvedPrice.currencyCode,
            currencySymbol: resolvedPrice.currencySymbol
        });
    };
    const ritualTabs = [
        {
            key: 'pooja',
            label: 'POOJA',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"]
        },
        {
            key: 'abhishekam',
            label: 'ABHISHEKAM',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$droplets$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Droplets$3e$__["Droplets"]
        },
        {
            key: 'homa',
            label: 'HOMA',
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"]
        }
    ];
    const sectionLinks = [
        {
            label: 'Packages',
            href: '#ritual-packages'
        },
        {
            label: 'Pooja',
            href: '#pooja-details'
        },
        {
            label: 'Abhishekam',
            href: '#abhishekam-details'
        },
        {
            label: 'Homa',
            href: '#homa-details'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "parchment-bg",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": "Temple sections",
                className: `fixed top-3 inset-x-0 z-30 flex justify-center px-4 transition-all duration-300 pointer-events-none ${showStickyNav ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pointer-events-auto inline-flex items-center gap-1 rounded-full border-2 border-[#E5BC64] bg-[#FFF9F0]/95 px-2 py-1 shadow-lg backdrop-blur-md",
                    children: sectionLinks.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: item.href,
                            className: "rounded-full px-3.5 py-1.5 text-xs font-bold text-[#7E1420] hover:bg-[#FFF0D1] transition-colors whitespace-nowrap",
                            children: item.label
                        }, item.href, false, {
                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                            lineNumber: 204,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                    lineNumber: 202,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "relative overflow-hidden bg-[#FFF9F0] pt-10 lg:pt-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
                    className: "px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 w-full",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center",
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
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 227,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E1A26]",
                                                children: "AstroVed Temple Services"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 228,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "font-display text-[clamp(2rem,3.8vw,3.35rem)] font-bold leading-[1.08] text-[#8E1A26] text-balance",
                                        children: temple.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 233,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["OrnamentalDivider"], {
                                        className: "my-2.5 w-full max-w-[240px]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 237,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-display italic text-lg sm:text-xl font-semibold text-[#A46818]",
                                        children: temple.deity
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 239,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "hidden lg:block mt-3 max-w-lg text-[15px] leading-relaxed text-[#523A2D]",
                                        children: temple.aboutDescription
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 243,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "hidden lg:flex mt-5 items-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "#ritual-packages",
                                            className: "inline-flex min-h-[48px] items-center gap-2.5 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-transform hover:scale-[1.03]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Book Your Divine Ritual"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                    lineNumber: 252,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                    lineNumber: 253,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 248,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 247,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 220,
                                columnNumber: 13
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
                                    className: "relative w-full max-w-[380px] flex flex-col items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pointer-events-none absolute inset-4 rounded-t-[190px] rounded-b-[28px] bg-[#FFE29A]/45 blur-2xl",
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 266,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-[72%] -mb-1 relative z-10",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TempleCardCrest"], {
                                                className: "w-full h-7 sm:h-8 drop-shadow-md"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 271,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 270,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative z-10 w-full rounded-t-[200px] rounded-b-[24px] border-[3px] border-[#D69E3A] bg-gradient-to-b from-[#FFE8AA] via-[#D89F3C] to-[#9E6A1A] p-2 shadow-[0_24px_56px_-16px_rgba(168,112,20,0.48)] ring-2 ring-[#FFE9AD]/60",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "overflow-hidden rounded-t-[190px] rounded-b-[16px] border-2 border-[#FFF6DE] bg-[#4A2F1D]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$SacredImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SacredImage"], {
                                                        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAstroVedTempleImage"])(temple.slug),
                                                        fallbackSrc: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTempleArtwork"])(temple.slug, temple.imageKey),
                                                        alt: `${temple.name} — ${temple.deity}`,
                                                        loading: "eager",
                                                        className: "w-full h-auto aspect-[1/1.05] lg:max-h-[390px] object-cover object-top"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 275,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                    lineNumber: 274,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-1.5 h-1.5 w-full rounded-full bg-gradient-to-r from-[#8C5B12] via-[#FFF1C6] to-[#8C5B12] opacity-90",
                                                    "aria-hidden": "true"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                    lineNumber: 283,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 273,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 265,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 259,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "order-3 lg:hidden text-center flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "max-w-md text-[13.5px] sm:text-sm leading-relaxed text-[#523A2D]",
                                        children: temple.aboutDescription
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 293,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#ritual-packages",
                                        className: "mt-4 inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-transform hover:scale-[1.02]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Book Your Divine Ritual"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 300,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 301,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 296,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 292,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                        lineNumber: 219,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                    lineNumber: 217,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 308,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "ritual-packages",
                className: "py-8 sm:py-10 parchment-bg scroll-mt-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-[24px] border-2 border-[#D4A246] bg-[#FFF8EA] p-5 sm:p-8 shadow-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center mb-6",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "inline-flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 316,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]",
                                            children: "Select Your Ritual Package"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 317,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10",
                                            flip: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 320,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 315,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 314,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col sm:flex-row items-center justify-center gap-4 pb-6 mb-6 border-b border-[#E5C98E]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    role: "tablist",
                                    "aria-label": "Select ritual type",
                                    className: "flex flex-wrap items-center justify-center gap-2.5",
                                    children: ritualTabs.map((tab)=>{
                                        const Icon = tab.icon;
                                        const active = activeRitual === tab.key;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            role: "tab",
                                            "aria-selected": active,
                                            onClick: ()=>setActiveRitual(tab.key),
                                            className: `inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2 text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${active ? 'crimson-cta-gradient text-white ring-2 ring-[#E5B95E]' : 'bg-[#F3DFB5] text-[#5B2711] border border-[#D4A246]/70 hover:bg-[#EBD19B]'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                    lineNumber: 345,
                                                    columnNumber: 23
                                                }, this),
                                                tab.label
                                            ]
                                        }, tab.key, true, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 334,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 325,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 324,
                                columnNumber: 13
                            }, this),
                            isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "py-12 text-center animate-pulse space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-6 w-56 mx-auto rounded bg-[#EEDAB0]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 355,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap justify-center gap-3",
                                        children: Array.from({
                                            length: 6
                                        }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-11 w-28 rounded-lg bg-[#F3E2BC]"
                                            }, i, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 358,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 356,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 354,
                                columnNumber: 15
                            }, this) : isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "py-10 text-center space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                        className: "h-7 w-7 mx-auto text-[#7E0D1B]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 364,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold text-[#5E1119]",
                                        children: error instanceof Error ? error.message : 'Unable to fetch live AstroVed pricing.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 365,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>refetch(),
                                        className: "inline-flex min-h-[40px] items-center gap-2 rounded-full crimson-cta-gradient px-5 text-xs font-semibold text-white cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                className: "h-3.5 w-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 375,
                                                columnNumber: 19
                                            }, this),
                                            "Retry"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 370,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 363,
                                columnNumber: 15
                            }, this) : activeProduct ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "font-display text-2xl sm:text-3xl font-bold text-[#7E0D1B]",
                                                        children: activeProduct.productName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 383,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-xs text-[#6B4A35]",
                                                        children: [
                                                            activeProduct.departmentName,
                                                            " · Product #",
                                                            activeProduct.productId
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 386,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 382,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$products$2f$ProductPrice$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProductPrice"], {
                                                sellingPrice: resolvedPrice.sellingPrice,
                                                listPrice: resolvedPrice.listPrice,
                                                currencySymbol: resolvedPrice.currencySymbol,
                                                currencyCode: resolvedPrice.currencyCode,
                                                size: "lg"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 390,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 381,
                                        columnNumber: 17
                                    }, this),
                                    activeVariation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-bold uppercase tracking-wider text-[#5B2711] mb-3",
                                                children: hasSubVariations ? `1. Select ${activeVariation.typeName || 'Offering Medium'}` : `Select ${activeVariation.typeName || 'Package Duration'}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 401,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5",
                                                children: activeProduct.variations.map((v, idx)=>{
                                                    const selected = idx === selectedVarIdx;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>{
                                                            setSelectedVarIdx(idx);
                                                            setSelectedSubIdx(0);
                                                        },
                                                        className: `flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${selected ? 'border-[#7E0D1B] bg-[#7E0D1B] text-white' : 'border-[#DFC07F] bg-white text-[#4B2314] hover:border-[#7E0D1B]'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `h-3.5 w-3.5 shrink-0 rounded-full border-2 flex items-center justify-center ${selected ? 'border-white' : 'border-[#B8893A]'}`,
                                                                children: selected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "h-1.5 w-1.5 rounded-full bg-white"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                                    lineNumber: 427,
                                                                    columnNumber: 33
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                                lineNumber: 422,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "truncate",
                                                                children: v.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                                lineNumber: 430,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, v.variationId, true, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 410,
                                                        columnNumber: 27
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 406,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 400,
                                        columnNumber: 19
                                    }, this),
                                    hasSubVariations && activeVariation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-bold uppercase tracking-wider text-[#5B2711] mb-3",
                                                children: [
                                                    "2. Select ",
                                                    activeVariation.subVariations[0]?.typeName || 'Days to Perform'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 440,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap gap-2.5",
                                                children: activeVariation.subVariations.map((sv, idx)=>{
                                                    const selected = idx === selectedSubIdx;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setSelectedSubIdx(idx),
                                                        className: `flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold tabular-nums transition-all cursor-pointer ${selected ? 'border-[#7E0D1B] bg-[#7E0D1B] text-white' : 'border-[#DFC07F] bg-white text-[#4B2314] hover:border-[#7E0D1B]'}`,
                                                        children: sv.name
                                                    }, sv.subVariationId, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 447,
                                                        columnNumber: 27
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 443,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 439,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pt-5 border-t border-[#E5C98E] flex justify-end",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: handleAddToCart,
                                            disabled: resolvedPrice.sellingPrice === null,
                                            className: "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full crimson-cta-gradient px-8 py-3 text-sm font-bold text-white whitespace-nowrap transition-transform hover:scale-[1.02] cursor-pointer disabled:opacity-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                    lineNumber: 471,
                                                    columnNumber: 21
                                                }, this),
                                                "Add to Cart"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 465,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 464,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 380,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                        lineNumber: 313,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                    lineNumber: 312,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 311,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 481,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "pooja-details",
                className: "py-8 sm:py-10 bg-[#FFF3DB]/45 scroll-mt-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-2 sm:py-4 space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "inline-flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 489,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]",
                                            children: [
                                                shortDeity,
                                                " Pooja Procedure"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 490,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10",
                                            flip: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 493,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 488,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 487,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-7 space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-lg sm:text-xl font-bold text-[#7E0D1B]",
                                                children: poojaInfo.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 499,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm leading-relaxed text-[#3D261A]",
                                                children: poojaInfo.intro
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 502,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3 pt-1",
                                                children: poojaInfo.steps.map((step, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-cta-gradient text-xs font-bold text-[#3B1E12] tabular-nums",
                                                                children: i + 1
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                                lineNumber: 508,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm font-bold text-[#2B1B14]",
                                                                        children: step.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                                        lineNumber: 512,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs leading-relaxed text-[#4B3224]",
                                                                        children: step.detail
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                                        lineNumber: 515,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                                lineNumber: 511,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, step.title, true, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 507,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 505,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 498,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "overflow-hidden rounded-2xl border-2 border-[#D4A246] shadow-md",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PILLAR_ASSETS"].ritualProcedurePhoto,
                                                alt: `${shortDeity} Pooja procedure`,
                                                className: "w-full h-auto object-cover"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 526,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 525,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 524,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 497,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center pt-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>jumpToPackage('pooja'),
                                    className: "inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white cursor-pointer transition-transform hover:scale-[1.03]",
                                    children: [
                                        "Start Your Pooja Ritual",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 542,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 536,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 535,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                        lineNumber: 486,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                    lineNumber: 485,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 484,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 549,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "abhishekam-details",
                className: "py-8 sm:py-10 parchment-bg scroll-mt-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-2 sm:py-4 space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "inline-flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 557,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]",
                                            children: [
                                                shortDeity,
                                                " Abhishekam Details"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 558,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10",
                                            flip: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 561,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 556,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 555,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: abhishekamMediums.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-xl border border-[#E5C98E] bg-white p-4 shadow-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-sm sm:text-base font-bold text-[#7E0D1B]",
                                                children: item.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 571,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-xs sm:text-sm leading-relaxed text-[#3D261A]",
                                                children: item.description
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 574,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, item.name, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 567,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 565,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center pt-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>jumpToPackage('abhishekam'),
                                    className: "inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white cursor-pointer transition-transform hover:scale-[1.03]",
                                    children: [
                                        "Start Your Abhishekam Ritual",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 588,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 582,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 581,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                        lineNumber: 554,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                    lineNumber: 553,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 552,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 595,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "homa-details",
                className: "py-8 sm:py-10 bg-[#FFF3DB]/45 scroll-mt-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Container$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Container"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-2 sm:py-4 space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "inline-flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 603,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]",
                                            children: [
                                                shortDeity,
                                                " Homa Details"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 604,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GoldFlourish"], {
                                            className: "hidden sm:block h-5 w-10",
                                            flip: true
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 607,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 602,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 601,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-lg sm:text-xl font-bold text-[#7E0D1B]",
                                        children: homaInfo.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 612,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1.5 text-sm leading-relaxed text-[#3D261A]",
                                        children: homaInfo.intro
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 615,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 611,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-base font-bold text-[#2B1B14] mb-3",
                                        children: "Frequency of the Homa"
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 621,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                                        children: homaInfo.frequencies.map((freq)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-xl border border-[#E5C98E] bg-white p-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm font-bold text-[#7E0D1B]",
                                                        children: freq.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 630,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-xs leading-relaxed text-[#4B3224]",
                                                        children: freq.detail
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 633,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, freq.label, true, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 626,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 624,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 620,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-7 space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-base font-bold text-[#2B1B14]",
                                                children: [
                                                    "Benefits of ",
                                                    shortDeity,
                                                    " Homa"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 643,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-1.5 text-sm text-[#3D261A] list-disc pl-5",
                                                children: homaInfo.benefits.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: b
                                                    }, b, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 648,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 646,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "pt-3 text-sm font-bold text-[#7E0D1B]",
                                                children: [
                                                    "Mantra:",
                                                    ' ',
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-display italic text-lg text-[#A46818]",
                                                        children: homaInfo.mantra
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 653,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 651,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "pt-1 text-xs leading-relaxed text-[#4B3224]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "What you receive:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                        lineNumber: 658,
                                                        columnNumber: 19
                                                    }, this),
                                                    " ",
                                                    homaInfo.receiveNote
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 657,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 642,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "overflow-hidden rounded-2xl border-2 border-[#D4A246] shadow-md",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PILLAR_ASSETS"].ritualProcedurePhoto,
                                                alt: `${shortDeity} Homa fire lab`,
                                                className: "w-full h-auto object-cover"
                                            }, void 0, false, {
                                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                                lineNumber: 663,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 662,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                                        lineNumber: 661,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 641,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center pt-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>jumpToPackage('homa'),
                                    className: "inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white cursor-pointer transition-transform hover:scale-[1.03]",
                                    children: [
                                        "Start Your Homa Ritual",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/views/TempleDetailPage.tsx",
                                            lineNumber: 679,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                                    lineNumber: 673,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/views/TempleDetailPage.tsx",
                                lineNumber: 672,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/views/TempleDetailPage.tsx",
                        lineNumber: 600,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                    lineNumber: 599,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 598,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$SectionSplit$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SectionSplit"], {}, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 686,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pb-10 pt-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$TempleOrnaments$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TrustBar"], {}, void 0, false, {
                    fileName: "[project]/src/views/TempleDetailPage.tsx",
                    lineNumber: 690,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/views/TempleDetailPage.tsx",
                lineNumber: 689,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/views/TempleDetailPage.tsx",
        lineNumber: 193,
        columnNumber: 5
    }, this);
}
})];})()

//# sourceMappingURL=src_1rg60ntlt03y9._.js.map