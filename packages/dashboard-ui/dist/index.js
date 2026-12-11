"use client";
"use client";

// ../../node_modules/next-themes/dist/index.mjs
import * as t from "react";
var M = (e, i, s, u, m, a, l, h) => {
  let d = document.documentElement, w = ["light", "dark"];
  function p(n) {
    (Array.isArray(e) ? e : [e]).forEach((y) => {
      let k = y === "class", S = k && a ? m.map((f) => a[f] || f) : m;
      k ? (d.classList.remove(...S), d.classList.add(a && a[n] ? a[n] : n)) : d.setAttribute(y, n);
    }), R(n);
  }
  function R(n) {
    h && w.includes(n) && (d.style.colorScheme = n);
  }
  function c() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  if (u) p(u);
  else try {
    let n = localStorage.getItem(i) || s, y = l && n === "system" ? c() : n;
    p(y);
  } catch (n) {
  }
};
var b = ["light", "dark"];
var I = "(prefers-color-scheme: dark)";
var O = typeof window == "undefined";
var x = t.createContext(void 0);
var U = { setTheme: (e) => {
}, themes: [] };
var z = () => {
  var e;
  return (e = t.useContext(x)) != null ? e : U;
};
var J = (e) => t.useContext(x) ? t.createElement(t.Fragment, null, e.children) : t.createElement(V, { ...e });
var N = ["light", "dark"];
var V = ({ forcedTheme: e, disableTransitionOnChange: i = false, enableSystem: s = true, enableColorScheme: u = true, storageKey: m = "theme", themes: a = N, defaultTheme: l = s ? "system" : "light", attribute: h = "data-theme", value: d, children: w, nonce: p, scriptProps: R }) => {
  let [c, n] = t.useState(() => H(m, l)), [T, y] = t.useState(() => c === "system" ? E() : c), k = d ? Object.values(d) : a, S = t.useCallback((o) => {
    let r = o;
    if (!r) return;
    o === "system" && s && (r = E());
    let v = d ? d[r] : r, C = i ? W(p) : null, P = document.documentElement, L = (g) => {
      g === "class" ? (P.classList.remove(...k), v && P.classList.add(v)) : g.startsWith("data-") && (v ? P.setAttribute(g, v) : P.removeAttribute(g));
    };
    if (Array.isArray(h) ? h.forEach(L) : L(h), u) {
      let g = b.includes(l) ? l : null, D = b.includes(r) ? r : g;
      P.style.colorScheme = D;
    }
    C == null || C();
  }, [p]), f = t.useCallback((o) => {
    let r = typeof o == "function" ? o(c) : o;
    n(r);
    try {
      localStorage.setItem(m, r);
    } catch (v) {
    }
  }, [c]), A = t.useCallback((o) => {
    let r = E(o);
    y(r), c === "system" && s && !e && S("system");
  }, [c, e]);
  t.useEffect(() => {
    let o = window.matchMedia(I);
    return o.addListener(A), A(o), () => o.removeListener(A);
  }, [A]), t.useEffect(() => {
    let o = (r) => {
      r.key === m && (r.newValue ? n(r.newValue) : f(l));
    };
    return window.addEventListener("storage", o), () => window.removeEventListener("storage", o);
  }, [f]), t.useEffect(() => {
    S(e != null ? e : c);
  }, [e, c]);
  let Q = t.useMemo(() => ({ theme: c, setTheme: f, forcedTheme: e, resolvedTheme: c === "system" ? T : c, themes: s ? [...a, "system"] : a, systemTheme: s ? T : void 0 }), [c, f, e, T, s, a]);
  return t.createElement(x.Provider, { value: Q }, t.createElement(_, { forcedTheme: e, storageKey: m, attribute: h, enableSystem: s, enableColorScheme: u, defaultTheme: l, value: d, themes: a, nonce: p, scriptProps: R }), w);
};
var _ = t.memo(({ forcedTheme: e, storageKey: i, attribute: s, enableSystem: u, enableColorScheme: m, defaultTheme: a, value: l, themes: h, nonce: d, scriptProps: w }) => {
  let p = JSON.stringify([s, i, a, e, h, l, u, m]).slice(1, -1);
  return t.createElement("script", { ...w, suppressHydrationWarning: true, nonce: typeof window == "undefined" ? d : "", dangerouslySetInnerHTML: { __html: `(${M.toString()})(${p})` } });
});
var H = (e, i) => {
  if (O) return;
  let s;
  try {
    s = localStorage.getItem(e) || void 0;
  } catch (u) {
  }
  return s || i;
};
var W = (e) => {
  let i = document.createElement("style");
  return e && i.setAttribute("nonce", e), i.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), document.head.appendChild(i), () => {
    window.getComputedStyle(document.body), setTimeout(() => {
      document.head.removeChild(i);
    }, 1);
  };
};
var E = (e) => (e || (e = window.matchMedia(I)), e.matches ? "dark" : "light");

// src/providers/ThemeProvider.tsx
import { jsx } from "react/jsx-runtime";
function ThemeProvider({ children }) {
  return /* @__PURE__ */ jsx(
    J,
    {
      attribute: "data-theme",
      defaultTheme: "light",
      enableSystem: false,
      disableTransitionOnChange: true,
      children
    }
  );
}

// src/components/ThemeToggle.tsx
import { useEffect as useEffect2, useState as useState2 } from "react";
import { Moon, Sun } from "lucide-react";
import { jsx as jsx2 } from "react/jsx-runtime";
function ThemeToggle() {
  const { theme, setTheme } = z();
  const [mounted, setMounted] = useState2(false);
  useEffect2(() => {
    setMounted(true);
  }, []);
  if (!mounted) {
    return /* @__PURE__ */ jsx2(
      "button",
      {
        type: "button",
        "aria-label": "Toggle theme",
        className: "rounded-lg border border-dashboard-border\r\n          bg-dashboard-surface p-2 text-dashboard-text",
        children: /* @__PURE__ */ jsx2(Sun, { size: 20 })
      }
    );
  }
  const isDark = theme === "dark";
  return /* @__PURE__ */ jsx2(
    "button",
    {
      type: "button",
      onClick: () => setTheme(isDark ? "light" : "dark"),
      "aria-label": "Toggle theme",
      className: "rounded-lg border border-dashboard-border\r\n        bg-dashboard-surface p-2 text-dashboard-text\r\n        hover:opacity-80",
      children: isDark ? /* @__PURE__ */ jsx2(Sun, { size: 20 }) : /* @__PURE__ */ jsx2(Moon, { size: 20 })
    }
  );
}

// src/components/utility/button/button.tsx
import Link from "next/link";
import { Fragment as Fragment2, jsx as jsx3, jsxs } from "react/jsx-runtime";
function Button({
  children,
  variant = "primary",
  outline = false,
  size = "md",
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  loading = false,
  href,
  type = "button",
  onClick,
  className = "",
  ...rest
}) {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm min-h-[36px]",
    md: "px-4 py-2 text-sm min-h-[40px]",
    lg: "px-5 py-3 text-base min-h-[48px]"
  };
  const variants = {
    primary: {
      solid: `bg-primary border border-primary text-white 
      hover:bg-transparent hover:text-primary 
      focus:ring-primary-500`,
      outline: "bg-transparent border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white focus:ring-primary-500"
    },
    secondary: {
      solid: "bg-gray-600 border border-gray-600 text-white hover:bg-transparent hover:text-gray-600 focus:ring-gray-500",
      outline: "bg-transparent border border-gray-600 text-gray-600 hover:bg-gray-600 hover:text-white focus:ring-gray-500"
    },
    success: {
      solid: "bg-green-600 border border-green-600 text-white hover:bg-transparent hover:text-green-600 focus:ring-green-500",
      outline: "bg-transparent border border-green-600 text-green-600 hover:bg-green-600 hover:text-white focus:ring-green-500"
    },
    danger: {
      solid: "bg-red-600 border border-red-600 text-white hover:bg-transparent hover:text-red-600 focus:ring-red-500",
      outline: "bg-transparent border border-red-600 text-red-600 hover:bg-red-600 hover:text-white focus:ring-red-500"
    },
    warning: {
      solid: "bg-yellow-500 border border-yellow-500 text-black hover:bg-transparent hover:text-yellow-600 focus:ring-yellow-500",
      outline: "bg-transparent border border-yellow-500 text-yellow-700 hover:bg-yellow-500 hover:text-black focus:ring-yellow-500"
    },
    info: {
      solid: "bg-cyan-600 border border-cyan-600 text-white hover:bg-transparent hover:text-cyan-600 focus:ring-cyan-500",
      outline: "bg-transparent border border-cyan-600 text-cyan-600 hover:bg-cyan-600 hover:text-white focus:ring-cyan-500"
    },
    dark: {
      solid: "bg-gray-900 border border-gray-900 text-white hover:bg-transparent hover:text-gray-900 focus:ring-gray-700",
      outline: "bg-transparent border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white focus:ring-gray-700"
    },
    light: {
      solid: "bg-gray-100 border border-gray-300 text-gray-900 hover:bg-transparent hover:text-gray-700 focus:ring-gray-300",
      outline: "bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:ring-gray-300"
    },
    link: {
      solid: "bg-transparent border-transparent text-blue-600 hover:text-blue-800 hover:underline focus:ring-0",
      outline: "bg-transparent border-transparent text-blue-600 hover:text-blue-800 hover:underline focus:ring-0"
    }
  };
  const widthStyle = fullWidth ? "w-full" : "";
  const classes = `
    ${baseStyles}
    ${sizeStyles[size]}
    ${variants[variant][outline ? "outline" : "solid"]}
    ${widthStyle}
    ${className}
  `;
  const content = /* @__PURE__ */ jsxs(Fragment2, { children: [
    loading ? /* @__PURE__ */ jsx3("span", { className: "h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" }) : iconLeft,
    children && (loading ? "Loading..." : children),
    !loading && iconRight
  ] });
  if (href && !disabled) {
    return /* @__PURE__ */ jsx3(Link, { ...rest, href, className: classes, children: content });
  }
  return /* @__PURE__ */ jsx3(
    "button",
    {
      ...rest,
      type,
      disabled: disabled || loading,
      onClick,
      className: classes,
      children: content
    }
  );
}

// src/components/header/Header.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
function Header({
  children,
  className = "",
  sticky = true
}) {
  return /* @__PURE__ */ jsx4(
    "header",
    {
      className: `
        z-30 flex w-full
        items-center justify-between
        border-b p-4
        ${sticky ? "sticky top-0" : ""}
        ${className}
      `,
      children
    }
  );
}

// src/components/header/HeaderLeft.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
function HeaderLeft({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx5(
    "div",
    {
      className: `flex min-w-0 items-center gap-4 ${className}`,
      children
    }
  );
}

// src/components/header/HeaderRight.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
function HeaderRight({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx6(
    "div",
    {
      className: `flex items-center gap-3 ${className}`,
      children
    }
  );
}

// src/components/header/HeaderTitle.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function HeaderTitle({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx7(
    "h1",
    {
      className: `
        truncate text-lg font-semibold
        ${className}
      `,
      children
    }
  );
}

// src/components/header/HeaderAction.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
function HeaderAction({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx8("div", { className, children });
}

// src/components/sidebar/Sidebar.tsx
import { Fragment as Fragment3, jsx as jsx9, jsxs as jsxs2 } from "react/jsx-runtime";
function Sidebar({
  children,
  collapsed = false,
  mobileOpen = false,
  onMobileClose,
  className = ""
}) {
  return /* @__PURE__ */ jsxs2(Fragment3, { children: [
    mobileOpen && /* @__PURE__ */ jsx9(
      "div",
      {
        className: "\r\n            fixed inset-0 z-40\r\n            bg-black/50\r\n            md:hidden\r\n          ",
        onClick: onMobileClose,
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsx9(
      "aside",
      {
        className: `
          fixed inset-y-0 left-0 z-50
          flex flex-col
          border-r
          transition-all duration-300

          md:sticky
          md:top-0
          md:h-screen
          md:translate-x-0

          ${collapsed ? "md:w-20" : "md:w-64"}
          w-64

          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}

          ${className}
        `,
        children
      }
    )
  ] });
}

// src/components/sidebar/SidebarHeader.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
function SidebarHeader({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx10(
    "div",
    {
      className: `shrink-0 ${className}`,
      children
    }
  );
}

// src/components/sidebar/SidebarContent.tsx
import { jsx as jsx11 } from "react/jsx-runtime";
function SidebarContent({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx11(
    "div",
    {
      className: `
        flex-1 min-h-0
        overflow-y-auto
        ${className}
      `,
      children
    }
  );
}

// src/components/sidebar/SidebarFooter.tsx
import { jsx as jsx12 } from "react/jsx-runtime";
function SidebarFooter({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx12(
    "div",
    {
      className: `shrink-0 ${className}`,
      children
    }
  );
}

// src/components/sidebar/SidebarMenuItem.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
function SidebarMenuItem({
  children,
  active = false,
  collapsed = false,
  className = "",
  onClick,
  href
}) {
  return /* @__PURE__ */ jsx13(
    Button,
    {
      type: "button",
      variant: "link",
      onClick,
      "aria-current": active ? "page" : void 0,
      href,
      className: `
        flex w-full items-center gap-3
        rounded-lg px-3 py-2
        text-left transition-colors


        ${collapsed ? "justify-center" : ""}
        ${className}
      `,
      children
    }
  );
}

// src/components/sidebar/SidebarMenuTree.tsx
import { Fragment as Fragment4, jsx as jsx14, jsxs as jsxs3 } from "react/jsx-runtime";
function SidebarMenuTree({
  items,
  pathname = "",
  collapsed = false,
  openMenus = [],
  onToggle,
  onNavigate
}) {
  return /* @__PURE__ */ jsx14("nav", { "aria-label": "Sidebar navigation", children: /* @__PURE__ */ jsx14("ul", { className: "space-y-1", children: items.map((item) => {
    const hasChildren = Boolean(
      item.children?.length
    );
    const active = Boolean(item.href) && (pathname === item.href || pathname.startsWith(`${item.href}/`));
    const isOpen = openMenus.includes(item.id);
    return /* @__PURE__ */ jsxs3("li", { children: [
      /* @__PURE__ */ jsxs3(
        SidebarMenuItem,
        {
          active,
          href: item.href,
          collapsed,
          onClick: () => {
            if (hasChildren) {
              onToggle?.(item.id);
            } else if (item.href) {
              onNavigate?.(item.href);
            }
          },
          children: [
            item.icon,
            !collapsed && /* @__PURE__ */ jsxs3(Fragment4, { children: [
              /* @__PURE__ */ jsx14("span", { className: "flex-1 truncate", children: item.label }),
              hasChildren && /* @__PURE__ */ jsx14("span", { "aria-hidden": "true", children: isOpen ? "\u2212" : "+" })
            ] })
          ]
        }
      ),
      hasChildren && isOpen && !collapsed && /* @__PURE__ */ jsx14("div", { className: "ml-4 mt-1 border-l pl-3", children: /* @__PURE__ */ jsx14(
        SidebarMenuTree,
        {
          items: item.children,
          pathname,
          collapsed,
          openMenus,
          onToggle,
          onNavigate
        }
      ) })
    ] }, item.id);
  }) }) });
}

// src/components/sidebar/SidebarToggle.tsx
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { jsx as jsx15 } from "react/jsx-runtime";
function SidebarToggle({
  collapsed,
  onToggle,
  expandedIcon,
  collapsedIcon,
  className = "",
  title
}) {
  const label = title ?? (collapsed ? "Expand sidebar" : "Collapse sidebar");
  return /* @__PURE__ */ jsx15(
    "button",
    {
      type: "button",
      onClick: onToggle,
      "aria-label": label,
      "aria-expanded": !collapsed,
      title: label,
      className: `
        inline-flex h-9 w-9 items-center justify-center
        rounded-lg
        transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-indigo-500
        ${className}
      `,
      children: collapsed ? collapsedIcon ?? /* @__PURE__ */ jsx15(PanelLeftOpen, { size: 20 }) : expandedIcon ?? /* @__PURE__ */ jsx15(PanelLeftClose, { size: 20 })
    }
  );
}

// src/components/sidebar/useSidebar.ts
import { useCallback as useCallback2, useState as useState3 } from "react";
function useSidebar(initialCollapsed = false) {
  const [collapsed, setCollapsed] = useState3(initialCollapsed);
  const [mobileOpen, setMobileOpen] = useState3(false);
  const toggleCollapsed = useCallback2(() => {
    setCollapsed((previous) => !previous);
  }, []);
  const toggleMobile = useCallback2(() => {
    setMobileOpen((previous) => !previous);
  }, []);
  const closeMobile = useCallback2(() => {
    setMobileOpen(false);
  }, []);
  return {
    collapsed,
    mobileOpen,
    setCollapsed,
    setMobileOpen,
    toggleCollapsed,
    toggleMobile,
    closeMobile
  };
}
export {
  Button,
  Header,
  HeaderAction,
  HeaderLeft,
  HeaderRight,
  HeaderTitle,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuItem,
  SidebarMenuTree,
  SidebarToggle,
  ThemeProvider,
  ThemeToggle,
  useSidebar
};
