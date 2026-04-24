import{j as s}from"./jsx-runtime-DFAAy_2V.js";import{r as _}from"./index-Bc2G9s8g.js";const W="_tag_hppms_1",A="_clickable_hppms_18",R="_dismiss_hppms_31",m={tag:W,clickable:A,dismiss:R};function n({children:t,dismissible:i,onDismiss:a,onClick:e,className:d,...w}){const D=r=>{e&&(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),r.currentTarget.click())};return s.jsxs("span",{className:[m.tag,e?m.clickable:"",d].filter(Boolean).join(" "),onClick:e,onKeyDown:D,role:e?"button":void 0,tabIndex:e?0:void 0,...w,children:[t,i&&s.jsx("button",{type:"button",className:m.dismiss,onClick:r=>{r.stopPropagation(),a==null||a()},"aria-label":"Remove",children:s.jsx("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none","aria-hidden":"true",children:s.jsx("path",{d:"M1 1l8 8M9 1L1 9",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})})})]})}n.__docgenInfo={description:"",methods:[],displayName:"Tag",props:{dismissible:{required:!1,tsType:{name:"boolean"},description:""},onDismiss:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const I={title:"Components/Tag",component:n,tags:["autodocs"],argTypes:{dismissible:{control:"boolean"},children:{control:"text"}},args:{children:"Design System",dismissible:!1}},o={},l={render:()=>{const[t,i]=_.useState(["React","TypeScript","Design System","Radix UI","CSS Modules"]);return s.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:t.map(a=>s.jsx(n,{dismissible:!0,onDismiss:()=>i(e=>e.filter(d=>d!==a)),children:a},a))})}},c={render:()=>{const[t,i]=_.useState(null),a=["All","Articles","Videos","Tutorials","Tools"];return s.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:a.map(e=>s.jsx(n,{onClick:()=>i(e),style:{opacity:t&&t!==e?.5:1},children:e},e))})}},p={render:()=>s.jsx("div",{style:{display:"flex",gap:"6px",flexWrap:"wrap",maxWidth:400},children:["react","typescript","css-modules","vite","storybook","radix-ui","design-tokens"].map(t=>s.jsx(n,{children:t},t))})};var u,g,x;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(x=(g=o.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var y,f,v;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => {
    const [tags, setTags] = useState(['React', 'TypeScript', 'Design System', 'Radix UI', 'CSS Modules']);
    return <div style={{
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    }}>
        {tags.map(tag => <Tag key={tag} dismissible onDismiss={() => setTags(t => t.filter(x => x !== tag))}>
            {tag}
          </Tag>)}
      </div>;
  }
}`,...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var h,b,T;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => {
    const [active, setActive] = useState<string | null>(null);
    const tags = ['All', 'Articles', 'Videos', 'Tutorials', 'Tools'];
    return <div style={{
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    }}>
        {tags.map(tag => <Tag key={tag} onClick={() => setActive(tag)} style={{
        opacity: active && active !== tag ? 0.5 : 1
      }}>
            {tag}
          </Tag>)}
      </div>;
  }
}`,...(T=(b=c.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};var k,S,j;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap',
    maxWidth: 400
  }}>
      {['react', 'typescript', 'css-modules', 'vite', 'storybook', 'radix-ui', 'design-tokens'].map(tag => <Tag key={tag}>{tag}</Tag>)}
    </div>
}`,...(j=(S=p.parameters)==null?void 0:S.docs)==null?void 0:j.source}}};const M=["Default","Dismissible","Clickable","Group"];export{c as Clickable,o as Default,l as Dismissible,p as Group,M as __namedExportsOrder,I as default};
