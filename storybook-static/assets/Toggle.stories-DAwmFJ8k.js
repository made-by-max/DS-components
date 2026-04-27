import{r as j,a as U}from"./iframe-DJgJ_qPF.js";import{P as $,c as q}from"./index-LCbAKtkI.js";import{u as Z}from"./index-Do9uknO7.js";import{j as w}from"./jsx-runtime-Cva-BzaY.js";import"./preload-helper-C1FmrZbK.js";import"./index-M62lxI9e.js";import"./index-CyP8b9Ce.js";var h="Toggle",k=j.forwardRef((e,i)=>{const{pressed:d,defaultPressed:c,onPressedChange:m,...g}=e,[r,p]=Z({prop:d,onChange:m,defaultProp:c??!1,caller:h});return w.jsx($.button,{type:"button","aria-pressed":r,"data-state":r?"on":"off","data-disabled":e.disabled?"":void 0,...g,ref:i,onClick:q(e.onClick,()=>{e.disabled||p(!r)})})});k.displayName=h;var H=k;const M="_toggle_uynnl_1",O="_primary_uynnl_46",D="_sm_uynnl_53",F="_md_uynnl_58",G="_lg_uynnl_62",u={toggle:M,default:"_default_uynnl_42",primary:O,sm:D,md:F,lg:G};function a({pressed:e,defaultPressed:i,onPressedChange:d,disabled:c,variant:m="default",size:g="md",children:r,className:p,"aria-label":N}){return U.createElement(H,{pressed:e,defaultPressed:i,onPressedChange:d,disabled:c,"aria-label":N,className:[u.toggle,u[m],u[g],p].filter(Boolean).join(" ")},r)}a.__docgenInfo={description:"",methods:[],displayName:"Toggle",props:{variant:{defaultValue:{value:"'default'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1}}};const B=["default","primary"],C=["sm","md","lg"],ee={title:"Components/Toggle",component:a,tags:["autodocs"],argTypes:{variant:{control:"select",options:B},size:{control:"select",options:C},disabled:{control:"boolean"},defaultPressed:{control:"boolean"},children:{control:"text"}},args:{children:"Bold",variant:"default",size:"md",disabled:!1,defaultPressed:!1,"aria-label":"Toggle bold"}},l={},s={args:{defaultPressed:!0,children:"Active"}},t={name:"All Variants",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px"}},B.map(e=>React.createElement(a,{key:e,variant:e,"aria-label":e},e)))},o={name:"All Sizes",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px",alignItems:"center"}},C.map(e=>React.createElement(a,{key:e,size:e,"aria-label":`size ${e}`},"Size ",e)))},n={name:"Icon Toggle",render:()=>React.createElement("div",{style:{display:"flex",gap:"4px"}},React.createElement(a,{"aria-label":"Bold",size:"sm"},React.createElement("strong",null,"B")),React.createElement(a,{"aria-label":"Italic",size:"sm"},React.createElement("em",null,"I")),React.createElement(a,{"aria-label":"Underline",size:"sm"},React.createElement("u",null,"U")))};var f,y,v;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:"{}",...(v=(y=l.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var b,T,_;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    defaultPressed: true,
    children: 'Active'
  }
}`,...(_=(T=s.parameters)==null?void 0:T.docs)==null?void 0:_.source}}};var x,z,E;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: '8px'
  }}>
      {VARIANTS.map(v => <Toggle key={v} variant={v} aria-label={v}>{v}</Toggle>)}
    </div>
}`,...(E=(z=t.parameters)==null?void 0:z.docs)==null?void 0:E.source}}};var S,R,P;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  }}>
      {SIZES.map(s => <Toggle key={s} size={s} aria-label={\`size \${s}\`}>Size {s}</Toggle>)}
    </div>
}`,...(P=(R=o.parameters)==null?void 0:R.docs)==null?void 0:P.source}}};var A,I,V;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(V=(I=n.parameters)==null?void 0:I.docs)==null?void 0:V.source}}};const ae=["Playground","Pressed","AllVariants","AllSizes","IconToggle"];export{o as AllSizes,t as AllVariants,n as IconToggle,l as Playground,s as Pressed,ae as __namedExportsOrder,ee as default};
