import{R as a}from"./iframe-BEespNAn.js";import{B as n}from"./Button-DM1YWLnB.js";import"./preload-helper-C1FmrZbK.js";import"./index-BW-5P_B-.js";import"./jsx-runtime-BxAz-sVT.js";const o=["primary","danger","default","default-outline","primary-outline","link","ghost"],m=["sm","md","lg"],T={title:"Components/Button",component:n,tags:["autodocs"],argTypes:{variant:{control:"select",options:o},size:{control:"select",options:m},disabled:{control:"boolean"},children:{control:"text"}},args:{children:"Button",variant:"primary",size:"md",disabled:!1}},t={},r={name:"All Variants",render:()=>a.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"}},o.map(e=>a.createElement(n,{key:e,variant:e},e)))},s={name:"All Sizes",render:()=>a.createElement("div",{style:{display:"flex",gap:"8px",alignItems:"center"}},m.map(e=>a.createElement(n,{key:e,size:e},"Size ",e)))},l={name:"Disabled",render:()=>a.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"}},o.map(e=>a.createElement(n,{key:e,variant:e,disabled:!0},e)))},i={name:"All Combinations",render:()=>a.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"12px"}},o.map(e=>a.createElement("div",{key:e,style:{display:"flex",gap:"8px",alignItems:"center"}},m.map(p=>a.createElement(n,{key:p,variant:e,size:p},e," / ",p)))))};var d,c,u;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(u=(c=t.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var y,g,x;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {VARIANTS.map(v => <Button key={v} variant={v}>{v}</Button>)}
    </div>
}`,...(x=(g=r.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var v,S,f;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  }}>
      {SIZES.map(s => <Button key={s} size={s}>Size {s}</Button>)}
    </div>
}`,...(f=(S=s.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var A,b,z;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }}>
      {VARIANTS.map(v => <Button key={v} variant={v} disabled>{v}</Button>)}
    </div>
}`,...(z=(b=l.parameters)==null?void 0:b.docs)==null?void 0:z.source}}};var E,I,B;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'All Combinations',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  }}>
      {VARIANTS.map(variant => <div key={variant} style={{
      display: 'flex',
      gap: '8px',
      alignItems: 'center'
    }}>
          {SIZES.map(size => <Button key={size} variant={variant} size={size}>
              {variant} / {size}
            </Button>)}
        </div>)}
    </div>
}`,...(B=(I=i.parameters)==null?void 0:I.docs)==null?void 0:B.source}}};const w=["Playground","AllVariants","AllSizes","DisabledState","AllCombinations"];export{i as AllCombinations,s as AllSizes,r as AllVariants,l as DisabledState,t as Playground,w as __namedExportsOrder,T as default};
