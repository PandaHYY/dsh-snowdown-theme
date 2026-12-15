window.__ModuleLoader__.load({
  id: 'dsh-snowdown-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const SYMBOLS = {"flake-mark":{"viewBox":"0 0 48 48","body":"\n      <g fill=\"none\" stroke=\"url(#fl-grad)\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n        <g transform=\"rotate(0 24 24)\">\n          <path d=\"M24 24V6.5\"/>\n          <path d=\"M24 14.5l-4.4-3.4M24 14.5l4.4-3.4\"/>\n          <path d=\"M24 9.2l-2.5-2M24 9.2l2.5-2\"/>\n        </g>\n        <g transform=\"rotate(60 24 24)\">\n          <path d=\"M24 24V6.5\"/>\n          <path d=\"M24 14.5l-4.4-3.4M24 14.5l4.4-3.4\"/>\n          <path d=\"M24 9.2l-2.5-2M24 9.2l2.5-2\"/>\n        </g>\n        <g transform=\"rotate(120 24 24)\">\n          <path d=\"M24 24V6.5\"/>\n          <path d=\"M24 14.5l-4.4-3.4M24 14.5l4.4-3.4\"/>\n          <path d=\"M24 9.2l-2.5-2M24 9.2l2.5-2\"/>\n        </g>\n        <g transform=\"rotate(180 24 24)\">\n          <path d=\"M24 24V6.5\"/>\n          <path d=\"M24 14.5l-4.4-3.4M24 14.5l4.4-3.4\"/>\n          <path d=\"M24 9.2l-2.5-2M24 9.2l2.5-2\"/>\n        </g>\n        <g transform=\"rotate(240 24 24)\">\n          <path d=\"M24 24V6.5\"/>\n          <path d=\"M24 14.5l-4.4-3.4M24 14.5l4.4-3.4\"/>\n          <path d=\"M24 9.2l-2.5-2M24 9.2l2.5-2\"/>\n        </g>\n        <g transform=\"rotate(300 24 24)\">\n          <path d=\"M24 24V6.5\"/>\n          <path d=\"M24 14.5l-4.4-3.4M24 14.5l4.4-3.4\"/>\n          <path d=\"M24 9.2l-2.5-2M24 9.2l2.5-2\"/>\n        </g>\n      </g>\n      <circle cx=\"24\" cy=\"24\" r=\"3.4\" fill=\"url(#fl-gold)\"/>\n    "},"xmas-tree":{"viewBox":"0 0 32 32","body":"\n      <rect x=\"14\" y=\"25\" width=\"4\" height=\"5\" rx=\"1\" fill=\"#7A5230\"/>\n      <path d=\"M16 3L22.5 12.5H19L25.5 20H21L28 27H4L11 20H6.5L13 12.5H9.5Z\" fill=\"var(--xmas-green)\" stroke=\"var(--xmas-green-dark)\" stroke-width=\".9\" stroke-linejoin=\"round\"/>\n      <path d=\"M11.5 12.5h9M6.5 20h15M11 27h10\" stroke=\"#fff\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".5\"/>\n      <circle cx=\"16\" cy=\"4.2\" r=\"1.9\" fill=\"var(--xmas-gold)\"/>\n      <circle cx=\"13\" cy=\"15.4\" r=\"1.4\" fill=\"var(--xmas-red)\"/>\n      <circle cx=\"19.4\" cy=\"17.8\" r=\"1.4\" fill=\"var(--xmas-gold)\"/>\n      <circle cx=\"12.6\" cy=\"22.6\" r=\"1.4\" fill=\"var(--xmas-red)\"/>\n      <circle cx=\"20\" cy=\"23.6\" r=\"1.3\" fill=\"#8FD3FF\"/>\n    "},"xmas-star":{"viewBox":"0 0 24 24","body":"\n      <path d=\"M12 2L14.65 8.36L21.51 8.91L16.28 13.39L17.88 20.09L12 16.5L6.12 20.09L7.72 13.39L2.49 8.91L9.35 8.36Z\" fill=\"var(--xmas-gold)\" stroke=\"rgba(255,255,255,.55)\" stroke-width=\".8\" stroke-linejoin=\"round\"/>\n    "},"xmas-holly":{"viewBox":"0 0 48 24","body":"\n      <path d=\"M23 13C16 12 10 8 3 10C6 13 6 15 4 18C10 18 16 16 23 14Z\" fill=\"var(--xmas-green)\"/>\n      <path d=\"M25 13C32 12 38 8 45 10C42 13 42 15 44 18C38 18 32 16 25 14Z\" fill=\"var(--xmas-green)\"/>\n      <path d=\"M23 13C17 11 11 9 3.5 10M25 13C31 11 37 9 44.5 10\" fill=\"none\" stroke=\"var(--xmas-green-dark)\" stroke-width=\".7\" opacity=\".7\"/>\n      <circle cx=\"20.5\" cy=\"12.5\" r=\"2.6\" fill=\"var(--xmas-red)\"/>\n      <circle cx=\"24\" cy=\"15\" r=\"2.8\" fill=\"var(--xmas-red)\"/>\n      <circle cx=\"27.5\" cy=\"12.5\" r=\"2.6\" fill=\"var(--xmas-red)\"/>\n      <circle cx=\"19.7\" cy=\"11.7\" r=\".7\" fill=\"#fff\" opacity=\".8\"/>\n      <circle cx=\"26.8\" cy=\"11.7\" r=\".7\" fill=\"#fff\" opacity=\".8\"/>\n    "},"xmas-bauble":{"viewBox":"0 0 14 16","body":"\n      <rect x=\"5.2\" y=\"0\" width=\"3.6\" height=\"1.8\" rx=\".6\" fill=\"var(--xmas-gold)\"/>\n      <circle cx=\"7\" cy=\"9.2\" r=\"6\" fill=\"currentColor\"/>\n      <path d=\"M4.3 6.6c1-1.2 2.3-1.7 3.9-1.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".65\"/>\n      <path d=\"M2 9.4c0 2.8 2.1 5.1 5 5.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\".8\" opacity=\".3\"/>\n    "},"santa-hat":{"viewBox":"0 0 36 32","body":"\n      <path d=\"M6.5 21C8 10 15 4 25 4.5C29.5 4.7 31.5 8 29 11.5C26 15.5 21 17.5 19.5 21Z\" fill=\"var(--xmas-red)\"/>\n      <path d=\"M16 7.5C20 6 24.5 6 27.5 7.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.2\" stroke-linecap=\"round\" opacity=\".35\"/>\n      <rect x=\"4\" y=\"19.5\" width=\"17\" height=\"6\" rx=\"3\" fill=\"#fff\"/>\n      <circle cx=\"30\" cy=\"11\" r=\"4.2\" fill=\"#fff\"/>\n    "},"xmas-santa":{"viewBox":"0 0 40 46","body":"\n      <path d=\"M10 28H30L31.5 37.5C31.5 39.5 30 41 28 41H12C10 41 8.5 39.5 8.5 37.5Z\" fill=\"var(--xmas-red)\"/>\n      <path d=\"M29.5 29.5C32 28 33.6 25.6 33.8 23.2\" fill=\"none\" stroke=\"var(--xmas-red)\" stroke-width=\"4.2\" stroke-linecap=\"round\"/>\n      <circle cx=\"33.8\" cy=\"22.8\" r=\"2.3\" fill=\"#fff\"/>\n      <circle cx=\"34.2\" cy=\"20.4\" r=\"2\" fill=\"var(--xmas-red)\"/>\n      <path d=\"M10.5 30C8.6 31.4 7.8 33.4 8 35.6\" fill=\"none\" stroke=\"var(--xmas-red)\" stroke-width=\"4.2\" stroke-linecap=\"round\"/>\n      <circle cx=\"8\" cy=\"36.4\" r=\"2.1\" fill=\"#fff\"/>\n      <rect x=\"8.4\" y=\"37.6\" width=\"23.2\" height=\"3.4\" rx=\"1.7\" fill=\"#fff\"/>\n      <rect x=\"9.4\" y=\"33.4\" width=\"21.2\" height=\"3.6\" fill=\"#2B2B36\"/>\n      <rect x=\"17.2\" y=\"32.8\" width=\"5.6\" height=\"4.8\" rx=\"1.2\" fill=\"var(--xmas-gold)\"/>\n      <rect x=\"18.8\" y=\"34.2\" width=\"2.4\" height=\"2\" rx=\".5\" fill=\"#2B2B36\"/>\n      <rect x=\"12.5\" y=\"41\" width=\"6.5\" height=\"4.6\" rx=\"2\" fill=\"#2B2B36\"/>\n      <rect x=\"21\" y=\"41\" width=\"6.5\" height=\"4.6\" rx=\"2\" fill=\"#2B2B36\"/>\n      <ellipse cx=\"20\" cy=\"18\" rx=\"7\" ry=\"6\" fill=\"#F4C6A0\"/>\n      <circle cx=\"15.6\" cy=\"19\" r=\"1.2\" fill=\"#F09A9A\" opacity=\".6\"/>\n      <circle cx=\"24.4\" cy=\"19\" r=\"1.2\" fill=\"#F09A9A\" opacity=\".6\"/>\n      <circle cx=\"17.4\" cy=\"17.3\" r=\"1\" fill=\"#2B2B36\"/>\n      <circle cx=\"22.6\" cy=\"17.3\" r=\"1\" fill=\"#2B2B36\"/>\n      <ellipse cx=\"20\" cy=\"18.4\" rx=\"1.2\" ry=\"1\" fill=\"#E79A7B\"/>\n      <path d=\"M13 19C13 24.6 16.4 29.4 20 29.4C23.6 29.4 27 24.6 27 19C25 21 22.5 21.6 20 21.6C17.5 21.6 15 21 13 19Z\" fill=\"#fff\"/>\n      <ellipse cx=\"18.5\" cy=\"19.8\" rx=\"2.5\" ry=\"1.5\" fill=\"#fff\" stroke=\"#DDE7F2\" stroke-width=\".5\"/>\n      <ellipse cx=\"21.5\" cy=\"19.8\" rx=\"2.5\" ry=\"1.5\" fill=\"#fff\" stroke=\"#DDE7F2\" stroke-width=\".5\"/>\n      <path d=\"M11.5 13C12 7.5 18 3.5 25 5C29 5.8 31.5 8.4 31.5 11.6L30.5 14H11.5Z\" fill=\"var(--xmas-red)\"/>\n      <rect x=\"10\" y=\"11.4\" width=\"22\" height=\"4.4\" rx=\"2.2\" fill=\"#fff\"/>\n      <circle cx=\"32\" cy=\"10.4\" r=\"2.5\" fill=\"#fff\"/>\n    "},"xmas-reindeer":{"viewBox":"0 0 52 44","body":"\n      <g fill=\"none\" stroke=\"#E7C98F\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n        <path d=\"M11.8 9.6C11.6 6.4 10 4.2 7 3.2M11.4 7.4C9.8 5.6 8.6 4 5.6 3.4\"/>\n        <path d=\"M16.4 9.4C16.6 6.2 18.2 4 21.4 3M16.8 7.2C18.4 5.4 19.6 4 22.4 3.8\"/>\n      </g>\n      <ellipse cx=\"9.6\" cy=\"11.2\" rx=\"2.7\" ry=\"1.6\" transform=\"rotate(-28 9.6 11.2)\" fill=\"#A96B36\"/>\n      <ellipse cx=\"19.6\" cy=\"11.4\" rx=\"2.7\" ry=\"1.6\" transform=\"rotate(28 19.6 11.4)\" fill=\"#A96B36\"/>\n      <rect x=\"20.6\" y=\"29\" width=\"3.6\" height=\"13\" rx=\"1.7\" fill=\"#A96B36\"/>\n      <rect x=\"25\" y=\"29\" width=\"3.6\" height=\"13\" rx=\"1.7\" fill=\"#A96B36\"/>\n      <rect x=\"34.8\" y=\"29\" width=\"3.6\" height=\"13\" rx=\"1.7\" fill=\"#A96B36\"/>\n      <rect x=\"39.2\" y=\"29\" width=\"3.6\" height=\"13\" rx=\"1.7\" fill=\"#A96B36\"/>\n      <rect x=\"20.6\" y=\"38.2\" width=\"3.6\" height=\"3\" rx=\"1.1\" fill=\"#3F2716\"/>\n      <rect x=\"25\" y=\"38.2\" width=\"3.6\" height=\"3\" rx=\"1.1\" fill=\"#3F2716\"/>\n      <rect x=\"34.8\" y=\"38.2\" width=\"3.6\" height=\"3\" rx=\"1.1\" fill=\"#3F2716\"/>\n      <rect x=\"39.2\" y=\"38.2\" width=\"3.6\" height=\"3\" rx=\"1.1\" fill=\"#3F2716\"/>\n      <path d=\"M17.5 18.5L22.5 20.5L24 26H18Z\" fill=\"#B9793F\"/>\n      <ellipse cx=\"31\" cy=\"25\" rx=\"12.5\" ry=\"7.8\" fill=\"#B9793F\"/>\n      <ellipse cx=\"31\" cy=\"27.6\" rx=\"9\" ry=\"4\" fill=\"#E9CBA3\" opacity=\".9\"/>\n      <path d=\"M28 19.5C31 18.6 35 18.8 37.6 20.2L36.8 25.6C34 26.6 30.6 26.5 27.8 25.4Z\" fill=\"var(--xmas-red)\"/>\n      <path d=\"M28.6 21.2C31.4 20.4 34.6 20.6 36.8 21.8\" fill=\"none\" stroke=\"var(--xmas-gold)\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>\n      <ellipse cx=\"43.6\" cy=\"23.4\" rx=\"2.2\" ry=\"2.8\" fill=\"#E9CBA3\"/>\n      <ellipse cx=\"14\" cy=\"14.8\" rx=\"7.6\" ry=\"6.6\" fill=\"#B9793F\"/>\n      <ellipse cx=\"9.2\" cy=\"17.4\" rx=\"4.6\" ry=\"3.9\" fill=\"#E9CBA3\"/>\n      <circle cx=\"12.6\" cy=\"13.4\" r=\"1.3\" fill=\"#2B1B10\"/>\n      <circle cx=\"12.2\" cy=\"13\" r=\".45\" fill=\"#fff\"/>\n      <circle cx=\"5.6\" cy=\"17\" r=\"2\" fill=\"#E23B45\"/>\n      <circle cx=\"5\" cy=\"16.4\" r=\".6\" fill=\"#fff\" opacity=\".8\"/>\n      <path d=\"M16.8 19.4C19 21.8 23 22.8 27 22.2\" fill=\"none\" stroke=\"var(--xmas-red)\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n      <path d=\"M23.5 22.6L22.8 27.4\" stroke=\"var(--xmas-red)\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n      <circle cx=\"23\" cy=\"22.6\" r=\"1.5\" fill=\"var(--xmas-gold)\"/>\n    "},"xmas-sleigh":{"viewBox":"0 0 60 42","body":"\n      <rect x=\"34\" y=\"9\" width=\"9\" height=\"9\" rx=\"1.4\" fill=\"#5FA8E8\"/>\n      <rect x=\"35\" y=\"12.4\" width=\"7\" height=\"1.6\" fill=\"#fff\"/>\n      <rect x=\"42\" y=\"12\" width=\"7.5\" height=\"6.5\" rx=\"1.2\" fill=\"var(--xmas-gold)\"/>\n      <rect x=\"43\" y=\"14.6\" width=\"5.5\" height=\"1.3\" fill=\"#fff\"/>\n      <use href=\"#xmas-santa\" x=\"9\" y=\"-2\" width=\"19\" height=\"24\"/>\n      <path d=\"M6 21H44C47 21 49 23.4 48.4 26.4L47 31.5H15C10 31.5 6.6 29 5.6 25.4Z\" fill=\"var(--xmas-red)\"/>\n      <path d=\"M6.6 25.6C10 27.4 14 28.2 19 28.2H47\" fill=\"none\" stroke=\"var(--xmas-gold)\" stroke-width=\"1.6\"/>\n      <path d=\"M4 36.6C10 33.2 18 34.2 26 33.4C34 32.6 42 33 48 30.4C51.6 28.8 53.6 26.4 54.2 23.4\" fill=\"none\" stroke=\"var(--xmas-gold)\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      <path d=\"M20 31.5V35.4M38 31.5V35.4\" stroke=\"var(--xmas-gold)\" stroke-width=\"1.4\"/>\n    "},"xmas-flying":{"viewBox":"0 0 160 52","body":"\n      <use href=\"#xmas-reindeer\" x=\"2\" y=\"12\" width=\"40\" height=\"34\"/>\n      <use href=\"#xmas-reindeer\" x=\"34\" y=\"4\" width=\"40\" height=\"34\"/>\n      <path d=\"M56 26C70 22 84 24 100 28\" fill=\"none\" stroke=\"var(--xmas-string)\" stroke-width=\"1.2\"/>\n      <use href=\"#xmas-sleigh\" x=\"100\" y=\"12\" width=\"54\" height=\"38\"/>\n      <path d=\"M146 5l1.4 3.2 3.2 1.4-3.2 1.4-1.4 3.2-1.4-3.2-3.2-1.4 3.2-1.4z\" fill=\"var(--xmas-gold)\" opacity=\".8\"/>\n      <circle cx=\"156\" cy=\"13\" r=\"1.2\" fill=\"var(--xmas-light)\" opacity=\".8\"/>\n      <circle cx=\"132\" cy=\"4\" r=\"1\" fill=\"var(--xmas-light)\" opacity=\".8\"/>\n    "},"xmas-gift":{"viewBox":"0 0 32 32","body":"\n      <rect x=\"5\" y=\"13\" width=\"22\" height=\"16\" rx=\"2\" fill=\"var(--xmas-red)\" stroke=\"var(--xmas-red-deep)\" stroke-width=\".7\"/>\n      <rect x=\"4\" y=\"9\" width=\"24\" height=\"6\" rx=\"1.8\" fill=\"var(--xmas-green)\" stroke=\"var(--xmas-green-dark)\" stroke-width=\".6\"/>\n      <rect x=\"13.4\" y=\"9\" width=\"5.2\" height=\"20\" fill=\"var(--xmas-gold)\"/>\n      <path d=\"M16 9C13 8 9 6 9 3.4C9 1.8 11 1.4 12.6 2.2C14.4 3 15.4 5.4 16 9Z\" fill=\"var(--xmas-gold)\" stroke=\"rgba(0,0,0,.15)\" stroke-width=\".4\"/>\n      <path d=\"M16 9C19 8 23 6 23 3.4C23 1.8 21 1.4 19.4 2.2C17.6 3 16.6 5.4 16 9Z\" fill=\"var(--xmas-gold)\" stroke=\"rgba(0,0,0,.15)\" stroke-width=\".4\"/>\n      <path d=\"M5 15.5H27\" stroke=\"rgba(255,255,255,.35)\" stroke-width=\"1\"/>\n      <circle cx=\"16\" cy=\"9\" r=\"2.2\" fill=\"var(--xmas-red)\"/>\n    "},"xmas-stocking":{"viewBox":"0 0 28 36","body":"\n      <path d=\"M7.5 5V2\" fill=\"none\" stroke=\"var(--xmas-gold)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n      <path d=\"M7 12H21V22C21 26 23 27 24 29C25.5 32.2 22.5 34.5 19 34C16 33.6 14.6 31.6 12.4 29.2C9.6 26.2 7 24 7 21Z\" fill=\"var(--xmas-red)\" stroke=\"var(--xmas-red-deep)\" stroke-width=\".7\"/>\n      <rect x=\"5.5\" y=\"5.5\" width=\"17\" height=\"7.5\" rx=\"3\" fill=\"#FFFFFF\" stroke=\"#D6E6F5\" stroke-width=\".7\"/>\n      <path d=\"M8.6 8.2h10.8\" stroke=\"#E5EFFA\" stroke-width=\"1\" stroke-linecap=\"round\"/>\n      <path d=\"M7.6 24C9 26.2 11.2 28.8 13.8 30.4\" fill=\"none\" stroke=\"rgba(255,255,255,.3)\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n      <circle cx=\"12.6\" cy=\"17\" r=\"1.6\" fill=\"var(--xmas-gold)\"/>\n      <circle cx=\"17.2\" cy=\"20.6\" r=\"1.4\" fill=\"var(--xmas-green)\"/>\n    "},"xmas-candy":{"viewBox":"0 0 32 24","body":"\n      <defs><clipPath id=\"candy-clip\"><ellipse cx=\"16\" cy=\"12\" rx=\"9\" ry=\"6.5\"/></clipPath></defs>\n      <g transform=\"rotate(-12 16 12)\">\n        <path d=\"M8 12L1 6.5L2.5 12L1 17.5Z\" fill=\"var(--xmas-gold)\" stroke=\"var(--xmas-gold)\" stroke-width=\".6\" stroke-linejoin=\"round\"/>\n        <path d=\"M24 12L31 6.5L29.5 12L31 17.5Z\" fill=\"var(--xmas-gold)\" stroke=\"var(--xmas-gold)\" stroke-width=\".6\" stroke-linejoin=\"round\"/>\n        <ellipse cx=\"16\" cy=\"12\" rx=\"9\" ry=\"6.5\" fill=\"#FFFFFF\" stroke=\"var(--xmas-red)\" stroke-width=\"1.2\"/>\n        <g clip-path=\"url(#candy-clip)\" fill=\"none\" stroke=\"var(--xmas-red)\" stroke-width=\"2\" stroke-linecap=\"round\">\n          <path d=\"M10.2 5.5C11.8 9 11.8 15 10.2 18.5\"/>\n          <path d=\"M15.4 5.5C17.2 9 17.2 15 15.4 18.5\"/>\n          <path d=\"M20.6 5.5C19 9 19 15 20.6 18.5\"/>\n        </g>\n      </g>\n    "},"i-snow":{"viewBox":"0 0 24 24","body":"\n      <g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\">\n        <path d=\"M12 2.5v19M3.7 7.2l16.6 9.6M20.3 7.2L3.7 16.8\"/>\n        <path d=\"M12 5.6l-1.9-1.7M12 5.6l1.9-1.7M12 18.4l-1.9 1.7M12 18.4l1.9 1.7\"/>\n      </g>\n    "}};
    const GRAD_DEFS = "<linearGradient id=\"fl-grad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#A6E9FF\"/>\n      <stop offset=\"0.55\" stop-color=\"#4E9BE0\"/>\n      <stop offset=\"1\" stop-color=\"#1F5E9E\"/>\n    </linearGradient><linearGradient id=\"fl-gold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#FBE3A6\"/>\n      <stop offset=\"1\" stop-color=\"#D79A34\"/>\n    </linearGradient>";

    /* ------------------------------------------------------------------ */
    /* SVG art helpers                                                     */
    /* ------------------------------------------------------------------ */

    const COLORS = {
      light: {
        red: '#D64550', redDeep: '#A63038', green: '#2F8A5C', greenDark: '#1E6544',
        gold: '#E2B04A', string: 'rgba(180,126,40,.55)', light: '#FFE7A8',
        capTop: '#FFFFFF', capBottom: '#B4D8F4', capEdge: '#8FBFEA',
      },
      dark: {
        red: '#FF7F89', redDeep: '#E25663', green: '#4FC08A', greenDark: '#2C8B60',
        gold: '#F4D083', string: 'rgba(233,194,109,.55)', light: '#FFF0C2',
        capTop: '#F7FCFF', capBottom: '#AFD5F3', capEdge: '#D8EDFF',
      },
    };

    const tint = (s, c) => s.replace(/var\(--xmas-([a-z-]+)\)/g, (m, k) => {
      const key = k.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
      return c[key] || m;
    });
    const uri = (svg) => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    const svgDoc = (vb, inner) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '">' + inner + '</svg>';

    const symInner = (name, c) => tint(SYMBOLS[name].body, c);
    const symUri = (name, c, transform) => {
      const body = symInner(name, c);
      return uri(svgDoc(SYMBOLS[name].viewBox, transform ? '<g transform="' + transform + '">' + body + '</g>' : body));
    };

    const CAP_BTN_PATH = 'M4 22C8 20 14 20 18 17C22 12 32 11 38 14C41 15 44 17 49 17C54 17 56 8 68 7C78 6 82 12 90 12C96 12 99 5 114 5C127 5 130 11 139 11C147 11 151 14 159 14C166 14 169 17 177 17C183 17 187 12 196 12C205 12 208 16 215 16C222 16 226 19 234 19C236 19 237 21 237 23C232 24 229 23 225 24C219 26 214 25 208 23C201 21 196 23 189 22C182 21 177 23 170 21C161 19 156 22 148 20C139 18 133 21 124 19C114 17 106 20 96 19C86 18 79 20 70 19C61 18 54 21 45 19C36 17 28 21 20 20C13 19 8 21 4 22Z';
    const CAP_BUBBLE_PATH = 'M2 17C6 15 10 15 14 12C18 8 26 7 32 10C36 12 40 12 45 12C50 12 54 6 63 5C72 4 76 11 84 11C92 11 96 5 108 5C120 5 124 12 132 12C140 12 144 8 152 8C162 8 166 13 176 13C184 13 190 16 198 16C192 18 186 17 178 18C168 19 160 17 150 17C140 17 132 15 122 16C112 17 104 15 94 16C84 17 78 15 68 16C58 17 50 15 40 16C30 17 22 15 12 17Z';
    const CAP_COMPOSER_PATH = 'M4 27C8 24 16 24 22 20C28 15 40 14 48 18C52 21 58 22 64 22C72 22 74 11 90 9C104 7 110 15 122 15C132 15 136 5 156 5C174 5 178 14 190 14C200 14 204 19 216 19C226 19 232 10 246 9C260 8 264 16 276 16C286 16 290 20 300 20C308 20 314 13 326 13C338 13 342 7 358 7C376 7 380 15 394 15C408 15 414 20 426 20C438 20 442 10 458 9C474 8 478 16 490 16C500 16 506 22 518 22C528 22 534 14 548 13C564 12 568 19 580 19C590 19 596 23 604 23C616 23 624 25 628 27C620 30 612 29 604 30C594 32 584 29 574 29C562 29 556 26 544 27C532 28 524 25 512 26C500 27 494 24 482 25C470 26 462 22 450 24C438 26 430 24 418 25C406 26 400 23 388 24C376 25 370 21 356 22C344 23 336 25 324 24C312 23 306 25 294 25C282 25 276 22 264 23C252 24 246 27 234 25C222 24 216 26 204 25C192 24 186 27 172 25C160 23 154 26 142 25C130 24 124 27 112 25C100 23 92 26 80 25C68 24 60 27 48 25C36 23 24 27 14 26C10 26 6 27 4 27Z';

    const capUri = (path, vb, c) => uri(svgDoc(vb,
      '<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop stop-color="' + c.capTop + '"/><stop offset="1" stop-color="' + c.capBottom + '"/></linearGradient></defs>' +
      '<path d="' + path + '" fill="url(#cg)" stroke="' + c.capEdge + '" stroke-width="1"/>'));

    const santaHatUri = (c) => uri(svgDoc('0 0 24 20',
      '<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop stop-color="' + c.red + '"/><stop offset="1" stop-color="' + c.redDeep + '"/></linearGradient></defs>' +
      '<path d="M5 15C5.2 10.4 8.2 6.6 12.4 5.3C16 4.2 19 5 21.2 7.6C19.5 7.4 18.4 8.4 17.7 10.2C16.9 12.2 15.3 13.8 13.6 15Z" fill="url(#hg)" stroke="' + c.redDeep + '" stroke-width=".6" stroke-linejoin="round"/>' +
      '<circle cx="21.2" cy="8.2" r="2.5" fill="#FFFFFF" stroke="' + c.capEdge + '" stroke-width=".8"/>' +
      '<rect x="2.6" y="12.8" width="13.2" height="4.8" rx="2.4" fill="#FFFFFF" stroke="' + c.capEdge + '" stroke-width=".9"/>'));

    const bubbleDecoUri = (c) => uri(svgDoc('0 0 100 38',
      '<g transform="translate(14 2.2) scale(1.05)">' + symInner('xmas-tree', c) + '</g>' +
      '<g transform="translate(24.2 -0.6) scale(0.55)">' + symInner('xmas-star', c) + '</g>' +
      '<g transform="translate(46 13.5) scale(0.65)">' + symInner('xmas-gift', c) + '</g>'));

    const GARLAND_CSS = '<style>' +
      '@keyframes tw{0%,100%{opacity:1}50%{opacity:.25}}' +
      '.twinkle{animation:tw 2.6s ease-in-out infinite}' +
      '@keyframes sw{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}' +
      '.sway{transform-box:fill-box;transform-origin:50% 0;animation:sw 3.8s ease-in-out infinite}' +
      '@keyframes sp{0%,100%{transform:scale(1)}50%{transform:scale(1.18) rotate(10deg)}}' +
      '.star-pulse{transform-box:fill-box;transform-origin:50% 50%;animation:sp 3.2s ease-in-out infinite}' +
      '</style>';

    const GARLAND_BODY = `
      <path d="M0 5 Q 69 23 138 9 Q 207 23 276 5" fill="none" stroke="var(--xmas-green)" stroke-width="7" stroke-linecap="round" opacity=".9"/>
      <path d="M0 5 Q 69 23 138 9 Q 207 23 276 5" fill="none" stroke="var(--xmas-green-dark)" stroke-width="2" stroke-linecap="round" opacity=".55"/>
      <path d="M0 3 Q 69 21 138 7 Q 207 21 276 3" fill="none" stroke="var(--xmas-string)" stroke-width="1.4"/>
      <g>
        <circle cx="22" cy="9.9" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle cx="52" cy="14" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle cx="92" cy="14.8" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle cx="116" cy="12.6" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle cx="160" cy="12.6" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle cx="184" cy="14.8" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle cx="224" cy="14" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle cx="254" cy="9.9" r="5.2" fill="var(--xmas-gold)" opacity=".28"/>
        <circle class="twinkle" style="animation-delay:-.2s" cx="22" cy="9.9" r="2.8" fill="var(--xmas-light)"/>
        <circle class="twinkle" style="animation-delay:-1.1s" cx="52" cy="14" r="2.8" fill="var(--xmas-light)"/>
        <circle class="twinkle" style="animation-delay:-1.8s" cx="92" cy="14.8" r="2.8" fill="var(--xmas-light)"/>
        <circle class="twinkle" style="animation-delay:-.7s" cx="116" cy="12.6" r="2.8" fill="var(--xmas-light)"/>
        <circle class="twinkle" style="animation-delay:-2.2s" cx="160" cy="12.6" r="2.8" fill="var(--xmas-light)"/>
        <circle class="twinkle" style="animation-delay:-.4s" cx="184" cy="14.8" r="2.8" fill="var(--xmas-light)"/>
        <circle class="twinkle" style="animation-delay:-1.5s" cx="224" cy="14" r="2.8" fill="var(--xmas-light)"/>
        <circle class="twinkle" style="animation-delay:-2.5s" cx="254" cy="9.9" r="2.8" fill="var(--xmas-light)"/>
      </g>
      <use class="star-pulse" href="#xmas-star" x="127" y="-5" width="22" height="22"/>
      <use class="sway" href="#xmas-bauble" x="31" y="13.4" width="14" height="16" style="color: var(--xmas-red); animation-delay:-.3s"/>
      <use class="sway" href="#xmas-bauble" x="67" y="16" width="14" height="16" style="color: var(--xmas-gold); animation-delay:-1.6s"/>
      <use class="sway" href="#xmas-bauble" x="101" y="14.4" width="14" height="16" style="color: #5FA8E8; animation-delay:-2.4s"/>
      <use class="sway" href="#xmas-bauble" x="161" y="14.4" width="14" height="16" style="color: var(--xmas-red); animation-delay:-.9s"/>
      <use class="sway" href="#xmas-bauble" x="195" y="16" width="14" height="16" style="color: var(--xmas-gold); animation-delay:-2s"/>
      <use class="sway" href="#xmas-bauble" x="231" y="13.4" width="14" height="16" style="color: #5FA8E8; animation-delay:-1.2s"/>
      <use class="sway" href="#xmas-stocking" x="0" y="7" width="17" height="22" style="animation-delay:-.8s"/>
      <use class="sway" href="#xmas-stocking" x="259" y="7" width="17" height="22" style="animation-delay:-2.3s"/>
      <use class="sway" href="#xmas-candy" x="43" y="20" width="17" height="13" style="animation-delay:-1.4s"/>
      <use class="sway" href="#xmas-candy" x="213" y="19" width="17" height="13" style="animation-delay:-.5s"/>
    `;

    const garlandUri = (c) => {
      const defs = '<symbol id="xmas-star" viewBox="' + SYMBOLS['xmas-star'].viewBox + '">' + symInner('xmas-star', c) + '</symbol>' +
        '<symbol id="xmas-bauble" viewBox="' + SYMBOLS['xmas-bauble'].viewBox + '">' + symInner('xmas-bauble', c) + '</symbol>' +
        '<symbol id="xmas-stocking" viewBox="' + SYMBOLS['xmas-stocking'].viewBox + '">' + symInner('xmas-stocking', c) + '</symbol>' +
        '<symbol id="xmas-candy" viewBox="' + SYMBOLS['xmas-candy'].viewBox + '">' + symInner('xmas-candy', c) + '</symbol>';
      return uri(svgDoc('0 0 276 44', GARLAND_CSS + '<defs>' + defs + '</defs>' + tint(GARLAND_BODY, c)));
    };

    const imageSet = (c) => ({
      capBtn: capUri(CAP_BTN_PATH, '0 0 240 28', c),
      capBubble: capUri(CAP_BUBBLE_PATH, '0 0 200 20', c),
      capMini: capUri(CAP_BTN_PATH, '0 0 240 28', c),
      santaHat: santaHatUri(c),
      tree: symUri('xmas-tree', c),
      holly: symUri('xmas-holly', c),
      reindeer: symUri('xmas-reindeer', c),
      garland: garlandUri(c),
      bubbleDeco: bubbleDecoUri(c),
    });
    const IMG = { light: imageSet(COLORS.light), dark: imageSet(COLORS.dark) };

    const FLAKES = [
      { x: '4%', s: 16, o: 0.55, d: 19, delay: -2, drift: 30 },
      { x: '11%', s: 9, o: 0.45, d: 26, delay: -11, drift: -24 },
      { x: '18%', s: 20, o: 0.35, d: 31, delay: -19, drift: 36 },
      { x: '27%', s: 11, o: 0.5, d: 23, delay: -6, drift: -14 },
      { x: '35%', s: 8, o: 0.4, d: 28, delay: -15, drift: 22 },
      { x: '44%', s: 14, o: 0.45, d: 21, delay: -9, drift: -28 },
      { x: '52%', s: 10, o: 0.55, d: 25, delay: -3, drift: 18 },
      { x: '60%', s: 18, o: 0.3, d: 33, delay: -22, drift: -34 },
      { x: '68%', s: 9, o: 0.5, d: 22, delay: -13, drift: 26 },
      { x: '75%', s: 13, o: 0.4, d: 27, delay: -5, drift: -20 },
      { x: '83%', s: 8, o: 0.5, d: 24, delay: -17, drift: 16 },
      { x: '90%', s: 17, o: 0.35, d: 30, delay: -8, drift: -30 },
      { x: '95%', s: 11, o: 0.45, d: 20, delay: -14, drift: 24 },
      { x: '22%', s: 7, o: 0.35, d: 29, delay: -24, drift: 12 },
      { x: '57%', s: 7, o: 0.35, d: 32, delay: -1, drift: -12 },
      { x: '8%', s: 24, o: 0.4, d: 36, delay: -6, drift: 40 },
      { x: '15%', s: 12, o: 0.55, d: 22, delay: -18, drift: -30 },
      { x: '31%', s: 22, o: 0.38, d: 34, delay: -10, drift: 32 },
      { x: '40%', s: 13, o: 0.5, d: 24, delay: -2, drift: -18 },
      { x: '49%', s: 26, o: 0.3, d: 38, delay: -20, drift: 46 },
      { x: '64%', s: 11, o: 0.55, d: 23, delay: -7, drift: -26 },
      { x: '72%', s: 21, o: 0.4, d: 33, delay: -16, drift: 30 },
      { x: '79%', s: 14, o: 0.5, d: 25, delay: -11, drift: -22 },
      { x: '87%', s: 23, o: 0.35, d: 35, delay: -4, drift: 34 },
      { x: '93%', s: 9, o: 0.55, d: 21, delay: -19, drift: -14 },
      { x: '39%', s: 9, o: 0.45, d: 20, delay: -23, drift: 24 },
      { x: '62%', s: 15, o: 0.42, d: 28, delay: -12, drift: 22 },
    ];

    const sdIds = (html) => html
      .replace(/id="([^"]+)"/g, 'id="sd-$1"')
      .replace(/url\(#([^)]+)\)/g, 'url(#sd-$1)')
      .replace(/href="#([^"]+)"/g, 'href="#sd-$1"');

    const SPRITE_SYMBOLS = ['flake-mark', 'xmas-tree', 'xmas-star', 'xmas-holly', 'xmas-bauble', 'xmas-santa', 'xmas-reindeer', 'xmas-sleigh', 'xmas-flying', 'xmas-gift', 'xmas-stocking', 'xmas-candy', 'i-snow'];
    const SPRITE_HTML = '<defs>' + sdIds(GRAD_DEFS) +
      SPRITE_SYMBOLS.map((name) => '<symbol id="sd-' + name + '" viewBox="' + SYMBOLS[name].viewBox + '">' + sdIds(SYMBOLS[name].body) + '</symbol>').join('') +
      '</defs>';

    const icon = (name, cls, style) => h('svg', { key: name + '-' + (cls || ''), className: cls, viewBox: SYMBOLS[name] ? SYMBOLS[name].viewBox : '0 0 24 24', 'aria-hidden': 'true', style: style || undefined },
      h('use', { href: '#sd-' + name }));

    /* ------------------------------------------------------------------ */
    /* CSS                                                                 */
    /* ------------------------------------------------------------------ */

    const CSS = `
html { background-color: #E3F0FE; }
html:has(body[data-ds-dark-theme]) { background-color: #06111F; }

html body {
  --xmas-red: #D64550; --xmas-red-deep: #A63038; --xmas-green: #2F8A5C; --xmas-green-dark: #1E6544;
  --xmas-gold: #E2B04A; --xmas-string: rgba(180,126,40,.55); --xmas-light: #FFE7A8;

  --sd-red: #D64550; --sd-red-deep: #A63038; --sd-green: #2F8A5C; --sd-green-dark: #1E6544; --sd-gold: #E2B04A;
  --sd-snow: #6FB6F0;
  --sd-cap-top: #FFFFFF; --sd-cap-bottom: #B4D8F4; --sd-cap-edge: #8FBFEA;
  --sd-crystal: #6FB6F0;
  --sd-page-bg: linear-gradient(165deg, #E9F4FF 0%, #DCEDFD 45%, #CFE5FA 100%);
  --sd-sidebar-bg: linear-gradient(180deg, #E2F1FF 0%, #C9E1F8 55%, #B7D5F2 100%);
  --sd-titlebar-bg: linear-gradient(90deg, #E6F2FF, #CFE5FA);
  --sd-glow-1: rgba(120,200,255,.45); --sd-glow-2: rgba(110,235,215,.32); --sd-glow-3: rgba(255,225,160,.28);
  --sd-aurora-1: rgba(120,200,255,.45); --sd-aurora-2: rgba(110,235,215,.32); --sd-aurora-3: rgba(255,225,160,.28);
  --sd-bubble-grad: linear-gradient(180deg, #E6F3FF 0%, #CBE6FF 100%);
  --sd-bubble-border: #93C8F5;
  --sd-composer-bg: linear-gradient(180deg, rgba(255,255,255,.97), rgba(238,248,255,.94));
  --sd-composer-border: rgba(62,150,230,.38);
  --sd-composer-shadow: 0 20px 46px rgba(31,88,148,.20), 0 0 0 5px rgba(120,190,255,.10);
  --sd-send-bg: #1D5F9E; --sd-send-fg: #FFFFFF;
  --sd-new-bg: linear-gradient(180deg, #FFFFFF 0%, #DCEEFF 100%);
  --sd-new-border: rgba(45,130,215,.42); --sd-new-fg: #12395C;
  --sd-cap-btn: ${IMG.light.capBtn};
  --sd-cap-bubble: ${IMG.light.capBubble};
  --sd-cap-mini: ${IMG.light.capMini};
  --sd-cap-logo: ${IMG.light.santaHat};
  --sd-tree: ${IMG.light.tree};
  --sd-garland: ${IMG.light.garland};
  --sd-bubble-deco: ${IMG.light.bubbleDeco};
  --sd-holly: ${IMG.light.holly};
  --sd-reindeer: ${IMG.light.reindeer};

  --dsw-alias-bg-base: #E3F0FE;
  --dsw-alias-label-primary: #10283F;
  --dsw-alias-label-secondary: #3D5C7A;
  --dsw-alias-label-tertiary: #6E8AA6;
  --dsw-alias-label-caption: #6E8AA6;
  --dsw-alias-label-dimmed: #A9C0D6;
  --dsw-alias-border-l1: rgba(27,84,138,.06);
  --dsw-alias-border-l2: rgba(27,84,138,.10);
  --dsw-alias-border-l3: rgba(27,84,138,.14);
  --dsw-alias-border-l4: rgba(27,84,138,.26);
  --dsw-alias-border-selected: rgba(29,107,179,.55);
  --dsw-alias-button-elevated-fill: #F4FAFF;
  --dsw-alias-button-floating-fill: #FFFFFF;
  --dsw-alias-button-floating-hover: #EAF4FF;
  --dsw-alias-button-info-fill: #1D5F9E;
  --dsw-alias-button-info-hover: #165A9C;
  --dsw-alias-button-primary-fill: #1D5F9E;
  --dsw-alias-button-primary-hover: #165A9C;
  --dsw-alias-button-contrast-fill: #1D5F9E;
  --dsw-alias-button-ghost-active-fill: rgba(62,150,230,.14);
  --dsw-alias-label-on-color: #FFFFFF;
  --dsw-alias-link: #1D6BB3;
  --dsw-alias-card-fill: #FFFFFF;
  --dsw-alias-card-fill-hover: #F2F9FF;
  --dsw-alias-card-tile-fill: rgba(255,255,255,.65);
  --dsw-alias-bg-layer-1: #FFFFFF;
  --dsw-alias-bg-layer-2: #F2F9FF;
  --dsw-alias-bg-layer-3: #EAF4FF;
  --dsw-alias-bg-module-platform: #E9F4FF;
  --dsw-alias-interactive-bg-hover: rgba(62,150,230,.10);
  --dsw-alias-interactive-bg-hover-solid: #E7F3FF;
  --dsw-alias-interactive-bg-hover-accent: rgba(62,150,230,.18);
  --dsw-alias-markdown-code-block: #F1F9FF;
  --dsw-alias-markdown-code-block-banner: #DDEFFD;
  --dsw-alias-markdown-inline-code: #E8F3FF;
  --dsw-alias-markdown-code-segment-selected: #FFFFFF;
  --dsw-alias-markdown-code-segment-unselected: #EAF5FF;
  --dsw-alias-markdown-placeholder: #DDEEFE;
  --dsw-alias-markdown-tag: #E3F2FF;
  --dsw-alias-state-business-primary: #1D6BB3;
  --dsw-alias-state-business-tertiary: #E6F2FF;
  --dsw-alias-state-success-primary: #2F8A5C;
  --dsw-alias-scrollbar-bg-l1: rgba(31,88,148,.18);
  --dsw-alias-scrollbar-bg-l2: rgba(31,88,148,.22);
  --dsw-alias-scrollbar-hover-l1: rgba(31,88,148,.30);
  --dsw-alias-scrollbar-hover-l2: rgba(31,88,148,.35);
  --dsw-alias-tooltip-bg: #10283F;
  --dsw-alias-tooltip-label: #FFFFFF;
  --dsw-specific-bubble: #D9ECFF;
  --dsw-specific-bubble-highlight: #E6F3FF;
  --dsw-specific-input-major: #FFFFFF;
  --dsw-specific-sidebar-fill: #CFE5FA;
  --dsw-specific-sidebar-nav-item-active: #E3F3FF;
  --dsw-specific-sidebar-nav-item-active-accent: #1D6BB3;
  --dsw-specific-menu: rgba(255,255,255,.90);
  --dsw-specific-selector: #EFF7FF;
  --dsw-alias-brand-primary: #1D6BB3;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #1D6BB3;
  --dsw-alias-trajectory-accent: #1D6BB3;
  --dsw-alias-chart-messages: #1D6BB3;
  --dsw-alias-chart-thinking: #7FB8E8;

  background:
    radial-gradient(900px 560px at 86% -8%, var(--sd-glow-1), transparent 62%),
    radial-gradient(800px 500px at -6% 104%, var(--sd-glow-2), transparent 66%),
    var(--sd-page-bg) !important;
  background-attachment: fixed !important;
}

html body[data-ds-dark-theme] {
  --xmas-red: #FF7F89; --xmas-red-deep: #E25663; --xmas-green: #4FC08A; --xmas-green-dark: #2C8B60;
  --xmas-gold: #F4D083; --xmas-string: rgba(233,194,109,.55); --xmas-light: #FFF0C2;

  --sd-red: #FF7F89; --sd-red-deep: #E25663; --sd-green: #4FC08A; --sd-green-dark: #2C8B60; --sd-gold: #F4D083;
  --sd-snow: #E8F7FF;
  --sd-cap-top: #F7FCFF; --sd-cap-bottom: #AFD5F3; --sd-cap-edge: #D8EDFF;
  --sd-crystal: #9FE3FF;
  --sd-page-bg: linear-gradient(165deg, #0A1A2E 0%, #071523 55%, #040C16 100%);
  --sd-sidebar-bg: linear-gradient(180deg, #0C1F36 0%, #071423 60%, #050E18 100%);
  --sd-titlebar-bg: linear-gradient(90deg, #0C1F36, #071423);
  --sd-glow-1: rgba(40,220,170,.32); --sd-glow-2: rgba(80,120,255,.34); --sd-glow-3: rgba(140,90,255,.26);
  --sd-aurora-1: rgba(40,220,170,.32); --sd-aurora-2: rgba(80,120,255,.34); --sd-aurora-3: rgba(140,90,255,.26);
  --sd-bubble-grad: linear-gradient(180deg, #1A4264 0%, #10304C 100%);
  --sd-bubble-border: #3A78A8;
  --sd-composer-bg: linear-gradient(180deg, rgba(17,38,62,.92), rgba(9,24,42,.90));
  --sd-composer-border: rgba(124,203,255,.34);
  --sd-composer-shadow: 0 20px 46px rgba(0,0,0,.38), 0 0 0 5px rgba(80,160,235,.10);
  --sd-send-bg: #D7EEFF; --sd-send-fg: #0A1B2C;
  --sd-new-bg: linear-gradient(180deg, rgba(140,215,255,.26), rgba(100,180,255,.10));
  --sd-new-border: rgba(140,215,255,.50); --sd-new-fg: #DFF2FF;
  --sd-cap-btn: ${IMG.dark.capBtn};
  --sd-cap-bubble: ${IMG.dark.capBubble};
  --sd-cap-mini: ${IMG.dark.capMini};
  --sd-cap-logo: ${IMG.dark.santaHat};
  --sd-tree: ${IMG.dark.tree};
  --sd-garland: ${IMG.dark.garland};
  --sd-bubble-deco: ${IMG.dark.bubbleDeco};
  --sd-holly: ${IMG.dark.holly};
  --sd-reindeer: ${IMG.dark.reindeer};

  --dsw-alias-bg-base: #06111F;
  --dsw-alias-label-primary: #E9F4FF;
  --dsw-alias-label-secondary: #ADC9E1;
  --dsw-alias-label-tertiary: #7B9BB8;
  --dsw-alias-label-caption: #7B9BB8;
  --dsw-alias-label-dimmed: #3E5A78;
  --dsw-alias-border-l1: rgba(140,200,255,.06);
  --dsw-alias-border-l2: rgba(140,200,255,.10);
  --dsw-alias-border-l3: rgba(140,200,255,.14);
  --dsw-alias-border-l4: rgba(140,200,255,.26);
  --dsw-alias-border-selected: rgba(124,203,255,.55);
  --dsw-alias-button-elevated-fill: #12263D;
  --dsw-alias-button-floating-fill: #122740;
  --dsw-alias-button-floating-hover: #1A3654;
  --dsw-alias-button-ghost-active-fill: rgba(124,203,255,.14);
  --dsw-alias-link: #7CCBFF;
  --dsw-alias-card-fill: #0D1C2E;
  --dsw-alias-card-fill-hover: #122740;
  --dsw-alias-card-tile-fill: rgba(255,255,255,.05);
  --dsw-alias-bg-layer-1: #0D1C2E;
  --dsw-alias-bg-layer-2: #122740;
  --dsw-alias-bg-layer-3: #16304C;
  --dsw-alias-bg-module-platform: #0E2138;
  --dsw-alias-interactive-bg-hover: rgba(124,203,255,.10);
  --dsw-alias-interactive-bg-hover-solid: #132B44;
  --dsw-alias-interactive-bg-hover-accent: rgba(124,203,255,.18);
  --dsw-alias-markdown-code-block: #091827;
  --dsw-alias-markdown-code-block-banner: #10263F;
  --dsw-alias-markdown-inline-code: #10263F;
  --dsw-alias-markdown-code-segment-selected: #16304C;
  --dsw-alias-markdown-code-segment-unselected: #0C1E33;
  --dsw-alias-markdown-placeholder: #132C47;
  --dsw-alias-markdown-tag: #10263F;
  --dsw-alias-state-business-primary: #7CCBFF;
  --dsw-alias-state-business-tertiary: #1B3A57;
  --dsw-alias-state-success-primary: #4FC08A;
  --dsw-alias-scrollbar-bg-l1: rgba(140,200,255,.18);
  --dsw-alias-scrollbar-bg-l2: rgba(140,200,255,.24);
  --dsw-alias-scrollbar-hover-l1: rgba(140,200,255,.32);
  --dsw-alias-scrollbar-hover-l2: rgba(140,200,255,.40);
  --dsw-alias-tooltip-bg: #0D1C2E;
  --dsw-alias-tooltip-label: #E9F4FF;
  --dsw-specific-bubble: #173B5C;
  --dsw-specific-bubble-highlight: #1A4264;
  --dsw-specific-input-major: #0F2338;
  --dsw-specific-sidebar-fill: #0A182A;
  --dsw-specific-sidebar-nav-item-active: rgba(124,203,255,.20);
  --dsw-specific-sidebar-nav-item-active-accent: #7CCBFF;
  --dsw-specific-menu: rgba(13,28,46,.90);
  --dsw-specific-selector: #122740;
  --dsw-alias-brand-primary: #7CCBFF;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #7CCBFF;
  --dsw-alias-trajectory-accent: #7CCBFF;
  --dsw-alias-chart-messages: #7CCBFF;
  --dsw-alias-chart-thinking: #3E6D99;

  background:
    radial-gradient(900px 560px at 86% -8%, var(--sd-glow-1), transparent 62%),
    radial-gradient(800px 500px at -6% 104%, var(--sd-glow-2), transparent 66%),
    var(--sd-page-bg) !important;
  background-attachment: fixed !important;
}

/* ---------------- App shell surfaces ---------------- */
html body [class*="_frame"] { background: transparent !important; }
html body[data-windows-titlebar] [class*="_frame"]::before { background: var(--sd-titlebar-bg) !important; }
html body [class*="_sidebarCol"] {
  position: relative;
  background: var(--sd-sidebar-bg) !important;
  border-right: 1px solid rgba(27,84,138,.16) !important;
}
html body[data-windows-titlebar] [class*="_sidebarCol"] { border-right: none !important; }
html body [class*="_sidebarCol"] [class*="_root"]:has(> [class*="_logoRow"]) { background: transparent !important; }
html body [class*="_centerCol"], html body [class*="_mainPanel"], html body [class*="_rightbarCol"], html body [class*="_bottomRow"] {
  background: transparent !important;
}
html body [class*="_centerCol"] [class*="_root"] { background-color: transparent !important; background-image: none !important; }

/* ---------------- Sidebar decorations ---------------- */
html body [class*="_sidebarCol"] [class*="_root"]:has(> [class*="_logoRow"]):not([class*="_collapsed"]) { padding-top: 40px !important; }
html body [class*="_sidebarCol"]::after {
  content: ''; position: absolute; left: 4px; right: 4px; top: 4px; height: 34px;
  background: var(--sd-garland) center top / 100% 34px no-repeat;
  pointer-events: none; z-index: 5;
}
html body [class*="_sidebarCol"]:has([class*="_root"]:has(> [class*="_logoRow"])[class*="_collapsed"])::after { display: none; }

html body [class*="_brandMark"] { position: relative; }
html body [class*="_brandMark"]::after {
  content: ''; position: absolute; left: 3px; top: -10px; width: 21px; height: 16px;
  background: var(--sd-cap-logo) center / contain no-repeat; pointer-events: none;
  transform: rotate(-8deg); transform-origin: 50% 100%;
}
html body [class*="_brandName"]::after {
  content: '圣诞限定'; margin-left: 6px; padding: 2px 7px; border-radius: 999px;
  font-size: 10px; font-weight: 600; letter-spacing: .5px; line-height: 1.5; color: #FFF7E3;
  background: linear-gradient(180deg, #E2565F 0%, #A63038 100%);
  border: 1px solid rgba(242,200,120,.75);
  box-shadow: 0 0 10px rgba(226,176,74,.35);
  white-space: nowrap; flex: none;
}
html body [class*="_sidebarCol"]:has([class*="_root"]:has(> [class*="_logoRow"])[class*="_collapsed"]) [class*="_brandName"]::after { display: none; }

html body [class*="_newSessionRow"] { position: relative; }
html body [class*="_newSessionRow"]::before {
  content: ''; position: absolute; left: 8px; right: 8px; top: -11px; height: 16px;
  background: var(--sd-cap-btn) center / 100% 100% no-repeat;
  pointer-events: none; z-index: 3;
}
html body button[class*="_newSession"] {
  position: relative;
  background: var(--sd-new-bg) !important;
  border: 1px solid var(--sd-new-border) !important;
  color: var(--sd-new-fg) !important;
  box-shadow: 0 6px 16px rgba(45,120,190,.14), inset 0 1px 0 rgba(255,255,255,.80);
  transition: transform .18s ease, box-shadow .18s ease;
}
html body button[class*="_newSession"]:hover {
  transform: translateY(-1px);
  box-shadow: 0 9px 22px rgba(45,120,190,.24), inset 0 1px 0 rgba(255,255,255,.90);
}
html body button[class*="_newSession"]::after {
  content: ''; position: absolute; right: 10px; top: 50%; width: 18px; height: 18px; margin-top: -9px;
  background: var(--sd-tree) center / contain no-repeat; pointer-events: none;
}
html body [class*="_sidebarCol"]:has([class*="_root"]:has(> [class*="_logoRow"])[class*="_collapsed"]) [class*="_newSessionRow"]::before,
html body [class*="_sidebarCol"]:has([class*="_root"]:has(> [class*="_logoRow"])[class*="_collapsed"]) button[class*="_newSession"]::after { display: none; }

/* ---------------- Composer ---------------- */
html body [data-composer-card] {
  position: relative;
  background: var(--sd-composer-bg) !important;
  border-color: var(--sd-composer-border) !important;
  border-radius: 18px !important;
  box-shadow: var(--sd-composer-shadow) !important;
}
html body [data-composer-card]:focus-within {
  border-color: rgba(45,130,215,.62) !important;
  box-shadow: 0 22px 52px rgba(31,88,148,.26), 0 0 0 5px rgba(120,190,255,.16) !important;
}
html body[data-ds-dark-theme] [data-composer-card]:focus-within {
  border-color: rgba(124,203,255,.62) !important;
  box-shadow: 0 22px 52px rgba(0,0,0,.5), 0 0 0 5px rgba(80,160,235,.16) !important;
}
html body [data-composer-card] textarea,
html body [data-composer-card] [contenteditable="true"] { background: transparent !important; }
html body [data-composer-card] [class*="_primary"] {
  background: var(--sd-send-bg) !important;
  color: var(--sd-send-fg) !important;
  box-shadow: 0 6px 14px rgba(29,95,158,.30);
}

html body .sd-comp { position: absolute; left: 0; right: 0; top: 0; height: 0; pointer-events: none; z-index: 2; }
html body .sd-comp > * { position: absolute; pointer-events: none; overflow: visible; }
html body .sd-cap-snow { left: 8px; top: -15px; width: calc(100% - 16px); height: 24px; display: block; }
html body .sd-cap-holly { top: -21px; width: 40px; height: 22px; }
html body .sd-cap-holly-l { left: 2px; animation: sd-sway 3.8s ease-in-out infinite; transform-origin: 50% 0; }
html body .sd-cap-holly-r { right: 2px; transform: scaleX(-1); }
html body .sd-cap-tree { right: calc(34% - 19px); top: -40px; width: 38px; height: 38px; transform-origin: 50% 100%; animation: sd-tree-sway 6.5s ease-in-out infinite; }
html body .sd-cap-star { right: calc(34% - 7px); top: -47px; width: 14px; height: 14px; animation: sd-star-pulse 3.2s ease-in-out infinite; }
html body .sd-cap-gift { right: calc(34% - 58px); top: -23px; width: 20px; height: 20px; animation: sd-bob 3.6s ease-in-out infinite; }
html body .sd-cap-flying { right: 5%; top: -50px; width: 108px; height: 35px; animation: sd-float-glide 4.8s ease-in-out infinite; }

/* ---------------- User bubble ---------------- */
html body [data-message-bubble] {
  position: relative !important;
  background: var(--sd-bubble-grad) !important;
  border: 1px solid var(--sd-bubble-border) !important;
  border-radius: 16px 16px 5px 16px !important;
  box-shadow: 0 6px 16px rgba(31,88,148,.12), inset 0 1px 0 rgba(255,255,255,.65);
  overflow: visible !important;
}
html body[data-ds-dark-theme] [data-message-bubble] {
  box-shadow: 0 6px 18px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06);
}
html body [data-message-bubble]::before {
  content: ''; position: absolute; top: -10px; left: -1px; right: -1px; height: 15px;
  background: var(--sd-cap-bubble) center / 100% 100% no-repeat;
  pointer-events: none; z-index: 2;
}
html body [data-message-bubble]::after {
  content: ''; position: absolute; top: -31px; left: -8px; width: 100px; height: 38px;
  background: var(--sd-bubble-deco) center / contain no-repeat;
  pointer-events: none; z-index: 1;
  animation: sd-tree-sway 5.5s ease-in-out infinite; transform-origin: 26% 86%;
}

/* ---------------- Sky overlay ---------------- */
html body .sd-sky { position: fixed; inset: 0; overflow: hidden; pointer-events: none !important; z-index: 0; }
html body .sd-sky * { pointer-events: none; }
html body .sd-aurora { position: fixed; inset: 0; overflow: hidden; }
html body .sd-aurora i { position: absolute; border-radius: 50%; filter: blur(60px); opacity: .85; will-change: transform; }
html body .sd-aurora i:nth-child(1) { width: 60vw; height: 46vh; left: -10vw; top: -18vh; background: radial-gradient(closest-side, var(--sd-aurora-1), transparent 72%); animation: sd-aurora-a 17s ease-in-out infinite alternate; }
html body .sd-aurora i:nth-child(2) { width: 52vw; height: 42vh; right: -8vw; top: 8vh; background: radial-gradient(closest-side, var(--sd-aurora-2), transparent 72%); animation: sd-aurora-b 23s ease-in-out infinite alternate; }
html body .sd-aurora i:nth-child(3) { width: 48vw; height: 38vh; left: 22vw; bottom: -14vh; background: radial-gradient(closest-side, var(--sd-aurora-3), transparent 72%); animation: sd-aurora-c 29s ease-in-out infinite alternate; }

html body .sd-snow { position: fixed; inset: 0; overflow: hidden; }
html body .sd-flake {
  position: absolute; top: -40px; left: var(--x); width: var(--s); height: var(--s);
  color: var(--sd-snow); opacity: var(--o);
  animation: sd-fall var(--d) linear infinite;
  animation-delay: var(--delay);
}

html body .sd-crystal { position: fixed; opacity: .30; filter: drop-shadow(0 0 18px rgba(120,190,255,.35)); }
html body .sd-crystal svg { display: block; width: 100%; height: 100%; }
html body .sd-crystal-a { right: -44px; top: 15%; width: 240px; height: 240px; animation: sd-crystal-turn 140s linear infinite; }
html body .sd-crystal-b { left: calc(280px + 12px); bottom: 13%; width: 150px; height: 150px; opacity: .24; animation: sd-crystal-turn 190s linear infinite reverse; }
html body[data-ds-dark-theme] .sd-crystal { opacity: .22; filter: drop-shadow(0 0 22px rgba(120,200,255,.45)); }

html body .sd-flying {
  position: fixed; right: 22px; top: calc(var(--dsh-windows-titlebar-height, 0px) + 86px);
  width: 118px; height: 38px; opacity: .92;
  animation: sd-float-glide 5.2s ease-in-out infinite;
  filter: drop-shadow(0 4px 8px rgba(31,88,148,.18));
}
html body .sd-flying svg { display: block; width: 100%; height: 100%; }

/* ---------------- Keyframes ---------------- */
@keyframes sd-fall {
  0% { transform: translate3d(0, -60px, 0) rotate(0deg); }
  50% { transform: translate3d(var(--drift), 55vh, 0) rotate(180deg); }
  100% { transform: translate3d(calc(var(--drift) * -.4), 112vh, 0) rotate(360deg); }
}
@keyframes sd-aurora-a { 0% { transform: translate3d(-4%, -3%, 0) scale(1); } 100% { transform: translate3d(8%, 6%, 0) scale(1.15); } }
@keyframes sd-aurora-b { 0% { transform: translate3d(6%, 2%, 0) scale(1.1); } 100% { transform: translate3d(-6%, 8%, 0) scale(.95); } }
@keyframes sd-aurora-c { 0% { transform: translate3d(0, 4%, 0) scale(1); } 100% { transform: translate3d(10%, -8%, 0) scale(1.2); } }
@keyframes sd-crystal-turn { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes sd-float-glide {
  0%, 100% { transform: translate3d(0, 0, 0) rotate(-2deg); }
  50% { transform: translate3d(-7px, 3px, 0) rotate(2deg); }
}
@keyframes sd-star-pulse {
  0%, 100% { transform: scale(1) rotate(0deg); opacity: .95; }
  50% { transform: scale(1.16) rotate(10deg); opacity: 1; }
}
@keyframes sd-sway { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
@keyframes sd-tree-sway { 0%, 100% { transform: rotate(-1.5deg); } 50% { transform: rotate(1.5deg); } }
@keyframes sd-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.5px); } }
@keyframes sd-bob-tilt {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-2.5px) rotate(2deg); }
}

@media (prefers-reduced-motion: reduce) {
  html body .sd-aurora i,
  html body .sd-flake,
  html body .sd-crystal,
  html body .sd-flying,
  html body .sd-cap-star,
  html body .sd-cap-holly-l,
  html body .sd-cap-tree,
  html body .sd-cap-gift,
  html body .sd-cap-flying,
  html body [data-message-bubble]::before,
  html body [data-message-bubble]::after,
  html body button[class*="_newSession"] { animation: none !important; transition: none !important; }
  html body button[class*="_newSession"]:hover { transform: none; }
}
`;

    /* ------------------------------------------------------------------ */
    /* Components                                                          */
    /* ------------------------------------------------------------------ */

    const flakeStyle = (f) => ({
      '--x': f.x, '--s': f.s + 'px', '--o': f.o, '--d': f.d + 's', '--delay': f.delay + 's', '--drift': f.drift + 'px',
    });

    function SnowdownSky() {
      return h('div', { className: 'sd-sky', 'aria-hidden': 'true' },
        h('svg', { className: 'sd-sprite', width: 0, height: 0, style: { position: 'absolute', width: 0, height: 0, overflow: 'hidden' }, dangerouslySetInnerHTML: { __html: SPRITE_HTML } }),
        h('div', { className: 'sd-aurora' }, h('i'), h('i'), h('i')),
        h('div', { className: 'sd-snow' },
          FLAKES.map((f, i) => h('svg', { key: i, className: 'sd-flake', viewBox: '0 0 24 24', style: flakeStyle(f) },
            h('use', { href: '#sd-i-snow' })))),
        h('div', { className: 'sd-crystal sd-crystal-a' }, icon('flake-mark')),
        h('div', { className: 'sd-crystal sd-crystal-b' }, icon('flake-mark')),
        h('div', { className: 'sd-flying' }, icon('xmas-flying')),
      );
    }

    function SnowdownComposerCap() {
      return h('div', { className: 'sd-comp', 'aria-hidden': 'true' },
        h('svg', { className: 'sd-cap-snow', viewBox: '0 0 640 34', preserveAspectRatio: 'none' },
          h('defs', null,
            h('linearGradient', { id: 'sd-capfill', x1: 0, y1: 0, x2: 0, y2: 1 },
              h('stop', { offset: 0, stopColor: 'var(--sd-cap-top)' }),
              h('stop', { offset: 1, stopColor: 'var(--sd-cap-bottom)' }))),
          h('path', { d: CAP_COMPOSER_PATH, fill: 'url(#sd-capfill)', stroke: 'var(--sd-cap-edge)', strokeWidth: 1 }),
        ),
        icon('xmas-holly', 'sd-cap-holly sd-cap-holly-l'),
        icon('xmas-holly', 'sd-cap-holly sd-cap-holly-r'),
        icon('xmas-tree', 'sd-cap-tree'),
        icon('xmas-star', 'sd-cap-star'),
        icon('xmas-gift', 'sd-cap-gift'),
        icon('xmas-flying', 'sd-cap-flying'),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-snowdown-theme', '');
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => { style.remove(); };
        });
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'snowdown-sky', order: 60,
        }, SnowdownSky));
        ctx.slots.inject('conversation.input.overlay', () => ctx.slots.register({
          name: 'conversation.input.overlay', id: 'snowdown-composer-cap', order: 60,
        }, SnowdownComposerCap));
      },
    };
  },
});
