import{a as n,r as h}from"./iframe-DJgJ_qPF.js";import"./preload-helper-C1FmrZbK.js";const D="_tag_10f7g_1",w="_clickable_10f7g_18",V="_dismiss_10f7g_32",m={tag:D,clickable:w,dismiss:V};function e({children:a,dismissible:d,onDismiss:t,onClick:s,className:p,...R}){const _=r=>{s&&(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),r.currentTarget.click())};return n.createElement("span",{className:[m.tag,s?m.clickable:"",p].filter(Boolean).join(" "),onClick:s,onKeyDown:_,role:s?"button":void 0,tabIndex:s?0:void 0,...R},a,d&&n.createElement("button",{type:"button",className:m.dismiss,onClick:r=>{r.stopPropagation(),t==null||t()},"aria-label":"Remove"},n.createElement("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none","aria-hidden":"true"},n.createElement("path",{d:"M1 1l8 8M9 1L1 9",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}))))}e.__docgenInfo={description:"",methods:[],displayName:"Tag"};const B={title:"Components/Tag",component:e,tags:["autodocs"],argTypes:{dismissible:{control:"boolean"},children:{control:"text"}},args:{children:"Design system",dismissible:!1}},i={},l={render:()=>{const[a,d]=h.useState(["React","TypeScript","CSS","Design Tokens"]);return React.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"}},a.map(t=>React.createElement(e,{key:t,dismissible:!0,onDismiss:()=>d(s=>s.filter(p=>p!==t))},t)))}},c={name:"Clickable",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px"}},["React","Vue","Svelte"].map(a=>React.createElement(e,{key:a,onClick:()=>alert(`Clicked: ${a}`)},a)))},o={name:"All Variants",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"}},React.createElement(e,null,"Static"),React.createElement(e,{onClick:()=>{}},"Clickable"),React.createElement(e,{dismissible:!0,onDismiss:()=>{}},"Dismissible"),React.createElement(e,{dismissible:!0,onClick:()=>{}},"Both"))};var g,u,y;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(y=(u=i.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var b,k,f;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(f=(k=l.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};var x,T,v;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Clickable',
  render: () => <div style={{
    display: 'flex',
    gap: '8px'
  }}>
      {['React', 'Vue', 'Svelte'].map(t => <Tag key={t} onClick={() => alert(\`Clicked: \${t}\`)}>{t}</Tag>)}
    </div>
}`,...(v=(T=c.parameters)==null?void 0:T.docs)==null?void 0:v.source}}};var E,S,C;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(C=(S=o.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};const N=["Playground","Dismissible","Clickable","AllVariants"];export{o as AllVariants,c as Clickable,l as Dismissible,i as Playground,N as __namedExportsOrder,B as default};
