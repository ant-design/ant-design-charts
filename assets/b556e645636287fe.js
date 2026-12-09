import{a as S}from"./chunk-ZGI5ZIZH.js";import"./chunk-4U2JDTN4.js";import{ba as F,n as f}from"./chunk-KBZ3QM3T.js";import"./chunk-QC273G4W.js";import{d as k,e as C}from"./chunk-FMSHY4YA.js";import{a as P}from"./chunk-X67BLHKS.js";import{f as M}from"./chunk-VUJKWCT3.js";var A={"react/jsx-runtime":F(),"@ant-design/charts":{FlowGraph:f},antd:S(),react:P(),"react-dom/client":(C(),M(k))},G=u=>u.execute(A,(i,p,B,h)=>{"use strict";var g=Object.create?(function(n,t,r,e){e===void 0&&(e=r);var a=Object.getOwnPropertyDescriptor(t,r);(!a||("get"in a?!t.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return t[r]}}),Object.defineProperty(n,e,a)}):(function(n,t,r,e){e===void 0&&(e=r),n[e]=t[r]}),x=Object.create?(function(n,t){Object.defineProperty(n,"default",{enumerable:!0,value:t})}):function(n,t){n.default=t},y=(function(){var n=function(t){return n=Object.getOwnPropertyNames||function(r){var e=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[e.length]=a);return e},n(t)};return function(t){if(t&&t.__esModule)return t;var r={};if(t!=null)for(var e=n(t),a=0;a<e.length;a++)e[a]!=="default"&&g(r,t,e[a]);return x(r,t),r}})(),_=function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(p,"__esModule",{value:!0});let s=i("react/jsx-runtime"),b=i("@ant-design/charts"),m=i("antd"),v=_(i("insert-css")),d=y(i("react")),j=i("react-dom/client"),{Text:w}=m.Typography;(0,v.default)(`
  .end-node {
    width: inherit;
    height: inherit;
    box-sizing: border-box;
    border: 1px solid #f1f5fe;
    border-radius: 4px;
    display: flex;
    font-size: 12px;
  }
  .end-node-name {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .end-node-type {
    width: 40px;
    background: #f1f5fe;
    color: #808692;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .task-node {
    width: inherit;
    height: inherit;
    border-radius: 4px;
    color: #fff;
    align-content: center;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
  }

  .task-node-title {
    height: 50%;
  }

  .task-node-name {
    font-size: 12px;
    padding-left: 6px;
    color: #fff;
  }

  .task-node-delay {
    font-size: 12px;
    padding-left: 6px;
    color: #252525;
    flex: 1;
    align-content: center;
  }
  `);let N=n=>{let{data:{type:t,name:r}}=n;return(0,s.jsxs)("div",{className:"end-node",children:[(0,s.jsx)("div",{className:"end-node-type",children:t==="source"?"\u6765\u6E90":"\u7ED3\u675F"}),(0,s.jsx)("div",{className:"end-node-name",children:r})]})},O=n=>{let{data:{type:t,name:r,delay:e},isActive:a}=n,o=["#1890ff","#52c41a","#ff4d4f"],D=["rgba(24, 144, 255, 0.5)","rgba(82, 196, 26, 0.5)","rgba(255, 77, 79, 0.5)"],l=c=>t==="store"?c[0]:Number(e)<10?c[1]:c[2];return(0,s.jsxs)("div",{className:"task-node",style:{border:`1px solid ${l(a?o:D)}`},children:[(0,s.jsx)("div",{className:"task-node-title",style:{backgroundColor:l(o)},children:(0,s.jsx)(w,{className:"task-node-name",ellipsis:{tooltip:!0},children:r})}),(0,s.jsx)("div",{className:"task-node-delay",children:`delay: ${e}min`})]})},z=()=>{let[n,t]=(0,d.useState)(void 0);(0,d.useEffect)(()=>{fetch("https://assets.antv.antgroup.com/antd-charts/task-scheduling.json").then(e=>e.json()).then(t)},[]);let r={autoFit:"center",data:n,node:{style:{component:e=>{let a=e.states?.includes("active"),o=["source","target"].includes(e.data.type)?N:O;return(0,s.jsx)(o,{data:e.data,isActive:a})},size:e=>["source","target"].includes(e.data.type)?[120,40]:[194,58]}},edge:{style:{lineWidth:1},state:{active:{stroke:"#1890ff",halo:!1}}},layout:{type:"dagre",nodeSize:[194,58],nodesep:40,ranksep:80},behaviors:e=>[...e,"hover-activate-chain"]};return(0,s.jsx)(b.FlowGraph,{...r})};(0,j.createRoot)(h.getElementById("container")).render((0,s.jsx)(z,{}))},!1);export{G as default};
