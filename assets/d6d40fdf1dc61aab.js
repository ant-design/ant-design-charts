import{ba as B,g as G,n as u}from"./chunk-KBZ3QM3T.js";import"./chunk-QC273G4W.js";import{d as S,e as P}from"./chunk-FMSHY4YA.js";import{a as z}from"./chunk-X67BLHKS.js";import{f as D}from"./chunk-VUJKWCT3.js";var M={"react/jsx-runtime":B(),"@ant-design/charts":{FlowGraph:u},lodash:G(),react:z(),"react-dom/client":(P(),D(S))},E=h=>h.execute(M,(i,f,$,x)=>{"use strict";var g=Object.create?(function(t,r,n,e){e===void 0&&(e=n);var a=Object.getOwnPropertyDescriptor(r,n);(!a||("get"in a?!r.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return r[n]}}),Object.defineProperty(t,e,a)}):(function(t,r,n,e){e===void 0&&(e=n),t[e]=r[n]}),m=Object.create?(function(t,r){Object.defineProperty(t,"default",{enumerable:!0,value:r})}):function(t,r){t.default=r},b=(function(){var t=function(r){return t=Object.getOwnPropertyNames||function(n){var e=[];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[e.length]=a);return e},t(r)};return function(r){if(r&&r.__esModule)return r;var n={};if(r!=null)for(var e=t(r),a=0;a<e.length;a++)e[a]!=="default"&&g(n,r,e[a]);return m(n,r),n}})(),j=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(f,"__esModule",{value:!0});let s=i("react/jsx-runtime"),_=i("@ant-design/charts"),v=j(i("insert-css")),y=i("lodash"),d=b(i("react")),w=i("react-dom/client");(0,v.default)(`
  .step-card-wrapper {
    height: 58px;
    width: 120px;
    background: #ecf2fe;
    border-radius: 4px;
    box-sizing: border-box;
    padding: 6px 12px;
    font-size: 10px;
    font-weight: 500;
    color: #252525;
    display: flex;
    flex-direction: column;
    justify-content: center;

    .elapsed-time {
      margin-top: 8px;

      .elapsed-time-title {
        color: #aaa;
        font-size: 8px;
      }
    }
  }

  .step-group-card-wrapper {
    width: inherit;
    height: inherit;
    border-radius: 4px;
    box-sizing: border-box;
    border: 1px solid #eee;

    .header {
      height: 32px;
      line-height: 32px;
      background-color: #3875f7;
      color: #fff;
      border-radius: 4px 4px 0 0;
      display: flex;
      font-size: 10px;
      padding: 0 12px;
      gap: 2px;

      .header-content {
        flex: 1;
        display: flex;
        justify-content: space-between;

        .elapsed-time {
          display: flex;
          gap: 2px;
          font-size: 9px;

          &-title {
            color: #acc7fb;
          }
        }
      }

      .header-extra {
        cursor: pointer;
        width: fit-content;
        color: #acc7fb;
      }
    }

    .header-collapsed {
      border-radius: 4px;
    }

    .step-card-group {
      display: flex;
      gap: 8px;
      flex-direction: column;
      align-items: center;
      padding: 16px 0;
    }
  }
`);let p=({name:t,elapsed_time:r})=>(0,s.jsxs)("div",{className:"step-card-wrapper",children:[(0,s.jsx)("div",{className:"name",children:t}),r&&(0,s.jsxs)("div",{className:"elapsed-time",children:[(0,s.jsx)("div",{className:"elapsed-time-title",children:"80\u5206\u4F4D\u8017\u65F6"}),(0,s.jsx)("div",{className:"elapsed-time-value",children:r})]})]}),N=t=>{let{name:r,elapsed_time:n,children:e,isCollapsed:a,toggleCollapse:l}=t;return(0,s.jsxs)("div",{className:"step-group-card-wrapper",$isCollapsed:a,children:[(0,s.jsxs)("div",{className:`header ${a?"header-collapsed":""}`,children:[(0,s.jsxs)("div",{className:"header-content",children:[(0,s.jsx)("div",{className:"name",children:r}),n&&(0,s.jsxs)("div",{className:"elapsed-time",children:[(0,s.jsx)("div",{className:"elapsed-time-title",children:"80\u5206\u4F4D\u8017\u65F6"}),(0,s.jsx)("div",{className:"elapsed-time-value",children:n})]})]}),(0,s.jsx)("div",{className:"header-extra",onClick:l,children:a?"\u5C55\u5F00":"\u6536\u8D77"})]}),!a&&(0,s.jsx)("div",{className:"step-card-group",children:e?.map((F,C)=>(0,s.jsx)(p,{...F},C))})]})};function c(t){return(0,y.isBoolean)(t.style?.collapsed)?t.style?.collapsed:t.data.status==="finished"}function o(t){return!t.data.children}let O=()=>{let[t,r]=(0,d.useState)(void 0);(0,d.useEffect)(()=>{fetch("https://assets.antv.antgroup.com/antd-charts/product-activation.json").then(e=>e.json()).then(r)},[]);let n={autoFit:"view",data:t,node:{style:{component:function(e){if(o(e))return(0,s.jsx)(p,{...e.data});let a=async()=>{let l=this;l.updateNodeData([{id:e.id,style:{collapsed:!c(e)}}]),await l.render()};return(0,s.jsx)(N,{...e.data,isCollapsed:c(e),toggleCollapse:a})},size:e=>o(e)?[120,58]:[200,c(e)?32:56+(58+8)*(e.data?.children?.length||0)]}},edge:{style:{lineWidth:1,labelBackground:!0,labelBackgroundOpacity:1,labelFill:"#aaa",labelFontSize:8,labelFontWeight:500,labelText:e=>e.data?.elapsed_time?`80\u5206\u4F4D\u8017\u65F6
${e.data.elapsed_time}`:""}},layout:{type:"dagre",nodeSize:e=>o(e)?160:400,animation:!1}};return(0,s.jsx)(_.FlowGraph,{...n})};(0,w.createRoot)(x.getElementById("container")).render((0,s.jsx)(O,{}))},!1);export{E as default};
