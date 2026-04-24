import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{R as V,r as N}from"./index-Bc2G9s8g.js";const z="_wrapper_ysf30_1",R="_icon_ysf30_8",E="_input_ysf30_18",d={wrapper:z,icon:R,input:E},r=V.forwardRef(({value:a,defaultValue:n,onChange:i,placeholder:p="Search bookmarks...",disabled:D,className:T,id:W},q)=>e.jsxs("div",{className:[d.wrapper,T].filter(Boolean).join(" "),children:[e.jsx("span",{className:d.icon,"aria-hidden":"true",children:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[e.jsx("circle",{cx:"7",cy:"7",r:"5",stroke:"currentColor",strokeWidth:"1.5"}),e.jsx("path",{d:"M11 11l3 3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),e.jsx("input",{ref:q,id:W,type:"search",className:d.input,value:a,defaultValue:n,onChange:C=>i==null?void 0:i(C.target.value),placeholder:p,disabled:D,"aria-label":p})]}));r.displayName="SearchBox";r.__docgenInfo={description:"",methods:[],displayName:"SearchBox",props:{value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Search bookmarks...'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""},id:{required:!1,tsType:{name:"string"},description:""}}};const I={title:"Components/SearchBox",component:r,tags:["autodocs"],argTypes:{placeholder:{control:"text"},disabled:{control:"boolean"}},args:{placeholder:"Search bookmarks...",disabled:!1}},s={},o={render:()=>{const[a,n]=N.useState("");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px",maxWidth:360},children:[e.jsx(r,{value:a,onChange:n,placeholder:"Search bookmarks..."}),a&&e.jsxs("p",{style:{margin:0,fontSize:"12px",color:"#666"},children:['Query: "',a,'"']})]})}},t={args:{placeholder:"Search components..."}},c={args:{disabled:!0,defaultValue:"cannot search"}},l={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px",maxWidth:480},children:[e.jsx(r,{placeholder:"Search bookmarks..."}),e.jsx("div",{style:{maxWidth:280},children:e.jsx(r,{placeholder:"Search bookmarks..."})})]})};var u,m,h;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(h=(m=s.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var x,f,g;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState('');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      maxWidth: 360
    }}>
        <SearchBox value={value} onChange={setValue} placeholder="Search bookmarks..." />
        {value && <p style={{
        margin: 0,
        fontSize: '12px',
        color: '#666'
      }}>Query: "{value}"</p>}
      </div>;
  }
}`,...(g=(f=o.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var y,S,v;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search components...'
  }
}`,...(v=(S=t.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var k,b,j;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'cannot search'
  }
}`,...(j=(b=c.parameters)==null?void 0:b.docs)==null?void 0:j.source}}};var _,B,w;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxWidth: 480
  }}>
      <SearchBox placeholder="Search bookmarks..." />
      <div style={{
      maxWidth: 280
    }}>
        <SearchBox placeholder="Search bookmarks..." />
      </div>
    </div>
}`,...(w=(B=l.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};const L=["Default","Controlled","CustomPlaceholder","Disabled","Sizes"];export{o as Controlled,t as CustomPlaceholder,s as Default,c as Disabled,l as Sizes,L as __namedExportsOrder,I as default};
