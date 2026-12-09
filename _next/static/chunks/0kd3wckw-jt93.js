(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,44416,a=>{let b=String(a.i(30197).default.properties.opencliVersion.enum[0]);a.s(["f",0,b])},22007,a=>{var b=a.i(18050),c=a.i(22016),d=a.i(36852),e=a.i(60195);function f(){let{locale:a,setLocale:d}=(0,e.W)();return(0,b.jsx)("footer",{className:"site-footer","aria-label":"Language selector",children:(0,b.jsxs)("div",{className:"site-footer-inner",children:[(0,b.jsx)(c.default,{className:"footer-brand",href:"/",children:"OpenCLI"}),(0,b.jsx)("span",{className:"footer-sep","aria-hidden":"true",children:"|"}),(0,b.jsx)("button",{type:"button",className:`footer-locale${"en"===a?" active":""}`,onClick:()=>d("en"),children:"en"}),(0,b.jsx)("span",{className:"footer-sep","aria-hidden":"true",children:"|"}),(0,b.jsx)("button",{type:"button",className:`footer-locale${"zh-CN"===a?" active":""}`,onClick:()=>d("zh-CN"),children:"简体中文"})]})})}var g=a.i(44416);let h=`opencliVersion: ${g.f}

info:
  title: Pleasantries CLI
  summary: A fun CLI to greet the caller
  version: 1.0.0
  binary: greet

commands:
  greet <arguments> [flags]:
    summary: "Say hello"
    args:
      - name: "name"
        required: true
        type: "string"
    flags:
      - name: "language"
        type: "string"
        default: "english"`,i=`opencliVersion: ${g.f}

info:
  title: 寒暄
  summary: 亲切的问候
  version: 1.0.0
  binary: greet

commands:
  greet <arguments> [flags]:
    summary: "问好"
    args:
      - name: "name"
        required: true
        type: "string"
    flags:
      - name: "language"
        type: "string"
        default: "chinese"`;a.s(["default",0,function(){let{t:a,locale:g}=(0,e.W)();return(0,b.jsxs)("div",{className:"landing-route",children:[(0,b.jsx)(d.f,{}),(0,b.jsxs)("main",{className:"landing-main",children:[(0,b.jsxs)("section",{className:"hero-shell",children:[(0,b.jsxs)("div",{className:"hero-copy",children:[(0,b.jsx)("h1",{className:"hero-kicker",children:a("landing.kicker")}),(0,b.jsx)("h2",{children:a("landing.title")}),(0,b.jsx)("h3",{children:a("landing.subtitle")}),(0,b.jsx)("p",{children:a("landing.description")}),(0,b.jsxs)("div",{className:"hero-actions",children:[(0,b.jsx)(c.default,{className:"button primary",href:"/editor",children:a("landing.cta.editor")}),(0,b.jsx)(c.default,{className:"button secondary",href:"/docs",children:a("landing.cta.docs")})]}),(0,b.jsxs)("div",{className:"hero-tags",children:[(0,b.jsx)("span",{children:a("landing.tag.contract")}),(0,b.jsx)("span",{children:a("landing.tag.framework")}),(0,b.jsx)("span",{children:a("landing.tag.agent")})]})]}),(0,b.jsxs)("section",{className:"terminal-shot","aria-label":a("landing.terminalAria"),children:[(0,b.jsxs)("div",{className:"terminal-titlebar",children:[(0,b.jsx)("span",{}),(0,b.jsx)("span",{}),(0,b.jsx)("span",{})]}),(0,b.jsx)("div",{className:"terminal-body",children:(0,b.jsx)("pre",{children:(0,b.jsx)("code",{children:("zh-CN"===g?i:h).split("\n").map((a,c)=>(function(a,c){if(""===a.trim())return(0,b.jsx)("span",{children:"\n"},c);let d=a.match(/^(\s*)/),e=d?d[1]:"",f=a.slice(e.length);if(f.startsWith("#"))return(0,b.jsxs)("span",{children:[e,(0,b.jsx)("span",{className:"yaml-comment",children:f}),"\n"]},c);let g=null;f.startsWith("- ")&&(g=(0,b.jsx)("span",{className:"yaml-bullet",children:"- "}),f=f.slice(2));let h=f.match(/^([^:]+)(:)(\s*)(.*)$/);if(h){let[,a,d,f,i]=h;return(0,b.jsxs)("span",{children:[e,g,(0,b.jsx)("span",{className:"yaml-key",children:a}),(0,b.jsx)("span",{className:"yaml-punct",children:d}),f,i?i.startsWith('"')||i.startsWith("'")?(0,b.jsx)("span",{className:"yaml-string",children:i}):"true"===i||"false"===i?(0,b.jsx)("span",{className:"yaml-bool",children:i}):(0,b.jsx)("span",{className:"yaml-value",children:i}):null,"\n"]},c)}return(0,b.jsxs)("span",{children:[a,"\n"]},c)})(a,c))})})})]})]}),(0,b.jsxs)("section",{className:"benefits",children:[(0,b.jsxs)("article",{children:[(0,b.jsx)("h2",{children:a("landing.benefit.contract.title")}),(0,b.jsx)("p",{children:a("landing.benefit.contract.copy")})]}),(0,b.jsxs)("article",{children:[(0,b.jsx)("h2",{children:a("landing.benefit.scaling.title")}),(0,b.jsx)("p",{children:a("landing.benefit.scaling.copy")})]}),(0,b.jsxs)("article",{children:[(0,b.jsx)("h2",{children:a("landing.benefit.agent.title")}),(0,b.jsx)("p",{children:a("landing.benefit.agent.copy")})]})]})]}),(0,b.jsx)(f,{})]})}],22007)}]);})()