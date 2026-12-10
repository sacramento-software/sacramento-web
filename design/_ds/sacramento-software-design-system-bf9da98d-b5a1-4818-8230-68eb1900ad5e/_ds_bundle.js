/* @ds-bundle: {"format":4,"namespace":"SacramentoSoftwareDesignSystem_bf9da9","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"LangToggle","sourcePath":"components/navigation/LangToggle.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"e107887191a8","components/actions/IconButton.jsx":"93af9e29c24f","components/brand/Icon.jsx":"7c4698827954","components/brand/Logo.jsx":"2fa057428078","components/display/Badge.jsx":"4e68c8c9367a","components/display/Card.jsx":"0c56ef59dce2","components/display/Tag.jsx":"3ea073ecc227","components/feedback/Dialog.jsx":"ba4d61991383","components/feedback/Toast.jsx":"994fe72d5959","components/feedback/Tooltip.jsx":"cfc2b38af7c0","components/forms/Checkbox.jsx":"c7711dbdc6dc","components/forms/Input.jsx":"63969ef01b42","components/forms/Radio.jsx":"cc2e4fef0d24","components/forms/Select.jsx":"bf85e5bd5fcd","components/forms/Switch.jsx":"89a703a55d09","components/navigation/LangToggle.jsx":"505b209c3331","components/navigation/Tabs.jsx":"700cefc223dd","ui_kits/website/Contact.jsx":"8e9e91bd11a3","ui_kits/website/Footer.jsx":"d17608705853","ui_kits/website/Header.jsx":"4301afae6c76","ui_kits/website/Home.jsx":"457f4bd727e1","ui_kits/website/ServiceDetail.jsx":"73f8bd1e0210","ui_kits/website/copy.js":"46d5f0d8011c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SacramentoSoftwareDesignSystem_bf9da9 = window.SacramentoSoftwareDesignSystem_bf9da9 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Íconos Lucide (lucide-static 0.460.0, licencia ISC) embebidos: no dependen de unpkg
const ICONS = {
  "arrow-down": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22M12 5v14%22 /%3E%3Cpath d=%22m19 12-7 7-7-7%22 /%3E%3C/svg%3E",
  "arrow-left": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22m12 19-7-7 7-7%22 /%3E%3Cpath d=%22M19 12H5%22 /%3E%3C/svg%3E",
  "arrow-right": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22M5 12h14%22 /%3E%3Cpath d=%22m12 5 7 7-7 7%22 /%3E%3C/svg%3E",
  "arrow-up-right": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22M7 7h10v10%22 /%3E%3Cpath d=%22M7 17 17 7%22 /%3E%3C/svg%3E",
  "bot": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22M12 8V4H8%22 /%3E%3Crect width=%2216%22 height=%2212%22 x=%224%22 y=%228%22 rx=%222%22 /%3E%3Cpath d=%22M2 14h2%22 /%3E%3Cpath d=%22M20 14h2%22 /%3E%3Cpath d=%22M15 13v2%22 /%3E%3Cpath d=%22M9 13v2%22 /%3E%3C/svg%3E",
  "handshake": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22m11 17 2 2a1 1 0 1 0 3-3%22 /%3E%3Cpath d=%22m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4%22 /%3E%3Cpath d=%22m21 3 1 11h-2%22 /%3E%3Cpath d=%22M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3%22 /%3E%3Cpath d=%22M3 4h8%22 /%3E%3C/svg%3E",
  "layout-dashboard": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Crect width=%227%22 height=%229%22 x=%223%22 y=%223%22 rx=%221%22 /%3E%3Crect width=%227%22 height=%225%22 x=%2214%22 y=%223%22 rx=%221%22 /%3E%3Crect width=%227%22 height=%229%22 x=%2214%22 y=%2212%22 rx=%221%22 /%3E%3Crect width=%227%22 height=%225%22 x=%223%22 y=%2216%22 rx=%221%22 /%3E%3C/svg%3E",
  "mail": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Crect width=%2220%22 height=%2216%22 x=%222%22 y=%224%22 rx=%222%22 /%3E%3Cpath d=%22m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7%22 /%3E%3C/svg%3E",
  "message-circle": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22M7.9 20A9 9 0 1 0 4 16.1L2 22Z%22 /%3E%3C/svg%3E",
  "plug-zap": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z%22 /%3E%3Cpath d=%22m2 22 3-3%22 /%3E%3Cpath d=%22M7.5 13.5 10 11%22 /%3E%3Cpath d=%22M10.5 16.5 13 14%22 /%3E%3Cpath d=%22m18 3-4 4h6l-4 4%22 /%3E%3C/svg%3E",
  "quote": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 %3E%3Cpath d=%22M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z%22 /%3E%3Cpath d=%22M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z%22 /%3E%3C/svg%3E"
};
const CDN = 'https://unpkg.com/lucide-static@0.460.0/icons/';
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style,
  title,
  ...rest
}) {
  // Primero el SVG embebido; unpkg queda solo como respaldo para nombres que no estén en ICONS
  const u = 'url("' + (ICONS[name] || CDN + name + '.svg') + '")';
  return /*#__PURE__*/React.createElement("span", _extends({
    role: title ? 'img' : undefined,
    "aria-label": title,
    "aria-hidden": title ? undefined : true
  }, rest, {
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMask: u + ' center/contain no-repeat',
      mask: u + ' center/contain no-repeat',
      verticalAlign: 'middle',
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const V = {
  primary: {
    bg: 'var(--action-primary)',
    hv: 'var(--action-primary-hover)',
    pr: 'var(--action-primary-press)',
    fg: 'var(--paper-100)',
    bd: 'transparent'
  },
  accent: {
    bg: 'var(--action-accent)',
    hv: 'var(--action-accent-hover)',
    pr: 'var(--action-accent-press)',
    fg: '#fff',
    bd: 'transparent'
  },
  secondary: {
    bg: 'var(--surface-raised)',
    hv: 'var(--paper-50)',
    pr: 'var(--paper-200)',
    fg: 'var(--fg-1)',
    bd: 'var(--border-strong)'
  },
  ghost: {
    bg: 'transparent',
    hv: 'rgba(24,47,67,.06)',
    pr: 'rgba(24,47,67,.10)',
    fg: 'var(--fg-1)',
    bd: 'transparent'
  },
  inverse: {
    bg: 'var(--paper-100)',
    hv: '#fff',
    pr: 'var(--paper-200)',
    fg: 'var(--navy-800)',
    bd: 'transparent'
  },
  link: {
    bg: 'transparent',
    hv: 'transparent',
    pr: 'transparent',
    fg: 'var(--teal-700)',
    bd: 'transparent'
  }
};
const S = {
  sm: {
    h: 34,
    px: 14,
    fs: 14,
    ic: 16
  },
  md: {
    h: 42,
    px: 18,
    fs: 15,
    ic: 18
  },
  lg: {
    h: 52,
    px: 24,
    fs: 16,
    ic: 20
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  disabled,
  fullWidth,
  href,
  onClick,
  type = 'button',
  children,
  style
}) {
  const [h, setH] = React.useState(false),
    [p, setP] = React.useState(false);
  const v = V[variant] || V.primary,
    s = S[size] || S.md;
  const bg = disabled ? v.bg : p ? v.pr : h ? v.hv : v.bg;
  const st = {
    display: fullWidth ? 'flex' : 'inline-flex',
    width: fullWidth ? '100%' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: variant === 'link' ? 'auto' : s.h,
    padding: variant === 'link' ? 0 : '0 ' + s.px + 'px',
    font: '600 ' + s.fs + 'px/1 var(--font-display)',
    letterSpacing: '.01em',
    color: variant === 'link' && h ? 'var(--navy-800)' : v.fg,
    background: bg,
    border: '1px solid ' + v.bd,
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? .45 : 1,
    textDecoration: variant === 'link' && h ? 'underline' : 'none',
    textUnderlineOffset: 4,
    transition: 'background var(--dur-fast) var(--ease-standard),color var(--dur-fast),transform var(--dur-fast)',
    transform: p && !disabled ? 'translateY(1px)' : 'none',
    boxSizing: 'border-box',
    whiteSpace: 'nowrap',
    ...style
  };
  const kids = /*#__PURE__*/React.createElement(React.Fragment, null, iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: s.ic
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.ic
  }));
  const ev = {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setP(false);
    },
    onMouseDown: () => setP(true),
    onMouseUp: () => setP(false)
  };
  if (href && !disabled) return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onClick: onClick,
    style: st
  }, ev), kids);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    style: st
  }, ev), kids);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
const S = {
  sm: [32, 16],
  md: [40, 20],
  lg: [48, 22]
};
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled,
  onClick,
  style
}) {
  const [h, setH] = React.useState(false);
  const [d, ic] = S[size] || S.md;
  const V = {
    ghost: ['transparent', 'rgba(24,47,67,.07)', 'var(--fg-1)', 'transparent'],
    secondary: ['var(--surface-raised)', 'var(--paper-50)', 'var(--fg-1)', 'var(--border-strong)'],
    primary: ['var(--action-primary)', 'var(--action-primary-hover)', 'var(--paper-100)', 'transparent'],
    inverse: ['transparent', 'rgba(244,242,237,.12)', 'var(--paper-100)', 'transparent']
  }[variant];
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: d,
      height: d,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      borderRadius: 'var(--radius-sm)',
      border: '1px solid ' + V[3],
      background: h && !disabled ? V[1] : V[0],
      color: V[2],
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      transition: 'background var(--dur-fast) var(--ease-standard)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: ic
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function Logo({
  variant = 'horizontal',
  tone = 'default',
  height,
  assetBase = 'assets/',
  style
}) {
  const inv = tone === 'inverse';
  if (variant === 'full') return /*#__PURE__*/React.createElement("img", {
    src: assetBase + (inv ? 'logo-full-transparent.png' : 'logo-full-paper.png'),
    alt: "Sacramento Software \u2014 Soluciones que gu\xEDan tu negocio",
    style: {
      height: height || 240,
      display: 'block',
      ...style
    }
  });
  if (variant === 'mark') return /*#__PURE__*/React.createElement("img", {
    src: assetBase + 'logo-mark.png',
    alt: "Sacramento Software",
    style: {
      height: height || 48,
      display: 'block',
      ...style
    }
  });
  if (variant === 'wordmark') return /*#__PURE__*/React.createElement("img", {
    src: assetBase + 'logo-wordmark.png',
    alt: "Sacramento Software",
    style: {
      height: height || 48,
      display: 'block',
      ...style
    }
  });
  const h = height || 44;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: h * 0.24,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      background: inv ? 'var(--paper-100)' : 'transparent',
      borderRadius: inv ? 6 : 0,
      padding: inv ? '3px 4px' : 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: assetBase + 'logo-mark.png',
    alt: "",
    style: {
      height: inv ? h - 6 : h,
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: h * 0.1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 ' + Math.round(h * 0.4) + 'px/1 var(--font-display)',
      letterSpacing: '.06em',
      color: inv ? 'var(--paper-100)' : 'var(--navy-800)'
    }
  }, "SACRAMENTO"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '600 ' + Math.round(h * 0.21) + 'px/1 var(--font-display)',
      letterSpacing: '.42em',
      color: inv ? 'var(--teal-300)' : 'var(--teal-700)'
    }
  }, "SOFTWARE")));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
const T = {
  neutral: ['var(--paper-200)', 'var(--fg-2)'],
  accent: ['var(--teal-100)', 'var(--teal-800)'],
  sand: ['var(--sand-200)', 'var(--sand-700)'],
  gold: ['var(--gold-100)', 'var(--gold-800)'],
  success: ['var(--status-success-bg)', 'var(--status-success)'],
  warning: ['var(--status-warning-bg)', 'var(--status-warning)'],
  danger: ['var(--status-danger-bg)', 'var(--status-danger)'],
  inverse: ['var(--navy-800)', 'var(--paper-100)']
};
function Badge({
  tone = 'neutral',
  dot,
  children,
  style
}) {
  const t = T[tone] || T.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 22,
      padding: '0 8px',
      borderRadius: 'var(--radius-xs)',
      background: t[0],
      color: t[1],
      font: '600 11px/1 var(--font-display)',
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const V = {
  default: ['var(--surface-raised)', 'var(--border-default)', 'var(--text-body)'],
  paper: ['var(--surface-card)', 'var(--border-subtle)', 'var(--text-body)'],
  sand: ['var(--surface-sand)', 'var(--sand-200)', 'var(--text-body)'],
  inverse: ['var(--surface-inverse)', 'transparent', 'var(--fg-inverse-2)']
};
function Card({
  variant = 'default',
  padding = 24,
  interactive,
  href,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const v = V[variant] || V.default;
  const live = interactive || href || onClick;
  const st = {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    background: v[0],
    border: '1px solid ' + (live && h && variant !== 'inverse' ? 'var(--teal-300)' : v[1]),
    borderRadius: 'var(--radius-md)',
    padding,
    color: v[2],
    boxShadow: live && h ? 'var(--shadow-2)' : variant === 'default' ? 'var(--shadow-1)' : 'none',
    transform: live && h ? 'translateY(-2px)' : 'none',
    transition: 'box-shadow var(--dur-base) var(--ease-standard),transform var(--dur-base) var(--ease-standard),border-color var(--dur-base)',
    textDecoration: 'none',
    cursor: live ? 'pointer' : 'default',
    boxSizing: 'border-box',
    ...style
  };
  const ev = {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onClick
  };
  return href ? /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    style: st
  }, ev), children) : /*#__PURE__*/React.createElement("div", _extends({
    style: st
  }, ev), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
function Tag({
  selected,
  icon,
  onClick,
  onRemove,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const live = !!onClick;
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 30,
      padding: onRemove ? '0 6px 0 12px' : '0 12px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid ' + (selected ? 'var(--navy-800)' : 'var(--border-strong)'),
      background: selected ? 'var(--navy-800)' : live && h ? 'var(--paper-50)' : 'var(--surface-raised)',
      color: selected ? 'var(--paper-100)' : 'var(--fg-1)',
      font: '500 14px/1 var(--font-body)',
      cursor: live ? 'pointer' : 'default',
      transition: 'all var(--dur-fast) var(--ease-standard)',
      userSelect: 'none',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 15
  }), children, onRemove && /*#__PURE__*/React.createElement("span", {
    role: "button",
    "aria-label": "Quitar",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      display: 'flex',
      padding: 3,
      borderRadius: '50%',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 13
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  description,
  onClose,
  actions,
  width = 520,
  children
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(11,26,43,.48)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--surface-raised)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-3)',
      display: 'flex',
      flexDirection: 'column',
      maxHeight: 'calc(100vh - 48px)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 16,
      padding: '24px 24px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--type-h4)',
      color: 'var(--fg-1)',
      margin: 0
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)',
      fontSize: 15,
      color: 'var(--fg-2)',
      margin: 0
    }
  }, description)), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Cerrar",
    size: "sm",
    onClick: onClose,
    style: {
      marginTop: -4,
      marginRight: -8
    }
  })), children && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 24px 0',
      overflow: 'auto'
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      padding: 24
    }
  }, actions)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const T = {
  info: ['info', 'var(--teal-700)'],
  success: ['circle-check', 'var(--status-success)'],
  warning: ['triangle-alert', 'var(--status-warning)'],
  danger: ['circle-alert', 'var(--status-danger)']
};
function Toast({
  tone = 'info',
  title,
  message,
  onClose,
  style
}) {
  const t = T[tone] || T.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      width: 360,
      maxWidth: '100%',
      padding: '14px 12px 14px 16px',
      background: 'var(--navy-800)',
      color: 'var(--paper-100)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-3)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t[0],
    size: 20,
    color: tone === 'info' ? 'var(--teal-300)' : tone === 'success' ? '#8CC7A9' : tone === 'warning' ? 'var(--sand-400)' : '#E9A39C',
    style: {
      marginTop: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 15px/1.3 var(--font-display)'
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-small)',
      color: 'var(--navy-300)'
    }
  }, message)), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Cerrar",
    size: "sm",
    variant: "inverse",
    onClick: onClose,
    style: {
      marginTop: -6
    }
  }));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  placement = 'top',
  children
}) {
  const [o, setO] = React.useState(false);
  const pos = placement === 'bottom' ? {
    top: 'calc(100% + 8px)'
  } : {
    bottom: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setO(true),
    onMouseLeave: () => setO(false),
    onFocus: () => setO(true),
    onBlur: () => setO(false),
    style: {
      position: 'relative',
      display: 'inline-flex'
    }
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      ...pos,
      transform: 'translateX(-50%) translateY(' + (o ? 0 : placement === 'bottom' ? -4 : 4) + 'px)',
      opacity: o ? 1 : 0,
      pointerEvents: 'none',
      background: 'var(--navy-900)',
      color: 'var(--paper-100)',
      font: '500 13px/1.35 var(--font-body)',
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-2)',
      transition: 'opacity var(--dur-fast) var(--ease-standard),transform var(--dur-fast) var(--ease-standard)',
      zIndex: 50
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled,
  style
}) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  const tog = () => {
    if (disabled) return;
    const n = !on;
    setC(n);
    onChange && onChange(n);
  };
  return /*#__PURE__*/React.createElement("label", {
    onClick: e => {
      e.preventDefault();
      tog();
    },
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "checkbox",
    "aria-checked": on,
    tabIndex: 0,
    onKeyDown: e => {
      if (e.key === ' ') {
        e.preventDefault();
        tog();
      }
    },
    style: {
      width: 20,
      height: 20,
      flex: 'none',
      marginTop: 2,
      borderRadius: 'var(--radius-xs)',
      border: '1.5px solid ' + (on ? 'var(--teal-700)' : 'var(--border-strong)'),
      background: on ? 'var(--teal-700)' : 'var(--surface-raised)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--dur-fast) var(--ease-standard)',
      boxSizing: 'border-box'
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body)',
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--fg-1)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-small)',
      color: 'var(--fg-3)'
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const labelSt = {
  font: 'var(--type-label)',
  color: 'var(--fg-1)'
};
const hintSt = e => ({
  font: 'var(--type-small)',
  fontSize: 13,
  color: e ? 'var(--status-danger)' : 'var(--fg-3)'
});
function Input({
  label,
  hint,
  error,
  icon,
  multiline,
  rows = 4,
  id,
  disabled,
  style,
  ...rest
}) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  const box = {
    display: 'flex',
    alignItems: multiline ? 'flex-start' : 'center',
    gap: 8,
    minHeight: 42,
    padding: multiline ? '10px 12px' : '0 12px',
    background: disabled ? 'var(--surface-sunken)' : 'var(--surface-raised)',
    border: '1px solid ' + (error ? 'var(--status-danger)' : f ? 'var(--border-focus)' : 'var(--border-strong)'),
    borderRadius: 'var(--radius-sm)',
    boxShadow: f ? error ? '0 0 0 3px rgba(166,58,51,.2)' : 'var(--focus-ring)' : 'var(--shadow-inset)',
    transition: 'border-color var(--dur-fast),box-shadow var(--dur-fast)',
    boxSizing: 'border-box'
  };
  const inp = {
    flex: 1,
    minWidth: 0,
    border: 0,
    outline: 'none',
    background: 'transparent',
    font: 'var(--type-body)',
    fontSize: 16,
    color: 'var(--fg-1)',
    padding: 0,
    resize: 'vertical',
    lineHeight: 1.5
  };
  const Tag = multiline ? 'textarea' : 'input';
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      opacity: disabled ? .6 : 1,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: labelSt
  }, label), /*#__PURE__*/React.createElement("span", {
    style: box
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    color: "var(--fg-3)",
    style: {
      marginTop: multiline ? 3 : 0
    }
  }), /*#__PURE__*/React.createElement(Tag, _extends({
    id: fid,
    rows: multiline ? rows : undefined,
    disabled: disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: inp
  }, rest))), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: hintSt(error)
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  name,
  options = [],
  value,
  defaultValue,
  onChange,
  disabled,
  direction = 'column',
  style
}) {
  const [v, setV] = React.useState(defaultValue);
  const cur = value ?? v;
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    style: {
      display: 'flex',
      flexDirection: direction,
      gap: direction === 'row' ? 20 : 10,
      ...style
    }
  }, options.map(o => {
    const ov = typeof o === 'string' ? o : o.value,
      ol = typeof o === 'string' ? o : o.label,
      on = cur === ov;
    return /*#__PURE__*/React.createElement("label", {
      key: ov,
      onClick: () => {
        if (disabled) return;
        setV(ov);
        onChange && onChange(ov);
      },
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'center',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? .5 : 1
      }
    }, /*#__PURE__*/React.createElement("span", {
      role: "radio",
      "aria-checked": on,
      style: {
        width: 20,
        height: 20,
        flex: 'none',
        borderRadius: '50%',
        border: '1.5px solid ' + (on ? 'var(--teal-700)' : 'var(--border-strong)'),
        background: 'var(--surface-raised)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        transition: 'border-color var(--dur-fast)'
      }
    }, on && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 10,
        height: 10,
        borderRadius: '50%',
        background: 'var(--teal-700)'
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-body)',
        fontSize: 16,
        color: 'var(--fg-1)'
      }
    }, ol));
  }));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const labelSt = {
  font: 'var(--type-label)',
  color: 'var(--fg-1)'
};
const hintSt = e => ({
  font: 'var(--type-small)',
  fontSize: 13,
  color: e ? 'var(--status-danger)' : 'var(--fg-3)'
});
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder,
  value,
  defaultValue,
  onChange,
  disabled,
  id,
  style
}) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      opacity: disabled ? .6 : 1,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: labelSt
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("select", {
    id: fid,
    value: value,
    defaultValue: defaultValue ?? (placeholder ? '' : undefined),
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      height: 42,
      padding: '0 40px 0 12px',
      font: 'var(--type-body)',
      fontSize: 16,
      color: 'var(--fg-1)',
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-raised)',
      border: '1px solid ' + (error ? 'var(--status-danger)' : f ? 'var(--border-focus)' : 'var(--border-strong)'),
      borderRadius: 'var(--radius-sm)',
      boxShadow: f ? 'var(--focus-ring)' : 'var(--shadow-inset)',
      outline: 'none',
      cursor: 'pointer'
    }
  }, placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => {
    const v = typeof o === 'string' ? o : o.value,
      l = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    color: "var(--fg-3)",
    style: {
      position: 'absolute',
      right: 12,
      top: 12,
      pointerEvents: 'none'
    }
  })), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: hintSt(error)
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  style
}) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  return /*#__PURE__*/React.createElement("label", {
    onClick: e => {
      e.preventDefault();
      if (disabled) return;
      setC(!on);
      onChange && onChange(!on);
    },
    style: {
      display: 'inline-flex',
      gap: 10,
      alignItems: 'center',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": on,
    style: {
      width: 38,
      height: 22,
      borderRadius: 999,
      background: on ? 'var(--teal-700)' : 'var(--paper-400)',
      position: 'relative',
      transition: 'background var(--dur-base) var(--ease-standard)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 19 : 3,
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 1px 2px rgba(24,47,67,.25)',
      transition: 'left var(--dur-base) var(--ease-out)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body)',
      fontSize: 16,
      color: 'var(--fg-1)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/LangToggle.jsx
try { (() => {
function LangToggle({
  value,
  defaultValue = 'es',
  onChange,
  tone = 'default',
  style
}) {
  const [v, setV] = React.useState(defaultValue);
  const cur = value ?? v;
  const inv = tone === 'inverse';
  return /*#__PURE__*/React.createElement("div", {
    role: "group",
    "aria-label": "Idioma / Language",
    style: {
      display: 'inline-flex',
      padding: 2,
      borderRadius: 'var(--radius-pill)',
      border: '1px solid ' + (inv ? 'var(--border-inverse)' : 'var(--border-strong)'),
      ...style
    }
  }, ['es', 'en'].map(l => {
    const on = cur === l;
    return /*#__PURE__*/React.createElement("button", {
      key: l,
      "aria-pressed": on,
      onClick: () => {
        setV(l);
        onChange && onChange(l);
      },
      style: {
        border: 0,
        cursor: 'pointer',
        height: 26,
        padding: '0 10px',
        borderRadius: 'var(--radius-pill)',
        font: '600 11px/1 var(--font-display)',
        letterSpacing: '.12em',
        background: on ? inv ? 'var(--paper-100)' : 'var(--navy-800)' : 'transparent',
        color: on ? inv ? 'var(--navy-800)' : 'var(--paper-100)' : inv ? 'var(--navy-300)' : 'var(--fg-3)',
        transition: 'all var(--dur-fast)'
      }
    }, l.toUpperCase());
  }));
}
Object.assign(__ds_scope, { LangToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/LangToggle.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style
}) {
  const [v, setV] = React.useState(defaultValue ?? (items[0] && (items[0].value ?? items[0])));
  const cur = value ?? v;
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 28,
      borderBottom: '1px solid var(--border-default)',
      ...style
    }
  }, items.map(it => {
    const iv = it.value ?? it,
      il = it.label ?? it,
      on = cur === iv;
    return /*#__PURE__*/React.createElement("button", {
      key: iv,
      role: "tab",
      "aria-selected": on,
      onClick: () => {
        setV(iv);
        onChange && onChange(iv);
      },
      style: {
        background: 'none',
        border: 0,
        padding: '12px 0',
        marginBottom: -1,
        cursor: 'pointer',
        font: '600 15px/1 var(--font-display)',
        color: on ? 'var(--fg-1)' : 'var(--fg-3)',
        borderBottom: '2px solid ' + (on ? 'var(--teal-700)' : 'transparent'),
        transition: 'color var(--dur-fast),border-color var(--dur-fast)'
      }
    }, il);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
function ContactPage({
  t,
  notify
}) {
  const {
    Input,
    Select,
    Radio,
    Checkbox,
    Button,
    Icon
  } = window.SacramentoSoftwareDesignSystem_bf9da9;
  const c = t.contact;
  const [err, setErr] = React.useState({});
  const [f, setF] = React.useState({
    name: '',
    email: ''
  });
  const submit = e => {
    e.preventDefault();
    const er = {};
    if (!f.name) er.name = c.req;
    if (!f.email) er.email = c.req;
    setErr(er);
    if (!Object.keys(er).length) {
      notify();
      setF({
        name: '',
        email: ''
      });
    }
  };
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '72px 24px 96px',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.3fr)',
      gap: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--fg-accent)',
      textTransform: 'uppercase'
    }
  }, c.eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-h1)'
    }
  }, c.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-lead)',
      color: 'var(--fg-2)'
    }
  }, c.lead), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: '24px 0 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, c.aside.map(([ic, tx]) => /*#__PURE__*/React.createElement("li", {
    key: tx,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      font: 'var(--type-body)',
      fontSize: 16,
      color: 'var(--fg-1)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 20,
    color: "var(--teal-700)"
  }), tx))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark-beams.png",
    alt: "",
    style: {
      width: 220,
      marginTop: 32,
      opacity: .9
    }
  })), /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-lg)',
      padding: 36,
      boxShadow: 'var(--shadow-1)',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: c.name,
    value: f.name,
    onChange: e => setF({
      ...f,
      name: e.target.value
    }),
    error: err.name
  }), /*#__PURE__*/React.createElement(Input, {
    label: c.email,
    type: "email",
    icon: "mail",
    placeholder: "nombre@empresa.com",
    value: f.email,
    onChange: e => setF({
      ...f,
      email: e.target.value
    }),
    error: err.email
  }), /*#__PURE__*/React.createElement(Input, {
    label: c.company
  }), /*#__PURE__*/React.createElement(Select, {
    label: c.service,
    placeholder: c.pick,
    options: t.services.map(s => s[1])
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1/-1',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-label)',
      color: 'var(--fg-1)'
    }
  }, c.size), /*#__PURE__*/React.createElement(Radio, {
    direction: "row",
    options: ['1–10', '11–50', '51–200', '200+'],
    defaultValue: "11\u201350"
  })), /*#__PURE__*/React.createElement(Input, {
    style: {
      gridColumn: '1/-1'
    },
    label: c.msg,
    placeholder: c.msgPh,
    multiline: true,
    rows: 4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1/-1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: c.consent,
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "accent",
    iconRight: "send"
  }, c.send))));
}
window.ContactPage = ContactPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
function SiteFooter({
  t,
  go
}) {
  const {
    Logo
  } = window.SacramentoSoftwareDesignSystem_bf9da9;
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--navy-950)',
      color: 'var(--navy-300)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '64px 24px 32px',
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    assetBase: "../../assets/",
    tone: "inverse",
    height: 44
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '500 12px/1.4 var(--font-display)',
      letterSpacing: '.18em',
      textTransform: 'uppercase',
      color: 'var(--sand-400)'
    }
  }, t.footer.tag)), t.footer.cols.map(([h, ls]) => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 13px/1 var(--font-display)',
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: 'var(--paper-100)'
    }
  }, h), ls.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      color: 'var(--navy-300)',
      textDecoration: 'none',
      font: 'var(--type-small)',
      fontSize: 15
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '20px 24px 32px',
      borderTop: '1px solid var(--border-inverse)',
      font: 'var(--type-small)',
      fontSize: 13,
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Sacramento Software. ", t.footer.rights), /*#__PURE__*/React.createElement("span", null, "sacramentosoftware.com")));
}
window.SiteFooter = SiteFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
function SiteHeader({
  t,
  lang,
  setLang,
  page,
  go
}) {
  const {
    Logo,
    Button,
    LangToggle
  } = window.SacramentoSoftwareDesignSystem_bf9da9;
  const keys = ['services', 'process', 'contact'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'rgba(244,242,237,.92)',
      backdropFilter: 'saturate(1.2) blur(8px)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '0 24px',
      height: 72,
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('home');
    },
    style: {
      textDecoration: 'none',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    assetBase: "../../assets/",
    height: 40
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 28,
      marginLeft: 'auto'
    }
  }, t.nav.map((n, i) => {
    const on = page === keys[i] || page === 'detail' && i === 0;
    return /*#__PURE__*/React.createElement("a", {
      key: n,
      href: "#",
      onClick: e => {
        e.preventDefault();
        go(keys[i]);
      },
      style: {
        font: '600 15px/1 var(--font-display)',
        color: on ? 'var(--navy-800)' : 'var(--fg-2)',
        textDecoration: 'none',
        padding: '8px 0',
        borderBottom: '2px solid ' + (on ? 'var(--teal-700)' : 'transparent')
      }
    }, n);
  })), /*#__PURE__*/React.createElement(LangToggle, {
    value: lang,
    onChange: setLang
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "sm",
    onClick: () => go('contact')
  }, t.cta)));
}
window.SiteHeader = SiteHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function Eyebrow({
  children,
  color = 'var(--fg-accent)'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color
    }
  }, children);
}
function Beams() {
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: '-10%',
      top: '18%',
      width: '78%',
      height: 260,
      background: 'linear-gradient(270deg,rgba(223,206,178,0),rgba(223,206,178,.20) 70%,rgba(223,206,178,.32))',
      clipPath: 'polygon(0 44%,100% 0,100% 100%,0 56%)'
    }
  }));
}
function Hero({
  t,
  go
}) {
  const {
    Button
  } = window.SacramentoSoftwareDesignSystem_bf9da9;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      background: 'var(--navy-800)',
      color: 'var(--paper-100)'
    }
  }, /*#__PURE__*/React.createElement(Beams, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 1200,
      margin: '0 auto',
      padding: '112px 24px 120px',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr)',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--sand-400)"
  }, t.hero.eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: '600 60px/1.06 var(--font-display)',
      letterSpacing: '-.015em',
      color: 'var(--paper-100)'
    }
  }, t.hero.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-lead)',
      color: 'var(--navy-300)',
      maxWidth: 560
    }
  }, t.hero.lead), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => go('contact')
  }, t.cta), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "lg",
    onClick: () => go('services')
  }, t.hero.secondary)), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-small)',
      color: 'var(--navy-300)',
      marginTop: 8
    }
  }, t.hero.note)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--paper-100)',
      borderRadius: 'var(--radius-lg)',
      padding: '28px 36px',
      boxShadow: 'var(--shadow-3)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark-beams.png",
    alt: "",
    style: {
      width: 300,
      display: 'block'
    }
  })))));
}
function ServicesGrid({
  t,
  go
}) {
  const {
    Card,
    Icon,
    Button
  } = window.SacramentoSoftwareDesignSystem_bf9da9;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '96px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      maxWidth: 640,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t.svcEyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--type-h2)'
    }
  }, t.svcTitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 24
    }
  }, t.services.map(([ic, ti, de], i) => /*#__PURE__*/React.createElement(Card, {
    key: ti,
    interactive: true,
    onClick: () => go('detail', i),
    padding: 28
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--teal-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 24,
    color: "var(--teal-700)"
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--type-h4)',
      marginTop: 8
    }
  }, ti), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-body)',
      fontSize: 16
    }
  }, de), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    size: "sm",
    iconRight: "arrow-right"
  }, t.more))))));
}
function Process({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-sand)',
      borderTop: '1px solid var(--sand-200)',
      borderBottom: '1px solid var(--sand-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '96px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--sand-700)"
  }, t.procEyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--type-h2)'
    }
  }, t.procTitle)), /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
      gap: 32
    }
  }, t.process.map(([ti, de], i) => /*#__PURE__*/React.createElement("li", {
    key: ti,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      borderTop: '2px solid var(--navy-800)',
      paddingTop: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 13px/1 var(--font-mono)',
      color: 'var(--sand-700)'
    }
  }, "0", i + 1), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--type-h4)'
    }
  }, ti), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-body)',
      fontSize: 16
    }
  }, de))))));
}
function CtaBand({
  t,
  go
}) {
  const {
    Button
  } = window.SacramentoSoftwareDesignSystem_bf9da9;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '96px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--teal-700)',
      borderRadius: 'var(--radius-lg)',
      padding: '56px 56px',
      display: 'flex',
      alignItems: 'center',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--type-h2)',
      color: '#fff'
    }
  }, t.band.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-lead)',
      fontSize: 18,
      color: 'var(--teal-100)'
    }
  }, t.band.lead)), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => go('contact')
  }, t.cta)));
}
function HomePage(p) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, p), /*#__PURE__*/React.createElement(ServicesGrid, p), /*#__PURE__*/React.createElement(Process, p), /*#__PURE__*/React.createElement(CtaBand, p));
}
Object.assign(window, {
  HomePage,
  Hero,
  ServicesGrid,
  Process,
  CtaBand,
  Eyebrow
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ServiceDetail.jsx
try { (() => {
const STACKS = [['React', 'Node.js', 'PostgreSQL', '.NET'], ['OpenAI', 'Claude', 'LangChain', 'WhatsApp API'], ['n8n', 'Make', 'Python', 'Google Workspace'], ['SAP Business One', 'Odoo', 'HubSpot', 'Salesforce'], ['React Native', 'Next.js', 'Flutter', 'Firebase'], ['Power BI', 'Looker Studio', 'BigQuery', 'dbt']];
function ServiceDetail({
  t,
  idx,
  setIdx,
  go
}) {
  const {
    Tabs,
    Icon,
    Tag,
    Button,
    Card
  } = window.SacramentoSoftwareDesignSystem_bf9da9;
  const s = t.services[idx];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '56px 24px 96px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    size: "sm",
    iconLeft: "arrow-left",
    onClick: () => go('services')
  }, t.detail.back), /*#__PURE__*/React.createElement(Tabs, {
    style: {
      marginTop: 24,
      flexWrap: 'wrap'
    },
    value: String(idx),
    onChange: v => setIdx(+v),
    items: t.services.map((x, i) => ({
      value: String(i),
      label: x[1]
    }))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)',
      gap: 48,
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--teal-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s[0],
    size: 28,
    color: "var(--teal-700)"
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-h1)'
    }
  }, s[1]), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-lead)',
      color: 'var(--fg-2)'
    }
  }, s[2]), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--fg-accent)',
      textTransform: 'uppercase'
    }
  }, t.detail.stack), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, STACKS[idx].map(x => /*#__PURE__*/React.createElement(Tag, {
    key: x
  }, x))))), /*#__PURE__*/React.createElement(Card, {
    padding: 32
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--type-h4)'
    }
  }, t.detail.includes), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: '8px 0 0',
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, t.detail.bullets.map(b => /*#__PURE__*/React.createElement("li", {
    key: b,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      font: 'var(--type-body)',
      fontSize: 16,
      color: 'var(--fg-1)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 18,
    color: "var(--teal-700)",
    style: {
      marginTop: 3
    }
  }), b))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    fullWidth: true,
    iconRight: "arrow-right",
    onClick: () => go('contact')
  }, t.cta)))));
}
window.ServiceDetail = ServiceDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ServiceDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/copy.js
try { (() => {
window.SS_COPY = {
  es: {
    nav: ['Servicios', 'Cómo trabajamos', 'Contacto'],
    cta: 'Agenda una llamada',
    hero: {
      eyebrow: 'Software a medida · Inteligencia artificial',
      title: 'Soluciones que guían tu negocio',
      lead: 'Desarrollamos sistemas de gestión a medida e implementamos inteligencia artificial en empresas que quieren crecer con orden.',
      secondary: 'Ver servicios',
      note: 'Para PyMEs y clientes internacionales · Atención en español e inglés'
    },
    svcEyebrow: 'Servicios',
    svcTitle: 'Tecnología que se adapta a cómo trabaja tu empresa',
    more: 'Ver detalle',
    services: [['layout-dashboard', 'Sistemas de gestión a medida', 'Software que ordena tus operaciones: stock, ventas, compras y finanzas en un solo lugar.'], ['bot', 'Agentes de IA', 'Asistentes que atienden clientes, leen documentos y ejecutan tareas dentro de tus sistemas.'], ['workflow', 'Automatización de procesos', 'Eliminamos tareas repetitivas conectando correo, planillas y aplicaciones.'], ['plug-zap', 'Integraciones ERP / CRM', 'Hacemos que tus sistemas hablen entre sí, sin cargas manuales duplicadas.'], ['smartphone', 'Apps web y móviles', 'Aplicaciones para tu equipo y tus clientes, con diseño claro y mantenimiento incluido.'], ['chart-column', 'Data y BI', 'Tableros e indicadores con datos confiables para decidir con información.']],
    procEyebrow: 'Cómo trabajamos',
    procTitle: 'Un proceso claro, de principio a fin',
    process: [['Diagnóstico', 'Entendemos tu operación y definimos qué conviene automatizar primero.'], ['Diseño', 'Proponemos la solución, el alcance y un presupuesto cerrado.'], ['Desarrollo', 'Entregas cada dos semanas para que veas avances reales.'], ['Acompañamiento', 'Capacitación, soporte y mejoras continuas después del lanzamiento.']],
    band: {
      title: '¿Listo para ordenar tu negocio?',
      lead: 'Cuéntanos tu desafío. Te respondemos en menos de 24 horas hábiles.'
    },
    detail: {
      includes: 'Qué incluye',
      stack: 'Tecnologías habituales',
      back: 'Todos los servicios',
      bullets: ['Relevamiento de procesos y requisitos', 'Prototipo navegable antes de desarrollar', 'Desarrollo iterativo con entregas quincenales', 'Capacitación y documentación para tu equipo']
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Hablemos de tu proyecto',
      lead: 'Completa el formulario y un consultor te contactará para coordinar una llamada sin compromiso.',
      name: 'Nombre y apellido',
      email: 'Correo de trabajo',
      company: 'Empresa',
      service: 'Servicio de interés',
      pick: 'Elige una opción',
      size: 'Tamaño de empresa',
      msg: 'Cuéntanos tu proyecto',
      msgPh: '¿Qué proceso te gustaría mejorar?',
      consent: 'Acepto la política de privacidad',
      send: 'Enviar mensaje',
      req: 'Este campo es obligatorio',
      okT: 'Mensaje enviado',
      okM: 'Te respondemos en menos de 24 horas hábiles.',
      aside: [['mail', 'hola@sacramentosoftware.com'], ['globe', 'sacramentosoftware.com'], ['clock', 'Lunes a viernes, 9 a 18 h']]
    },
    footer: {
      tag: 'Soluciones que guían tu negocio',
      cols: [['Servicios', ['Sistemas de gestión', 'Agentes de IA', 'Automatización', 'Integraciones']], ['Empresa', ['Cómo trabajamos', 'Contacto']]],
      rights: 'Todos los derechos reservados.'
    }
  },
  en: {
    nav: ['Services', 'How we work', 'Contact'],
    cta: 'Book a call',
    hero: {
      eyebrow: 'Custom software · Artificial intelligence',
      title: 'Solutions that guide your business',
      lead: 'We build custom management systems and implement artificial intelligence for companies that want to grow with order.',
      secondary: 'See services',
      note: 'For SMBs and international clients · Service in English and Spanish'
    },
    svcEyebrow: 'Services',
    svcTitle: 'Technology that adapts to how your company works',
    more: 'Learn more',
    services: [['layout-dashboard', 'Custom management systems', 'Software that organizes operations: inventory, sales, purchasing and finance in one place.'], ['bot', 'AI agents', 'Assistants that serve customers, read documents and run tasks inside your systems.'], ['workflow', 'Process automation', 'We remove repetitive work by connecting email, spreadsheets and apps.'], ['plug-zap', 'ERP / CRM integrations', 'Your systems talk to each other — no duplicate manual entry.'], ['smartphone', 'Web & mobile apps', 'Apps for your team and customers, with clear design and maintenance included.'], ['chart-column', 'Data & BI', 'Dashboards and KPIs built on reliable data so you decide with facts.']],
    procEyebrow: 'How we work',
    procTitle: 'A clear process, start to finish',
    process: [['Discovery', 'We learn your operation and decide what to automate first.'], ['Design', 'We propose the solution, scope and a fixed quote.'], ['Build', 'Deliveries every two weeks so you see real progress.'], ['Support', 'Training, support and continuous improvement after launch.']],
    band: {
      title: 'Ready to bring order to your business?',
      lead: 'Tell us your challenge. We reply within 24 business hours.'
    },
    detail: {
      includes: 'What’s included',
      stack: 'Typical stack',
      back: 'All services',
      bullets: ['Process and requirements discovery', 'Clickable prototype before we build', 'Iterative development, biweekly releases', 'Training and documentation for your team']
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your project',
      lead: 'Fill in the form and a consultant will reach out to schedule a no-commitment call.',
      name: 'Full name',
      email: 'Work email',
      company: 'Company',
      service: 'Service of interest',
      pick: 'Choose one',
      size: 'Company size',
      msg: 'Tell us about your project',
      msgPh: 'Which process would you like to improve?',
      consent: 'I accept the privacy policy',
      send: 'Send message',
      req: 'This field is required',
      okT: 'Message sent',
      okM: 'We’ll reply within 24 business hours.',
      aside: [['mail', 'hola@sacramentosoftware.com'], ['globe', 'sacramentosoftware.com'], ['clock', 'Monday to Friday, 9am–6pm']]
    },
    footer: {
      tag: 'Solutions that guide your business',
      cols: [['Services', ['Management systems', 'AI agents', 'Automation', 'Integrations']], ['Company', ['How we work', 'Contact']]],
      rights: 'All rights reserved.'
    }
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/copy.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.LangToggle = __ds_scope.LangToggle;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
