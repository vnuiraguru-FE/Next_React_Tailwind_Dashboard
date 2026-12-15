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

// src/components/utility/Button/Button.styles.ts
var buttonBaseStyles = "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
var buttonSizes = {
  sm: "min-h-9 px-3 py-1.5 text-xs",
  md: "min-h-10 px-4 py-2 text-sm",
  lg: "min-h-12 px-5 py-3 text-base"
};
var buttonVariants = {
  primary: {
    solid: "border border-primary bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary",
    outline: "border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary"
  },
  secondary: {
    solid: "border border-secondary bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-ring",
    outline: "border border-secondary bg-transparent text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground focus-visible:ring-ring"
  },
  success: {
    solid: "border border-green-600 bg-green-600 text-white hover:bg-green-700 focus-visible:ring-green-500 dark:border-green-500 dark:bg-green-700",
    outline: "border border-green-600 bg-transparent text-green-700 hover:bg-green-600 hover:text-white focus-visible:ring-green-500 dark:text-green-400"
  },
  danger: {
    solid: "border border-destructive bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive",
    outline: "border border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-white focus-visible:ring-destructive"
  },
  warning: {
    solid: "border border-yellow-500 bg-yellow-500 text-black hover:bg-yellow-600 focus-visible:ring-yellow-500",
    outline: "border border-yellow-500 bg-transparent text-yellow-700 hover:bg-yellow-500 hover:text-black focus-visible:ring-yellow-500 dark:text-yellow-400"
  },
  info: {
    solid: "border border-blue-600 bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500",
    outline: "border border-blue-600 bg-transparent text-blue-600 hover:bg-blue-600 hover:text-white focus-visible:ring-blue-500 dark:text-blue-400"
  },
  dark: {
    solid: "border border-gray-900 bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-700 dark:border-gray-600 dark:bg-gray-700",
    outline: "border border-gray-800 bg-transparent text-gray-900 hover:bg-gray-900 hover:text-white focus-visible:ring-gray-700 dark:border-gray-400 dark:text-gray-200"
  },
  light: {
    solid: "border border-gray-200 bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100",
    outline: "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-300 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
  },
  link: {
    solid: "border border-transparent bg-transparent text-primary hover:underline focus-visible:ring-0 focus-visible:ring-offset-0",
    outline: "border border-transparent bg-transparent text-primary hover:underline focus-visible:ring-0 focus-visible:ring-offset-0"
  }
};

// src/components/utility/Button/Button.tsx
import { Fragment as Fragment2, jsx as jsx3, jsxs } from "react/jsx-runtime";
function Button(props) {
  const {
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
  } = props;
  const isDisabled = disabled || loading;
  const classes = [
    buttonBaseStyles,
    buttonSizes[size],
    buttonVariants[variant][outline ? "outline" : "solid"],
    fullWidth ? "w-full" : "",
    className
  ].filter(Boolean).join(" ");
  const content = /* @__PURE__ */ jsxs(Fragment2, { children: [
    loading ? /* @__PURE__ */ jsx3(
      "span",
      {
        "aria-hidden": "true",
        className: "h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
      }
    ) : iconLeft,
    children && /* @__PURE__ */ jsx3("span", { children: loading ? "Loading..." : children }),
    !loading && iconRight
  ] });
  if (href) {
    const anchorProps = rest;
    return /* @__PURE__ */ jsx3(
      "a",
      {
        ...anchorProps,
        href: isDisabled ? void 0 : href,
        className: classes,
        "aria-disabled": isDisabled || void 0,
        "aria-busy": loading || void 0,
        tabIndex: isDisabled ? -1 : anchorProps.tabIndex,
        onClick: (event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        },
        children: content
      }
    );
  }
  const buttonProps = rest;
  return /* @__PURE__ */ jsx3(
    "button",
    {
      ...buttonProps,
      type,
      disabled: isDisabled,
      "aria-busy": loading || void 0,
      onClick,
      className: classes,
      children: content
    }
  );
}

// src/components/utility/Alert/Alert.tsx
import { useState as useState3 } from "react";
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Info,
  X
} from "lucide-react";

// src/components/utility/Alert/Alert.styles.ts
var alertVariants = {
  default: "border-border bg-background text-foreground",
  success: "border-green-500/30 bg-green-50 text-green-800",
  warning: "border-yellow-500/30 bg-yellow-50 text-yellow-800",
  error: "border-red-500/30 bg-red-50 text-red-800",
  info: "border-blue-500/30 bg-blue-50 text-blue-800"
};

// src/components/utility/Alert/Alert.tsx
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
var defaultIcons = {
  default: /* @__PURE__ */ jsx4(Info, { size: 18 }),
  success: /* @__PURE__ */ jsx4(CheckCircle, { size: 18 }),
  warning: /* @__PURE__ */ jsx4(AlertTriangle, { size: 18 }),
  error: /* @__PURE__ */ jsx4(XCircle, { size: 18 }),
  info: /* @__PURE__ */ jsx4(Info, { size: 18 })
};
function Alert({
  variant = "default",
  title,
  children,
  icon,
  showIcon = true,
  dismissible = false,
  onClose,
  className = ""
}) {
  const [visible, setVisible] = useState3(true);
  if (!visible) return null;
  const handleClose = () => {
    setVisible(false);
    onClose?.();
  };
  return /* @__PURE__ */ jsxs2(
    "div",
    {
      role: variant === "error" ? "alert" : "status",
      className: `
        flex items-start gap-3 rounded-lg border p-4
        ${alertVariants[variant]}
        ${className}
      `,
      children: [
        showIcon && /* @__PURE__ */ jsx4("span", { className: "mt-0.5 shrink-0", children: icon ?? defaultIcons[variant] }),
        /* @__PURE__ */ jsxs2("div", { className: "min-w-0 flex-1", children: [
          title && /* @__PURE__ */ jsx4("h4", { className: "mb-1 text-sm font-semibold", children: title }),
          children && /* @__PURE__ */ jsx4("div", { className: "text-sm leading-relaxed opacity-90", children })
        ] }),
        dismissible && /* @__PURE__ */ jsx4(
          "button",
          {
            type: "button",
            onClick: handleClose,
            "aria-label": "Close alert",
            className: "shrink-0 rounded p-1 opacity-70 hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10",
            children: /* @__PURE__ */ jsx4(X, { size: 16 })
          }
        )
      ]
    }
  );
}

// src/components/header/Header.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
function Header({
  children,
  className = "",
  sticky = true
}) {
  return /* @__PURE__ */ jsx5(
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
import { jsx as jsx6 } from "react/jsx-runtime";
function HeaderLeft({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx6(
    "div",
    {
      className: `flex min-w-0 items-center gap-4 ${className}`,
      children
    }
  );
}

// src/components/header/HeaderRight.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function HeaderRight({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      className: `flex items-center gap-3 ${className}`,
      children
    }
  );
}

// src/components/header/HeaderTitle.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
function HeaderTitle({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx8(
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
import { jsx as jsx9 } from "react/jsx-runtime";
function HeaderAction({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx9("div", { className, children });
}

// src/components/sidebar/Sidebar.tsx
import { Fragment as Fragment3, jsx as jsx10, jsxs as jsxs3 } from "react/jsx-runtime";
function Sidebar({
  children,
  collapsed = false,
  mobileOpen = false,
  onMobileClose,
  className = ""
}) {
  return /* @__PURE__ */ jsxs3(Fragment3, { children: [
    mobileOpen && /* @__PURE__ */ jsx10(
      "div",
      {
        className: "\r\n            fixed inset-0 z-40\r\n            bg-black/50\r\n            md:hidden\r\n          ",
        onClick: onMobileClose,
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsx10(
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
import { jsx as jsx11 } from "react/jsx-runtime";
function SidebarHeader({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx11(
    "div",
    {
      className: `shrink-0 ${className}`,
      children
    }
  );
}

// src/components/sidebar/SidebarContent.tsx
import { jsx as jsx12 } from "react/jsx-runtime";
function SidebarContent({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx12(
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
import { jsx as jsx13 } from "react/jsx-runtime";
function SidebarFooter({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsx13(
    "div",
    {
      className: `shrink-0 ${className}`,
      children
    }
  );
}

// src/components/sidebar/SidebarMenuItem.tsx
import { jsx as jsx14 } from "react/jsx-runtime";
function SidebarMenuItem({
  children,
  active = false,
  collapsed = false,
  className = "",
  onClick,
  href
}) {
  return /* @__PURE__ */ jsx14(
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
import { Fragment as Fragment4, jsx as jsx15, jsxs as jsxs4 } from "react/jsx-runtime";
function SidebarMenuTree({
  items,
  pathname = "",
  collapsed = false,
  openMenus = [],
  onToggle,
  onNavigate
}) {
  return /* @__PURE__ */ jsx15("nav", { "aria-label": "Sidebar navigation", children: /* @__PURE__ */ jsx15("ul", { className: "space-y-1", children: items.map((item) => {
    const hasChildren = Boolean(
      item.children?.length
    );
    const active = Boolean(item.href) && (pathname === item.href || pathname.startsWith(`${item.href}/`));
    const isOpen = openMenus.includes(item.id);
    return /* @__PURE__ */ jsxs4("li", { children: [
      /* @__PURE__ */ jsxs4(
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
            !collapsed && /* @__PURE__ */ jsxs4(Fragment4, { children: [
              /* @__PURE__ */ jsx15("span", { className: "flex-1 truncate", children: item.label }),
              hasChildren && /* @__PURE__ */ jsx15("span", { "aria-hidden": "true", children: isOpen ? "\u2212" : "+" })
            ] })
          ]
        }
      ),
      hasChildren && isOpen && !collapsed && /* @__PURE__ */ jsx15("div", { className: "ml-4 mt-1 border-l pl-3", children: /* @__PURE__ */ jsx15(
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
import { jsx as jsx16 } from "react/jsx-runtime";
function SidebarToggle({
  collapsed,
  onToggle,
  expandedIcon,
  collapsedIcon,
  className = "",
  title
}) {
  const label = title ?? (collapsed ? "Expand sidebar" : "Collapse sidebar");
  return /* @__PURE__ */ jsx16(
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
      children: collapsed ? collapsedIcon ?? /* @__PURE__ */ jsx16(PanelLeftOpen, { size: 20 }) : expandedIcon ?? /* @__PURE__ */ jsx16(PanelLeftClose, { size: 20 })
    }
  );
}

// src/components/sidebar/useSidebar.ts
import { useCallback as useCallback2, useState as useState4 } from "react";
function useSidebar(initialCollapsed = false) {
  const [collapsed, setCollapsed] = useState4(initialCollapsed);
  const [mobileOpen, setMobileOpen] = useState4(false);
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
  Alert,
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
