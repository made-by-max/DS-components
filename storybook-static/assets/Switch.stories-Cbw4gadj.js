import{r as l,a as C}from"./iframe-DJgJ_qPF.js";import{P as W,c as ee}from"./index-LCbAKtkI.js";import{u as X}from"./index-CyP8b9Ce.js";import{c as te}from"./index-DcRRMVyi.js";import{u as ae}from"./index-Do9uknO7.js";import{u as re}from"./index-DRxlw0jS.js";import{u as oe}from"./index-BKRmhbsl.js";import{j as p}from"./jsx-runtime-Cva-BzaY.js";import"./preload-helper-C1FmrZbK.js";import"./index-M62lxI9e.js";var y="Switch",[se]=te(y),[ce,le]=se(y),G=l.forwardRef((a,s)=>{const{__scopeSwitch:e,name:r,checked:t,defaultChecked:i,required:c,disabled:o,value:u="on",onCheckedChange:E,form:n,...x}=a,[b,f]=l.useState(null),D=X(s,S=>f(S)),R=l.useRef(!1),P=b?n||!!b.closest("form"):!0,[h,Y]=ae({prop:t,defaultProp:i??!1,onChange:E,caller:y});return p.jsxs(ce,{scope:e,checked:h,disabled:o,children:[p.jsx(W.button,{type:"button",role:"switch","aria-checked":h,"aria-required":c,"data-state":V(h),"data-disabled":o?"":void 0,disabled:o,value:u,...x,ref:D,onClick:ee(a.onClick,S=>{Y(Z=>!Z),P&&(R.current=S.isPropagationStopped(),R.current||S.stopPropagation())})}),P&&p.jsx(Q,{control:b,bubbles:!R.current,name:r,value:u,checked:h,required:c,disabled:o,form:n,style:{transform:"translateX(-100%)"}})]})});G.displayName=y;var J="SwitchThumb",K=l.forwardRef((a,s)=>{const{__scopeSwitch:e,...r}=a,t=le(J,e);return p.jsx(W.span,{"data-state":V(t.checked),"data-disabled":t.disabled?"":void 0,...r,ref:s})});K.displayName=J;var ne="SwitchBubbleInput",Q=l.forwardRef(({__scopeSwitch:a,control:s,checked:e,bubbles:r=!0,...t},i)=>{const c=l.useRef(null),o=X(c,i),u=re(e),E=oe(s);return l.useEffect(()=>{const n=c.current;if(!n)return;const x=window.HTMLInputElement.prototype,f=Object.getOwnPropertyDescriptor(x,"checked").set;if(u!==e&&f){const D=new Event("click",{bubbles:r});f.call(n,e),n.dispatchEvent(D)}},[u,e,r]),p.jsx("input",{type:"checkbox","aria-hidden":!0,defaultChecked:e,...t,tabIndex:-1,ref:o,style:{...t.style,...E,position:"absolute",pointerEvents:"none",opacity:0,margin:0}})});Q.displayName=ne;function V(a){return a?"checked":"unchecked"}var de=G,ie=K;const ue="_wrapper_omyuj_1",me="_root_omyuj_7",pe="_thumb_omyuj_34",be="_label_omyuj_55",fe="_labelDisabled_omyuj_65",m={wrapper:ue,root:me,thumb:pe,label:be,labelDisabled:fe};function d({checked:a,defaultChecked:s,onCheckedChange:e,disabled:r,label:t,id:i,required:c}){const o=i??`switch-${Math.random().toString(36).slice(2,8)}`;return C.createElement("div",{className:m.wrapper},C.createElement(de,{className:m.root,id:o,checked:a,defaultChecked:s,onCheckedChange:e,disabled:r,required:c},C.createElement(ie,{className:m.thumb})),t&&C.createElement("label",{htmlFor:o,className:[m.label,r?m.labelDisabled:""].filter(Boolean).join(" ")},t))}d.__docgenInfo={description:"",methods:[],displayName:"Switch"};const xe={title:"Components/Switch",component:d,tags:["autodocs"],argTypes:{label:{control:"text"},disabled:{control:"boolean"},defaultChecked:{control:"boolean"}},args:{label:"Enable notifications",disabled:!1,defaultChecked:!1}},w={},k={args:{defaultChecked:!0,label:"Enabled"}},_={args:{disabled:!0,label:"Disabled off"}},g={name:"Disabled + Checked",args:{disabled:!0,defaultChecked:!0,label:"Disabled on"}},v={name:"All States",render:()=>React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"12px"}},React.createElement(d,{label:"Off"}),React.createElement(d,{label:"On",defaultChecked:!0}),React.createElement(d,{label:"Disabled off",disabled:!0}),React.createElement(d,{label:"Disabled on",disabled:!0,defaultChecked:!0}))};var j,N,B;w.parameters={...w.parameters,docs:{...(j=w.parameters)==null?void 0:j.docs,source:{originalSource:"{}",...(B=(N=w.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};var I,T,A;k.parameters={...k.parameters,docs:{...(I=k.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    defaultChecked: true,
    label: 'Enabled'
  }
}`,...(A=(T=k.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var O,M,H;_.parameters={..._.parameters,docs:{...(O=_.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    disabled: true,
    label: 'Disabled off'
  }
}`,...(H=(M=_.parameters)==null?void 0:M.docs)==null?void 0:H.source}}};var U,$,q;g.parameters={...g.parameters,docs:{...(U=g.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Disabled + Checked',
  args: {
    disabled: true,
    defaultChecked: true,
    label: 'Disabled on'
  }
}`,...(q=($=g.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var z,F,L;v.parameters={...v.parameters,docs:{...(z=v.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'All States',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  }}>
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled off" disabled />
      <Switch label="Disabled on" disabled defaultChecked />
    </div>
}`,...(L=(F=v.parameters)==null?void 0:F.docs)==null?void 0:L.source}}};const De=["Playground","Checked","Disabled","DisabledChecked","AllStates"];export{v as AllStates,k as Checked,_ as Disabled,g as DisabledChecked,w as Playground,De as __namedExportsOrder,xe as default};
