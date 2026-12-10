import{ba as F,z as m}from"./chunk-7WZ2WUP6.js";import"./chunk-QC273G4W.js";import{d as k,e as D}from"./chunk-FMSHY4YA.js";import{a as b}from"./chunk-X67BLHKS.js";import{f as S}from"./chunk-VUJKWCT3.js";var M={"react/jsx-runtime":F(),"@ant-design/charts":{Column:m},react:b(),"react-dom/client":(D(),S(k))},R=y=>y.execute(M,(s,x,w,i)=>{"use strict";var _=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(x,"__esModule",{value:!0});let p=s("react/jsx-runtime"),h=s("@ant-design/charts"),B=_(s("react")),j=s("react-dom/client"),C=[{genre:"Sports",sold:275},{genre:"Strategy",sold:115},{genre:"Action",sold:120},{genre:"Shooter",sold:350},{genre:"Other",sold:150}];function v(e){let r=e.getContainer(),a=i.createElement("div");a.style.display="flex",r.insertBefore(a,r.childNodes[0]);let{color:u}=e.getScale(),{domain:c}=u.getOptions(),d=c.map(t=>{let n=i.createElement("div"),o=u.map(t);return n.style.marginLeft="1em",n.innerHTML=`
      <span style="
        background-color:${o};
        display:inline-block;
        width:10px;
        height:10px;"
      ></span>
      <span>${t}</span>
      `,n});d.forEach(t=>a.append(t));let l=[...c],f=e.options();for(let t=0;t<d.length;t++){let n=d[t],o=c[t];n.style.cursor="pointer",n.onclick=()=>{let g=l.indexOf(o);g!==-1?(l.splice(g,1),n.style.opacity=.5):(l.push(o),n.style.opacity=1),O(l)}}function O(t){let{transform:n=[]}=f,o=[{type:"filter",color:{value:t}},...n];e.options({...f,transform:o,scale:{color:{domain:c}}}),e.render()}}let E=()=>{let e={data:C,xField:"genre",yField:"sold",legend:!1,colorField:"genre",onReady:({chart:r})=>{v(r)}};return(0,p.jsx)(h.Column,{...e})};(0,j.createRoot)(i.getElementById("container")).render((0,p.jsx)(E,{}))},!1);export{R as default};
