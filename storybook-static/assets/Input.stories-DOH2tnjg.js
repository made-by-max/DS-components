import{R as e}from"./iframe-BEespNAn.js";import{I as a}from"./Input-BPuWbDsb.js";import"./preload-helper-C1FmrZbK.js";const V={title:"Components/Input",component:a,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","error"]},label:{control:"text"},helperText:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"}},args:{label:"Email address",placeholder:"you@example.com",variant:"default",disabled:!1}},r={},l={name:"With Helper Text",args:{helperText:"We'll never share your email."}},t={name:"Error",args:{variant:"error",label:"Email address",helperText:"Please enter a valid email.",defaultValue:"bad-email"}},o={args:{disabled:!0,defaultValue:"disabled@example.com"}},s={name:"All States",render:()=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"16px",maxWidth:360}},e.createElement(a,{label:"Default",placeholder:"Placeholder text"}),e.createElement(a,{label:"With value",defaultValue:"Filled value"}),e.createElement(a,{label:"With helper",helperText:"Helpful hint below.",placeholder:"..."}),e.createElement(a,{label:"Error",variant:"error",defaultValue:"invalid",helperText:"This field has an error."}),e.createElement(a,{label:"Disabled",disabled:!0,defaultValue:"Can't touch this"}))};var d,n,i;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(i=(n=r.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var c,p,u;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'With Helper Text',
  args: {
    helperText: "We'll never share your email."
  }
}`,...(u=(p=l.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var m,h,b;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    variant: 'error',
    label: 'Email address',
    helperText: 'Please enter a valid email.',
    defaultValue: 'bad-email'
  }
}`,...(b=(h=t.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var x,f,v;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'disabled@example.com'
  }
}`,...(v=(f=o.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var g,E,T;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'All States',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    maxWidth: 360
  }}>
      <Input label="Default" placeholder="Placeholder text" />
      <Input label="With value" defaultValue="Filled value" />
      <Input label="With helper" helperText="Helpful hint below." placeholder="..." />
      <Input label="Error" variant="error" defaultValue="invalid" helperText="This field has an error." />
      <Input label="Disabled" disabled defaultValue="Can't touch this" />
    </div>
}`,...(T=(E=s.parameters)==null?void 0:E.docs)==null?void 0:T.source}}};const D=["Playground","WithHelper","ErrorState","Disabled","AllStates"];export{s as AllStates,o as Disabled,t as ErrorState,r as Playground,l as WithHelper,D as __namedExportsOrder,V as default};
