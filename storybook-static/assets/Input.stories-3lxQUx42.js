import{I as e}from"./Input-tPSXY-Y-.js";import"./iframe-DJgJ_qPF.js";import"./preload-helper-C1FmrZbK.js";const y={title:"Components/Input",component:e,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","error"]},label:{control:"text"},helperText:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"}},args:{label:"Email address",placeholder:"you@example.com",variant:"default",disabled:!1}},a={},r={name:"With Helper Text",args:{helperText:"We'll never share your email."}},l={name:"Error",args:{variant:"error",label:"Email address",helperText:"Please enter a valid email.",defaultValue:"bad-email"}},t={args:{disabled:!0,defaultValue:"disabled@example.com"}},o={name:"All States",render:()=>React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"16px",maxWidth:360}},React.createElement(e,{label:"Default",placeholder:"Placeholder text"}),React.createElement(e,{label:"With value",defaultValue:"Filled value"}),React.createElement(e,{label:"With helper",helperText:"Helpful hint below.",placeholder:"..."}),React.createElement(e,{label:"Error",variant:"error",defaultValue:"invalid",helperText:"This field has an error."}),React.createElement(e,{label:"Disabled",disabled:!0,defaultValue:"Can't touch this"}))};var s,d,n;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(n=(d=a.parameters)==null?void 0:d.docs)==null?void 0:n.source}}};var i,c,p;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'With Helper Text',
  args: {
    helperText: "We'll never share your email."
  }
}`,...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var u,m,h;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    variant: 'error',
    label: 'Email address',
    helperText: 'Please enter a valid email.',
    defaultValue: 'bad-email'
  }
}`,...(h=(m=l.parameters)==null?void 0:m.docs)==null?void 0:h.source}}};var b,x,f;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'disabled@example.com'
  }
}`,...(f=(x=t.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var v,g,E;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(E=(g=o.parameters)==null?void 0:g.docs)==null?void 0:E.source}}};const V=["Playground","WithHelper","ErrorState","Disabled","AllStates"];export{o as AllStates,t as Disabled,l as ErrorState,a as Playground,r as WithHelper,V as __namedExportsOrder,y as default};
