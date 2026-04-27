import{B as a}from"./Button-BhbGtMD4.js";import"./iframe-DJgJ_qPF.js";import"./preload-helper-C1FmrZbK.js";import"./index-CyP8b9Ce.js";import"./jsx-runtime-Cva-BzaY.js";const i=["primary","danger","default","default-outline","primary-outline","link","ghost"],p=["sm","md","lg"],C={title:"Components/Button",component:a,tags:["autodocs"],argTypes:{variant:{control:"select",options:i},size:{control:"select",options:p},disabled:{control:"boolean"},children:{control:"text"}},args:{children:"Button",variant:"primary",size:"md",disabled:!1}},t={},n={name:"All Variants",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"}},i.map(e=>React.createElement(a,{key:e,variant:e},e)))},r={name:"All Sizes",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px",alignItems:"center"}},p.map(e=>React.createElement(a,{key:e,size:e},"Size ",e)))},s={name:"Disabled",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"}},i.map(e=>React.createElement(a,{key:e,variant:e,disabled:!0},e)))},l={name:"All Combinations",render:()=>React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"12px"}},i.map(e=>React.createElement("div",{key:e,style:{display:"flex",gap:"8px",alignItems:"center"}},p.map(o=>React.createElement(a,{key:o,variant:e,size:o},e," / ",o)))))};var c,m,d;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var u,y,g;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {VARIANTS.map(v => <Button key={v} variant={v}>{v}</Button>)}
    </div>
}`,...(g=(y=n.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var x,v,S;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  }}>
      {SIZES.map(s => <Button key={s} size={s}>Size {s}</Button>)}
    </div>
}`,...(S=(v=r.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var f,A,b;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }}>
      {VARIANTS.map(v => <Button key={v} variant={v} disabled>{v}</Button>)}
    </div>
}`,...(b=(A=s.parameters)==null?void 0:A.docs)==null?void 0:b.source}}};var z,E,I;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(I=(E=l.parameters)==null?void 0:E.docs)==null?void 0:I.source}}};const T=["Playground","AllVariants","AllSizes","DisabledState","AllCombinations"];export{l as AllCombinations,r as AllSizes,n as AllVariants,s as DisabledState,t as Playground,T as __namedExportsOrder,C as default};
