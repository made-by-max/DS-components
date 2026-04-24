import{j as a}from"./jsx-runtime-DFAAy_2V.js";import{B as n}from"./Button-CHmkeJKe.js";import"./index-Bc2G9s8g.js";import"./index-g0ARl7yI.js";const o=["primary","secondary","danger","default","default-outline","primary-outline","link","ghost"],p=["sm","md","lg"],C={title:"Components/Button",component:n,tags:["autodocs"],argTypes:{variant:{control:"select",options:o},size:{control:"select",options:p},disabled:{control:"boolean"},children:{control:"text"}},args:{children:"Button",variant:"primary",size:"md",disabled:!1}},r={},s={name:"All Variants",render:()=>a.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"},children:o.map(e=>a.jsx(n,{variant:e,children:e},e))})},t={name:"All Sizes",render:()=>a.jsx("div",{style:{display:"flex",gap:"8px",alignItems:"center"},children:p.map(e=>a.jsxs(n,{size:e,children:["Size ",e]},e))})},i={name:"Disabled",render:()=>a.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:o.map(e=>a.jsx(n,{variant:e,disabled:!0,children:e},e))})},l={name:"All Combinations",render:()=>a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:o.map(e=>a.jsx("div",{style:{display:"flex",gap:"8px",alignItems:"center"},children:p.map(d=>a.jsxs(n,{variant:e,size:d,children:[e," / ",d]},d))},e))})};var c,m,x;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(x=(m=r.parameters)==null?void 0:m.docs)==null?void 0:x.source}}};var u,y,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {VARIANTS.map(v => <Button key={v} variant={v}>{v}</Button>)}
    </div>
}`,...(g=(y=s.parameters)==null?void 0:y.docs)==null?void 0:g.source}}};var v,S,f;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  }}>
      {SIZES.map(s => <Button key={s} size={s}>Size {s}</Button>)}
    </div>
}`,...(f=(S=t.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var A,b,z;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Disabled',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }}>
      {VARIANTS.map(v => <Button key={v} variant={v} disabled>{v}</Button>)}
    </div>
}`,...(z=(b=i.parameters)==null?void 0:b.docs)==null?void 0:z.source}}};var I,h,B;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(B=(h=l.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};const E=["Playground","AllVariants","AllSizes","DisabledState","AllCombinations"];export{l as AllCombinations,t as AllSizes,s as AllVariants,i as DisabledState,r as Playground,E as __namedExportsOrder,C as default};
