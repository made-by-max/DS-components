import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{I as a}from"./Input-vvNCvY8b.js";import"./index-Bc2G9s8g.js";const V={title:"Components/Input",component:a,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","error"]},label:{control:"text"},helperText:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"}},args:{variant:"default",label:"Email address",placeholder:"you@example.com",disabled:!1}},r={},l={name:"With Helper Text",args:{label:"Username",placeholder:"john_doe",helperText:"Must be 3–20 characters, letters and numbers only."}},t={name:"Error",args:{variant:"error",label:"Email address",placeholder:"you@example.com",defaultValue:"not-an-email",helperText:"Please enter a valid email address."}},s={args:{label:"Disabled input",defaultValue:"Cannot edit",disabled:!0}},o={name:"All States",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px",maxWidth:360},children:[e.jsx(a,{label:"Default",placeholder:"Placeholder text"}),e.jsx(a,{label:"With value",defaultValue:"Some input value"}),e.jsx(a,{label:"Error",variant:"error",defaultValue:"bad input",helperText:"This field has an error."}),e.jsx(a,{label:"Disabled",defaultValue:"Read only value",disabled:!0})]})};var n,d,u;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(u=(d=r.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var i,p,c;l.parameters={...l.parameters,docs:{...(i=l.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'With Helper Text',
  args: {
    label: 'Username',
    placeholder: 'john_doe',
    helperText: 'Must be 3–20 characters, letters and numbers only.'
  }
}`,...(c=(p=l.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var m,b,h;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    variant: 'error',
    label: 'Email address',
    placeholder: 'you@example.com',
    defaultValue: 'not-an-email',
    helperText: 'Please enter a valid email address.'
  }
}`,...(h=(b=t.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var x,f,v;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: 'Disabled input',
    defaultValue: 'Cannot edit',
    disabled: true
  }
}`,...(v=(f=s.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var g,S,y;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'All States',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    maxWidth: 360
  }}>
      <Input label="Default" placeholder="Placeholder text" />
      <Input label="With value" defaultValue="Some input value" />
      <Input label="Error" variant="error" defaultValue="bad input" helperText="This field has an error." />
      <Input label="Disabled" defaultValue="Read only value" disabled />
    </div>
}`,...(y=(S=o.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};const j=["Default","WithHelper","ErrorState","Disabled","AllStates"];export{o as AllStates,r as Default,s as Disabled,t as ErrorState,l as WithHelper,j as __namedExportsOrder,V as default};
