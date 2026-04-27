import{r as U,R as a}from"./iframe-BEespNAn.js";import{P as $,c as q}from"./index-yLn4Wyyg.js";import{u as Z}from"./index-xmHB60ZI.js";import{j as w}from"./jsx-runtime-BxAz-sVT.js";import"./preload-helper-C1FmrZbK.js";import"./index-D9z2z7v2.js";import"./index-BW-5P_B-.js";var k="Toggle",B=U.forwardRef((e,d)=>{const{pressed:c,defaultPressed:m,onPressedChange:g,...p}=e,[l,u]=Z({prop:c,onChange:g,defaultProp:m??!1,caller:k});return w.jsx($.button,{type:"button","aria-pressed":l,"data-state":l?"on":"off","data-disabled":e.disabled?"":void 0,...p,ref:d,onClick:q(e.onClick,()=>{e.disabled||u(!l)})})});B.displayName=k;var H=B;const M="_toggle_uynnl_1",O="_primary_uynnl_46",D="_sm_uynnl_53",F="_md_uynnl_58",G="_lg_uynnl_62",f={toggle:M,default:"_default_uynnl_42",primary:O,sm:D,md:F,lg:G};function r({pressed:e,defaultPressed:d,onPressedChange:c,disabled:m,variant:g="default",size:p="md",children:l,className:u,"aria-label":j}){return a.createElement(H,{pressed:e,defaultPressed:d,onPressedChange:c,disabled:m,"aria-label":j,className:[f.toggle,f[g],f[p],u].filter(Boolean).join(" ")},l)}r.__docgenInfo={description:"",methods:[],displayName:"Toggle",props:{variant:{defaultValue:{value:"'default'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1}}};const C=["default","primary"],N=["sm","md","lg"],ee={title:"Components/Toggle",component:r,tags:["autodocs"],argTypes:{variant:{control:"select",options:C},size:{control:"select",options:N},disabled:{control:"boolean"},defaultPressed:{control:"boolean"},children:{control:"text"}},args:{children:"Bold",variant:"default",size:"md",disabled:!1,defaultPressed:!1,"aria-label":"Toggle bold"}},s={},t={args:{defaultPressed:!0,children:"Active"}},o={name:"All Variants",render:()=>a.createElement("div",{style:{display:"flex",gap:"8px"}},C.map(e=>a.createElement(r,{key:e,variant:e,"aria-label":e},e)))},n={name:"All Sizes",render:()=>a.createElement("div",{style:{display:"flex",gap:"8px",alignItems:"center"}},N.map(e=>a.createElement(r,{key:e,size:e,"aria-label":`size ${e}`},"Size ",e)))},i={name:"Icon Toggle",render:()=>a.createElement("div",{style:{display:"flex",gap:"4px"}},a.createElement(r,{"aria-label":"Bold",size:"sm"},a.createElement("strong",null,"B")),a.createElement(r,{"aria-label":"Italic",size:"sm"},a.createElement("em",null,"I")),a.createElement(r,{"aria-label":"Underline",size:"sm"},a.createElement("u",null,"U")))};var y,v,b;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:"{}",...(b=(v=s.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var T,_,x;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    defaultPressed: true,
    children: 'Active'
  }
}`,...(x=(_=t.parameters)==null?void 0:_.docs)==null?void 0:x.source}}};var z,E,S;o.parameters={...o.parameters,docs:{...(z=o.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: '8px'
  }}>
      {VARIANTS.map(v => <Toggle key={v} variant={v} aria-label={v}>{v}</Toggle>)}
    </div>
}`,...(S=(E=o.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};var P,A,I;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  }}>
      {SIZES.map(s => <Toggle key={s} size={s} aria-label={\`size \${s}\`}>Size {s}</Toggle>)}
    </div>
}`,...(I=(A=n.parameters)==null?void 0:A.docs)==null?void 0:I.source}}};var V,h,R;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Icon Toggle',
  render: () => <div style={{
    display: 'flex',
    gap: '4px'
  }}>
      <Toggle aria-label="Bold" size="sm">
        <strong>B</strong>
      </Toggle>
      <Toggle aria-label="Italic" size="sm">
        <em>I</em>
      </Toggle>
      <Toggle aria-label="Underline" size="sm">
        <u>U</u>
      </Toggle>
    </div>
}`,...(R=(h=i.parameters)==null?void 0:h.docs)==null?void 0:R.source}}};const ae=["Playground","Pressed","AllVariants","AllSizes","IconToggle"];export{n as AllSizes,o as AllVariants,i as IconToggle,s as Playground,t as Pressed,ae as __namedExportsOrder,ee as default};
