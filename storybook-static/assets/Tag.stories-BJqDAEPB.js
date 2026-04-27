import{R as e,r as D}from"./iframe-BEespNAn.js";import"./preload-helper-C1FmrZbK.js";const w="_tag_10f7g_1",R="_clickable_10f7g_18",V="_dismiss_10f7g_32",m={tag:w,clickable:R,dismiss:V};function a({children:s,dismissible:d,onDismiss:t,onClick:r,className:p,..._}){const h=n=>{r&&(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),n.currentTarget.click())};return e.createElement("span",{className:[m.tag,r?m.clickable:"",p].filter(Boolean).join(" "),onClick:r,onKeyDown:h,role:r?"button":void 0,tabIndex:r?0:void 0,..._},s,d&&e.createElement("button",{type:"button",className:m.dismiss,onClick:n=>{n.stopPropagation(),t==null||t()},"aria-label":"Remove"},e.createElement("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none","aria-hidden":"true"},e.createElement("path",{d:"M1 1l8 8M9 1L1 9",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}))))}a.__docgenInfo={description:"",methods:[],displayName:"Tag"};const B={title:"Components/Tag",component:a,tags:["autodocs"],argTypes:{dismissible:{control:"boolean"},children:{control:"text"}},args:{children:"Design system",dismissible:!1}},i={},l={render:()=>{const[s,d]=D.useState(["React","TypeScript","CSS","Design Tokens"]);return e.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"}},s.map(t=>e.createElement(a,{key:t,dismissible:!0,onDismiss:()=>d(r=>r.filter(p=>p!==t))},t)))}},o={name:"Clickable",render:()=>e.createElement("div",{style:{display:"flex",gap:"8px"}},["React","Vue","Svelte"].map(s=>e.createElement(a,{key:s,onClick:()=>alert(`Clicked: ${s}`)},s)))},c={name:"All Variants",render:()=>e.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"}},e.createElement(a,null,"Static"),e.createElement(a,{onClick:()=>{}},"Clickable"),e.createElement(a,{dismissible:!0,onDismiss:()=>{}},"Dismissible"),e.createElement(a,{dismissible:!0,onClick:()=>{}},"Both"))};var g,u,y;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(y=(u=i.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var b,k,f;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => {
    const [tags, setTags] = useState(['React', 'TypeScript', 'CSS', 'Design Tokens']);
    return <div style={{
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    }}>
        {tags.map(t => <Tag key={t} dismissible onDismiss={() => setTags(prev => prev.filter(x => x !== t))}>
            {t}
          </Tag>)}
      </div>;
  }
}`,...(f=(k=l.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};var x,T,v;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Clickable',
  render: () => <div style={{
    display: 'flex',
    gap: '8px'
  }}>
      {['React', 'Vue', 'Svelte'].map(t => <Tag key={t} onClick={() => alert(\`Clicked: \${t}\`)}>{t}</Tag>)}
    </div>
}`,...(v=(T=o.parameters)==null?void 0:T.docs)==null?void 0:v.source}}};var E,S,C;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }}>
      <Tag>Static</Tag>
      <Tag onClick={() => {}}>Clickable</Tag>
      <Tag dismissible onDismiss={() => {}}>Dismissible</Tag>
      <Tag dismissible onClick={() => {}}>Both</Tag>
    </div>
}`,...(C=(S=c.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};const N=["Playground","Dismissible","Clickable","AllVariants"];export{c as AllVariants,o as Clickable,l as Dismissible,i as Playground,N as __namedExportsOrder,B as default};
