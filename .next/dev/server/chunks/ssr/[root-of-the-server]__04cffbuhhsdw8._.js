module.exports=[(()=>{"use strict";return["[project]/src/app/providers.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Providers",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/query-core/build/modern/queryClient.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$AccountModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/AccountModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TemplePillarFrame$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/TemplePillarFrame.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AccountContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AccountContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CartContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CurrencyContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/CurrencyContext.tsx [app-ssr] (ecmascript)");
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
const queryClient = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QueryClient"]({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            staleTime: 5 * 60 * 1000
        }
    }
});
function FloatingBackControl() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const isHome = pathname === '/' || pathname === '';
    if (isHome) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: "/",
        "aria-label": "Back to Home",
        className: "fixed top-3 left-[18px] sm:left-[32px] md:left-[54px] lg:left-[100px] xl:left-[152px] 2xl:left-[192px] z-40 inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-[#E5BC64] bg-[#FFFBF2]/95 px-3 text-xs font-bold text-[#7E1420] shadow-lg backdrop-blur-md transition-transform hover:scale-105",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                className: "h-4 w-4 shrink-0"
            }, void 0, false, {
                fileName: "[project]/src/app/providers.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "hidden sm:inline whitespace-nowrap",
                children: "Temples"
            }, void 0, false, {
                fileName: "[project]/src/app/providers.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/providers.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
function Providers({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QueryClientProvider"], {
        client: queryClient,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MotionConfig"], {
            reducedMotion: "user",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CurrencyContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CurrencyProvider"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AccountContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AccountProvider"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$CartContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartProvider"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-h-screen parchment-bg text-[#2B1B14]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TemplePillarFrame$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TemplePillarFrame"], {
                                    fullHeight: true,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FloatingBackControl, {}, void 0, false, {
                                            fileName: "[project]/src/app/providers.tsx",
                                            lineNumber: 51,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                                            className: "flex-1 min-w-0",
                                            children: children
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/providers.tsx",
                                            lineNumber: 52,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/providers.tsx",
                                    lineNumber: 50,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$AccountModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AccountModal"], {}, void 0, false, {
                                    fileName: "[project]/src/app/providers.tsx",
                                    lineNumber: 54,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Toaster"], {
                                    position: "bottom-right",
                                    richColors: true
                                }, void 0, false, {
                                    fileName: "[project]/src/app/providers.tsx",
                                    lineNumber: 55,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/providers.tsx",
                            lineNumber: 49,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/providers.tsx",
                        lineNumber: 48,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/providers.tsx",
                    lineNumber: 47,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/providers.tsx",
                lineNumber: 46,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/providers.tsx",
            lineNumber: 45,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/providers.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/common/Button.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const VARIANT_CLASSES = {
    primary: 'bg-[#7E0D1B] text-[#FFF8EA] hover:bg-[#9D1727] dark:bg-[#F5D88A] dark:text-[#0B3A46] dark:hover:bg-[#FBE5A8]',
    secondary: 'bg-[#F3E2BC] text-[#4B2314] hover:bg-[#EBD19B] dark:bg-[#196B7D] dark:text-[#FFF6E5] dark:hover:bg-[#24869B]',
    outline: 'border border-[#D4A246] text-[#4B2314] hover:border-[#7E0D1B] hover:text-[#7E0D1B] dark:border-[#E5B95E]/40 dark:text-[#FFF6E5] dark:hover:border-[#F5D88A] dark:hover:text-[#F5D88A]',
    ghost: 'text-[#5E1119] hover:bg-[#7E0D1B]/8 dark:text-[#F5D88A] dark:hover:bg-[#F5D88A]/12',
    gold: 'bg-[#E5B95E] text-[#3B1E12] hover:bg-[#F5D88A] font-semibold'
};
const SIZE_CLASSES = {
    sm: 'min-h-[38px] px-4 py-2 text-xs tracking-wide',
    md: 'min-h-[44px] px-6 py-2.5 text-sm',
    lg: 'min-h-[50px] px-7 py-3 text-sm font-medium'
};
const Button = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ref: ref,
        type: type,
        className: `inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/common/Button.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)));
Button.displayName = 'Button';
}),"[project]/src/components/layout/AccountModal.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AccountModal",
    ()=>AccountModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AccountContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AccountContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/Button.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
function AccountModal() {
    const { isOpen, closeAccount, sankalpaProfile, updateSankalpaProfile } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AccountContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAccount"])();
    const [devoteeName, setDevoteeName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(sankalpaProfile.devoteeName);
    const [birthStar, setBirthStar] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(sankalpaProfile.birthStar);
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(sankalpaProfile.email);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isOpen) {
            setDevoteeName(sankalpaProfile.devoteeName);
            setBirthStar(sankalpaProfile.birthStar);
            setEmail(sankalpaProfile.email);
        }
    }, [
        isOpen,
        sankalpaProfile
    ]);
    const handleSave = (e)=>{
        e.preventDefault();
        updateSankalpaProfile({
            devoteeName: devoteeName.trim(),
            birthStar: birthStar.trim(),
            email: email.trim()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success('Sankalpa profile saved for this session.');
        closeAccount();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-50 flex items-center justify-center p-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    onClick: closeAccount,
                    className: "absolute inset-0 bg-[#0D4A58]/70 backdrop-blur-sm"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                    lineNumber: 38,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 12,
                        scale: 0.98
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        y: 8,
                        scale: 0.98
                    },
                    transition: {
                        duration: 0.22,
                        ease: [
                            0.16,
                            1,
                            0.3,
                            1
                        ]
                    },
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-label": "My Account and Sankalpa details",
                    className: "relative w-full max-w-md rounded-xl bg-[#FFF8EA] dark:bg-[#135B6B] border border-[#DEC07D] dark:border-[#E5B95E]/35 shadow-2xl overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between px-6 py-4 border-b border-[#E5C98E] dark:border-[#E5B95E]/25",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                            className: "h-5 w-5 text-[#7E0D1B] dark:text-[#F5D88A]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 57,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-display text-2xl font-semibold text-[#5E1119] dark:text-[#FFF6E5]",
                                            children: "My Account"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 58,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                                    lineNumber: 56,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: closeAccount,
                                    "aria-label": "Close account modal",
                                    className: "inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5E1119] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/AccountModal.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                                    lineNumber: 62,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                            lineNumber: 55,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: handleSave,
                            className: "p-6 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#5B3E2F] dark:text-[#D4EEF3] leading-relaxed",
                                    children: "Pre-fill your Sankalpa details so priests can include your name and birth star on added rituals. Existing AstroVed sign-in attaches directly at checkout."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                                    lineNumber: 73,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "devoteeName",
                                            className: "block text-xs font-medium text-[#5B2711] dark:text-[#F5D88A]",
                                            children: "Devotee Name"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 78,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "devoteeName",
                                            value: devoteeName,
                                            onChange: (e)=>setDevoteeName(e.target.value),
                                            placeholder: "Full name for Sankalpa",
                                            className: "w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#196B7D] px-3.5 text-sm text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#B5DDE5]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 84,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "birthStar",
                                            className: "block text-xs font-medium text-[#5B2711] dark:text-[#F5D88A]",
                                            children: "Birth Star (Nakshatra)"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 94,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "birthStar",
                                            value: birthStar,
                                            onChange: (e)=>setBirthStar(e.target.value),
                                            placeholder: "e.g., Rohini, Ashwini, Magha",
                                            className: "w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#196B7D] px-3.5 text-sm text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#B5DDE5]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 100,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            htmlFor: "accountEmail",
                                            className: "block text-xs font-medium text-[#5B2711] dark:text-[#F5D88A]",
                                            children: "Email Address"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 110,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            id: "accountEmail",
                                            type: "email",
                                            value: email,
                                            onChange: (e)=>setEmail(e.target.value),
                                            placeholder: "you@example.com",
                                            className: "w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#196B7D] px-3.5 text-sm text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#B5DDE5]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 116,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                                    lineNumber: 109,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-2 flex items-center justify-end gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: closeAccount,
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 127,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$Button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "submit",
                                            variant: "primary",
                                            size: "sm",
                                            children: "Save Details"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                                            lineNumber: 130,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                                    lineNumber: 126,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/AccountModal.tsx",
                            lineNumber: 72,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/AccountModal.tsx",
                    lineNumber: 45,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/AccountModal.tsx",
            lineNumber: 37,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/AccountModal.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/layout/TemplePillarFrame.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TemplePillarFrame",
    ()=>TemplePillarFrame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/assets.ts [app-ssr] (ecmascript)");
;
;
function TemplePillarFrame({ children, fullHeight = false }) {
    const topClass = fullHeight ? 'top-0' : 'top-[64px]';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex min-h-screen w-full overflow-x-clip parchment-bg",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                "aria-hidden": "true",
                className: `pointer-events-none fixed ${topClass} bottom-0 left-0 w-[12px] sm:w-[24px] md:w-[44px] lg:w-[86px] xl:w-[138px] 2xl:w-[178px] z-30 overflow-hidden border-r border-[#D69E3A]/90 lg:border-r-2 shadow-[4px_0_18px_-4px_rgba(92,50,12,0.38)]`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PILLAR_ASSETS"].leftGold,
                        alt: "",
                        className: "h-full w-full object-cover object-top"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-l from-[#D69E3A]/20 via-transparent to-transparent dark:from-[#0D4A58]/30 dark:via-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                "aria-hidden": "true",
                className: `pointer-events-none fixed ${topClass} bottom-0 right-0 w-[12px] sm:w-[24px] md:w-[44px] lg:w-[86px] xl:w-[138px] 2xl:w-[178px] z-30 overflow-hidden border-l border-[#D69E3A]/90 lg:border-l-2 shadow-[-4px_0_18px_-4px_rgba(92,50,12,0.38)]`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$assets$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PILLAR_ASSETS"].rightGold,
                        alt: "",
                        className: "h-full w-full object-cover object-top"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-[#D69E3A]/20 via-transparent to-transparent dark:from-[#0D4A58]/30 dark:via-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex flex-col min-w-0 pl-[12px] pr-[12px] sm:pl-[24px] sm:pr-[24px] md:pl-[44px] md:pr-[44px] lg:pl-[86px] lg:pr-[86px] xl:pl-[138px] xl:pr-[138px] 2xl:pl-[178px] 2xl:pr-[178px]",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/TemplePillarFrame.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),"[project]/src/config/assets.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ASSET_BY_KEY",
    ()=>ASSET_BY_KEY,
    "GENERATED_ASSETS",
    ()=>GENERATED_ASSETS,
    "PILLAR_ASSETS",
    ()=>PILLAR_ASSETS,
    "TEMPLE_ART",
    ()=>TEMPLE_ART,
    "getAstroVedTempleImage",
    ()=>getAstroVedTempleImage,
    "getTempleArtwork",
    ()=>getTempleArtwork,
    "withBase",
    ()=>withBase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$astrovedImages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/astrovedImages.ts [app-ssr] (ecmascript)");
;
const BASE = '/temple';
function withBase(assetPath) {
    if (/^https?:\/\//i.test(assetPath)) return assetPath;
    const clean = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
    return `${BASE}${clean}`;
}
const GENERATED_ASSETS = {
    heroTempleSunrise: withBase('/src/assets/images/hero_temple_sunrise_1798459034054.jpg'),
    categoryAbhishekam: withBase('/src/assets/images/category_abhishekam_1798459034359.jpg'),
    categoryHoma: withBase('/src/assets/images/category_homa_1798459034708.jpg'),
    categoryPooja: withBase('/src/assets/images/category_pooja_1798459036455.jpg'),
    categorySpecial: withBase('/src/assets/images/category_special_1798459036463.jpg'),
    deityTempleSanctum: withBase('/src/assets/images/deity_temple_sanctum_1798459036175.jpg')
};
const PILLAR_ASSETS = {
    leftGold: withBase('/assets/pillars/pillar_left_gold.jpg'),
    rightGold: withBase('/assets/pillars/pillar_right_gold.jpg'),
    leftTall: withBase('/assets/pillars/pillar_left_tall.jpg'),
    rightTall: withBase('/assets/pillars/pillar_right_tall.jpg'),
    brassBell3d: withBase('/assets/pillars/brass_temple_bell_3d.png'),
    bhairavaHeroArch: withBase('/assets/pillars/bhairava_hero_arch.jpg'),
    aboutTempleGopuram: withBase('/assets/pillars/about_temple_gopuram.jpg'),
    ritualProcedurePhoto: withBase('/assets/pillars/ritual_procedure_photo.jpg'),
    sunsetTempleBanner: withBase('/assets/pillars/sunset_temple_banner.jpg')
};
const TEMPLE_ART = {
    heroCholaTempleHd: withBase('/assets/temple-art/hero_chola_temple_hd.jpg'),
    heroGopuramDeity: withBase('/assets/temple-art/hero_gopuram_deity.jpg'),
    ketuArchDeity: withBase('/assets/temple-art/ketu_arch_deity.jpg'),
    ketuMeditation: withBase('/assets/temple-art/ketu_meditation.jpg'),
    svcAbhishekam: withBase('/assets/temple-art/svc_abhishekam.jpg'),
    svcHoma: withBase('/assets/temple-art/svc_homa.jpg'),
    svcPooja: withBase('/assets/temple-art/svc_pooja.jpg'),
    svcSpecial: withBase('/assets/temple-art/svc_special.jpg'),
    venkateswara: withBase('/assets/temple-art/deity_venkateswara.jpg'),
    lakshmi: withBase('/assets/temple-art/deity_lakshmi.jpg'),
    ganapathi: withBase('/assets/temple-art/deity_ganapathi.jpg'),
    shiva: withBase('/assets/temple-art/deity_shiva.jpg'),
    muruga: withBase('/assets/temple-art/deity_muruga.jpg'),
    navagraha: withBase('/assets/temple-art/deity_navagraha.jpg'),
    durga: withBase('/assets/temple-art/deity_durga.jpg'),
    shani: withBase('/assets/temple-art/deity_shani.jpg'),
    ayyappa: withBase('/assets/temple-art/deity_ayyappa.jpg'),
    bhairava: withBase('/assets/temple-art/deity_bhairava.jpg'),
    archTirupati: withBase('/assets/temple-art/arch_tirupati.jpg'),
    archLakshmi: withBase('/assets/temple-art/arch_lakshmi.jpg'),
    archGanapathi: withBase('/assets/temple-art/arch_ganapathi.jpg'),
    archShiva: withBase('/assets/temple-art/arch_shiva.jpg'),
    archMuruga: withBase('/assets/temple-art/arch_muruga.jpg')
};
const ASSET_BY_KEY = {
    hero: GENERATED_ASSETS.heroTempleSunrise,
    abhishekam: GENERATED_ASSETS.categoryAbhishekam,
    homa: GENERATED_ASSETS.categoryHoma,
    pooja: GENERATED_ASSETS.categoryPooja,
    special: GENERATED_ASSETS.categorySpecial,
    sanctum: GENERATED_ASSETS.deityTempleSanctum
};
function getAstroVedTempleImage(slug) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$astrovedImages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ASTROVED_TEMPLE_IMAGES"][slug];
}
function getTempleArtwork(slug, fallbackKey) {
    const s = slug.toLowerCase();
    if (s === 'ketu' || s.includes('kethu')) return TEMPLE_ART.ketuArchDeity;
    if (s.includes('bhairava')) return PILLAR_ASSETS.bhairavaHeroArch;
    if (s.includes('lakshmi') || s.includes('kamadhenu')) return TEMPLE_ART.lakshmi;
    if (s.includes('ganesh') || s.includes('ganapathi') || s.includes('ganapati')) return TEMPLE_ART.ganapathi;
    if (s.includes('shiva') || s.includes('nandi') || s.includes('nataraj') || s.includes('nalvar') || s.includes('sharabha')) return TEMPLE_ART.shiva;
    if (s.includes('murug')) return TEMPLE_ART.muruga;
    if (s.includes('navagraha') || s.includes('budhan') || s.includes('guru') || s.includes('surya') || s.includes('chandra') || s.includes('sukra') || s.includes('chevvai') || s.includes('rahu')) return TEMPLE_ART.navagraha;
    if (s.includes('durga') || s.includes('varahi') || s.includes('pratyangira') || s.includes('angali') || s.includes('saraswati') || s.includes('bala-tripura') || s.includes('maha-meru') || s.includes('draupadi')) return TEMPLE_ART.durga;
    if (s.includes('shani')) return TEMPLE_ART.shani;
    if (s.includes('ayyappa') || s.includes('agastya') || s.includes('sai-baba') || s.includes('kuber')) return TEMPLE_ART.ayyappa;
    if (s.includes('vishnu') || s.includes('krishna') || s.includes('dhanvantri') || s.includes('hayagriva')) return TEMPLE_ART.venkateswara;
    return ASSET_BY_KEY[fallbackKey];
}
}),"[project]/src/config/astrovedImages.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


/**
 * Authentic live deity images fetched directly from astroved.com/temple/wp-json/wp/v2/posts.
 * All 49 temple shrines are mapped directly to their official AstroVed artwork.
 */ __turbopack_context__.s([
    "ASTROVED_TEMPLE_IMAGES",
    ()=>ASTROVED_TEMPLE_IMAGES
]);
const ASTROVED_TEMPLE_IMAGES = {
    ketu: 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-ketu.jpg',
    'budhan-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-budha.jpg',
    'rahu-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-rahu.jpg',
    'guru-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-guru.jpg',
    'chevvai-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2023/01/mars.jpg',
    'sukra-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-venus.jpg',
    'chandra-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-moon.jpg',
    'shani-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-shani.jpg',
    'surya-bhagavan-temple': 'https://www.astroved.com/temple/wp-content/uploads/2021/11/temple-surya.jpg',
    'ganesha-statue': 'https://www.astroved.com/temple/wp-content/uploads/2021/02/astroved-temple-ganesh.jpg',
    'vyasa-draupadi': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-draupadi-1.jpg',
    'shiva-lingam': 'https://www.astroved.com/temple/wp-content/uploads/2021/02/astroved-temple-shiva-lingam.jpg',
    navagraha: 'https://www.astroved.com/temple/wp-content/uploads/2021/07/NinePlanet.jpg',
    dhanvantri: 'https://www.astroved.com/temple/wp-content/uploads/2021/06/AstroVed-Temple-Dhanvantri-1-1.jpg',
    nandi: 'https://www.astroved.com/temple/wp-content/uploads/2021/06/AstroVed-Temple-Nandi-1.jpg',
    'varahi-devi': 'https://www.astroved.com/temple/wp-content/uploads/2021/02/astroved-temple-varahi.jpg',
    'pratyangira-devi': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/AstroVed-Temple-Pratyangira-2.jpg',
    'lakshmi-devi': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-Lakshmi-2.jpg',
    murugan: 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-Muruga-2.jpg',
    'maha-vishnu': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-Maha-Vishnu-1.jpg',
    'goddess-angali': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/AstroVed-Temple-Pratyangira-3.jpg',
    'shreem-brzee-lakshmi': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-Lakshmi-2.jpg',
    'ganesha-anjenaya': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/AstroVed-Temple-Ganesha-Anjenaya-1.jpg',
    saraswati: 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-Saraswati-1.jpg',
    'agastya-rishi': 'https://www.astroved.com/temple/wp-content/uploads/2021/04/Astroved-Temple-Agastya.jpg',
    'bala-tripura-sundari': 'https://www.astroved.com/temple/wp-content/uploads/2021/01/astroved-temple-bala.jpg',
    chakrathalwar: 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-Chakrathalwar-1.jpg',
    ayyappa: 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Astroved-Temple-Ayyappa-1.jpg',
    'shirdi-sai-baba': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/AstroVed-Temple-Dattatreya-Shirdi-Sai-Baba.jpg',
    'siddhi-buddhi-ganapathi': 'https://www.astroved.com/temple/wp-content/uploads/2021/06/Ganesha-with-siddhi-and-buddhi.jpg',
    'lord-kuber': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Kubera.jpg',
    hayagriva: 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Hayagriva.jpg',
    'maa-durga': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Durga.jpg',
    'kaala-bhairava': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Kala-Bhairava.jpg',
    hanuman: 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-temple-Hanuman.jpg',
    'heramba-ganapati': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Heramba-Ganapati.jpg',
    'lord-bala-murugan': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Bala-Muruga.jpg',
    'kamadhenu-cow': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Kamadhenu.jpg',
    'maha-meru': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Maha-Meru.jpg',
    'haridra-ganapati': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Haridra-Ganapati.jpg',
    'kshipra-ganapathi': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Kshipra-Ganapati.jpg',
    narasimha: 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Narasimha.jpg',
    'shri-krishna': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Krishna.jpg',
    'lakshmi-kuberar': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Lakshmi-Kubera.jpg',
    natarajar: 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Nataraja.jpg',
    'lakshmi-narayan': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Lakshmi-Narayana.jpg',
    nalvar: 'https://www.astroved.com/temple/wp-content/uploads/2021/07/Astroved-Temple-Appar.jpg',
    'panchamukhi-ganesha': 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Panchamukha-Ganapati.jpg',
    sharabha: 'https://www.astroved.com/temple/wp-content/uploads/2021/07/AstroVed-Temple-Sarabeshwara.jpg'
};
}),"[project]/src/context/AccountContext.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AccountProvider",
    ()=>AccountProvider,
    "useAccount",
    ()=>useAccount
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const AccountContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AccountProvider({ children }) {
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sankalpaProfile, setSankalpaProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        devoteeName: '',
        birthStar: '',
        email: ''
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AccountContext.Provider, {
        value: {
            isOpen,
            openAccount: ()=>setIsOpen(true),
            closeAccount: ()=>setIsOpen(false),
            sankalpaProfile,
            updateSankalpaProfile: setSankalpaProfile
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AccountContext.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
function useAccount() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AccountContext);
    if (!ctx) throw new Error('useAccount must be used inside AccountProvider');
    return ctx;
}
}),"[project]/src/context/CartContext.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/cartService.ts [app-ssr] (ecmascript)");
;
;
;
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function CartProvider({ children }) {
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadStoredCart"]);
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [remoteCart, setRemoteCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        remoteTotalText: '',
        remoteSyncedCount: 0,
        remoteCartUrl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ASTROVED_SHOPPING_CART_URL"],
        upstreamReachable: false,
        isSyncing: false,
        lastSyncedAt: null,
        error: null
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveStoredCart"])(items);
    }, [
        items
    ]);
    const { totalCount, subtotal, primaryCurrencyCode, primaryCurrencySymbol } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const count = items.reduce((sum, item)=>sum + item.quantity, 0);
        const sum = items.reduce((acc, item)=>acc + item.unitPrice * item.quantity, 0);
        return {
            totalCount: count,
            subtotal: sum,
            primaryCurrencyCode: items[0]?.currencyCode ?? 'INR',
            primaryCurrencySymbol: items[0]?.currencySymbol ?? '₹'
        };
    }, [
        items
    ]);
    const syncRemoteCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        setRemoteCart((prev)=>({
                ...prev,
                isSyncing: true,
                error: null
            }));
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchAstroVedRemoteCart"])(primaryCurrencyCode);
            setRemoteCart({
                remoteTotalText: data.remoteTotalText || '',
                remoteSyncedCount: data.syncedProductsCount ?? 0,
                remoteCartUrl: data.remoteCartUrl || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ASTROVED_SHOPPING_CART_URL"],
                upstreamReachable: Boolean(data.upstreamReachable),
                isSyncing: false,
                lastSyncedAt: data.syncedAt ?? new Date().toISOString(),
                error: data.error ?? null
            });
        } catch  {
            setRemoteCart((prev)=>({
                    ...prev,
                    isSyncing: false,
                    upstreamReachable: false,
                    error: 'Could not sync with AstroVed cart right now.'
                }));
        }
    }, [
        primaryCurrencyCode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isOpen) {
            void syncRemoteCart();
        }
    }, [
        isOpen,
        syncRemoteCart
    ]);
    const addItem = (item, qty = 1)=>{
        const cartKey = [
            item.productId,
            item.variationId,
            item.subVariationId ?? 'none',
            item.currencyCode
        ].join(':');
        setItems((prev)=>{
            const existing = prev.find((p)=>p.cartKey === cartKey);
            if (existing) {
                return prev.map((p)=>p.cartKey === cartKey ? {
                        ...p,
                        quantity: p.quantity + qty,
                        sankalpaNote: item.sankalpaNote || p.sankalpaNote
                    } : p);
            }
            return [
                ...prev,
                {
                    ...item,
                    cartKey,
                    quantity: qty
                }
            ];
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success(`Added to cart: ${item.productName}`);
        setRemoteCart((prev)=>({
                ...prev,
                isSyncing: true,
                error: null
            }));
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addToAstroVedRemoteCart"])({
            productId: item.productId,
            productName: item.productName,
            currency: item.currencyCode
        }).then((res)=>{
            setRemoteCart({
                remoteTotalText: res.remoteTotalText || '',
                remoteSyncedCount: res.syncedProductsCount ?? 0,
                remoteCartUrl: res.remoteCartUrl || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ASTROVED_SHOPPING_CART_URL"],
                upstreamReachable: Boolean(res.ok),
                isSyncing: false,
                lastSyncedAt: res.syncedAt ?? new Date().toISOString(),
                error: null
            });
            if (res.added) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success(`Synced with AstroVed cart (#${item.productId})`);
            }
        }).catch(()=>{
            setRemoteCart((prev)=>({
                    ...prev,
                    isSyncing: false,
                    error: 'Saved locally — use "Add on AstroVed" link to sync directly.'
                }));
        });
    };
    const updateQuantity = (cartKey, quantity)=>{
        if (quantity <= 0) {
            removeItem(cartKey);
            return;
        }
        setItems((prev)=>prev.map((item)=>item.cartKey === cartKey ? {
                    ...item,
                    quantity
                } : item));
    };
    const removeItem = (cartKey)=>{
        setItems((prev)=>prev.filter((item)=>item.cartKey !== cartKey));
    };
    const clearCart = ()=>{
        setItems([]);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clearStoredCart"])();
        setRemoteCart((prev)=>({
                ...prev,
                remoteSyncedCount: 0,
                remoteTotalText: ''
            }));
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clearAstroVedRemoteCartSession"])().catch(()=>{});
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            items,
            isOpen,
            openCart: ()=>setIsOpen(true),
            closeCart: ()=>setIsOpen(false),
            addItem,
            updateQuantity,
            removeItem,
            clearCart,
            syncRemoteCart,
            remoteCart,
            totalCount,
            subtotal,
            primaryCurrencyCode,
            primaryCurrencySymbol
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/CartContext.tsx",
        lineNumber: 198,
        columnNumber: 5
    }, this);
}
function useCart() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!ctx) throw new Error('useCart must be used inside CartProvider');
    return ctx;
}
}),"[project]/src/context/CurrencyContext.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CurrencyProvider",
    ()=>CurrencyProvider,
    "useCurrency",
    ()=>useCurrency
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const CURRENCY_STORAGE_KEY = 'astroved_temple_currency';
const CurrencyContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function getInitialCurrency() {
    if ("TURBOPACK compile-time truthy", 1) return 'INR';
    //TURBOPACK unreachable
    ;
}
function CurrencyProvider({ children }) {
    const [currency, setCurrencyState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(getInitialCurrency);
    const setCurrency = (next)=>{
        setCurrencyState(next);
        try {
            window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
        } catch  {
        // Ignore storage errors
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CurrencyContext.Provider, {
        value: {
            currency,
            setCurrency
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/CurrencyContext.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
function useCurrency() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(CurrencyContext);
    if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
    return ctx;
}
}),"[project]/src/services/cartService.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ASTROVED_SHOPPING_CART_URL",
    ()=>ASTROVED_SHOPPING_CART_URL,
    "addToAstroVedRemoteCart",
    ()=>addToAstroVedRemoteCart,
    "buildAstroVedAddToCartUrl",
    ()=>buildAstroVedAddToCartUrl,
    "buildAstroVedCartSummary",
    ()=>buildAstroVedCartSummary,
    "clearAstroVedRemoteCartSession",
    ()=>clearAstroVedRemoteCartSession,
    "clearStoredCart",
    ()=>clearStoredCart,
    "fetchAstroVedRemoteCart",
    ()=>fetchAstroVedRemoteCart,
    "isSafeAstroVedUrl",
    ()=>isSafeAstroVedUrl,
    "loadStoredCart",
    ()=>loadStoredCart,
    "saveStoredCart",
    ()=>saveStoredCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$httpClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/httpClient.ts [app-ssr] (ecmascript)");
;
const CART_STORAGE_KEY = 'astroved_temple_cart_v1';
const ASTROVED_SHOPPING_CART_URL = 'https://www.astroved.com/shoppingcart.aspx';
const ASTROVED_ADD_CART_BASE = 'https://www.astroved.com/Cart.aspx';
function buildAstroVedAddToCartUrl(productId, productName) {
    const safeId = Number.isInteger(productId) && productId > 0 ? String(productId) : '';
    const params = new URLSearchParams();
    params.set('id', safeId);
    params.set('productName', productName.trim().slice(0, 120));
    return `${ASTROVED_ADD_CART_BASE}?${params.toString()}`;
}
function isSafeAstroVedUrl(url) {
    if (!url) return false;
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'https:' && parsed.hostname.toLowerCase() === 'www.astroved.com';
    } catch  {
        return false;
    }
}
async function addToAstroVedRemoteCart(payload) {
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$httpClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["httpClient"].post('/cart/add', payload);
    return data;
}
async function fetchAstroVedRemoteCart(currency = 'INR') {
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$httpClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["httpClient"].get('/cart', {
        params: {
            currency
        }
    });
    return data;
}
async function clearAstroVedRemoteCartSession() {
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$httpClient$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["httpClient"].delete('/cart/session');
}
function loadStoredCart() {
    if ("TURBOPACK compile-time truthy", 1) return [];
    //TURBOPACK unreachable
    ;
}
function saveStoredCart(items) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function clearStoredCart() {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function buildAstroVedCartSummary(items) {
    return {
        items: items.map((item)=>({
                productId: item.productId,
                variationId: item.variationId,
                subVariationId: item.subVariationId,
                quantity: item.quantity,
                currencyCode: item.currencyCode,
                sankalpaNote: item.sankalpaNote ?? '',
                addToCartUrl: buildAstroVedAddToCartUrl(item.productId, item.productName)
            })),
        itemCount: items.reduce((sum, i)=>sum + i.quantity, 0),
        subtotal: items.reduce((sum, i)=>sum + i.unitPrice * i.quantity, 0)
    };
}
}),"[project]/src/services/httpClient.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "httpClient",
    ()=>httpClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
const httpClient = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: '/api',
    timeout: 12000,
    withCredentials: true,
    headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
    }
});
})]})(),"[externals]/assert [external] (assert, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/events [external] (events, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/http [external] (http, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),"[externals]/http2 [external] (http2, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),"[externals]/https [external] (https, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),"[externals]/net [external] (net, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),"[externals]/stream [external] (stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),"[externals]/tls [external] (tls, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),"[externals]/tty [external] (tty, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),"[externals]/url [external] (url, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),"[externals]/util [external] (util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),"[externals]/zlib [external] (zlib, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__04cffbuhhsdw8._.js.map