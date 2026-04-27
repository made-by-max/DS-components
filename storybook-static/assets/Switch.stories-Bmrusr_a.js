import{r as n,R as s}from"./iframe-BEespNAn.js";import{P as W,c as ee}from"./index-yLn4Wyyg.js";import{u as X}from"./index-BW-5P_B-.js";import{c as te}from"./index-C1lzvrbe.js";import{u as ae}from"./index-xmHB60ZI.js";import{u as re}from"./index-Cb8l9QMb.js";import{u as oe}from"./index-D5zilw3y.js";import{j as b}from"./jsx-runtime-BxAz-sVT.js";import"./preload-helper-C1FmrZbK.js";import"./index-D9z2z7v2.js";var y="Switch",[se]=te(y),[le,ce]=se(y),G=n.forwardRef((a,l)=>{const{__scopeSwitch:e,name:r,checked:t,defaultChecked:u,required:c,disabled:o,value:m="on",onCheckedChange:E,form:d,...x}=a,[f,h]=n.useState(null),D=X(l,C=>h(C)),P=n.useRef(!1),j=f?d||!!f.closest("form"):!0,[S,Y]=ae({prop:t,defaultProp:u??!1,onChange:E,caller:y});return b.jsxs(le,{scope:e,checked:S,disabled:o,children:[b.jsx(W.button,{type:"button",role:"switch","aria-checked":S,"aria-required":c,"data-state":V(S),"data-disabled":o?"":void 0,disabled:o,value:m,...x,ref:D,onClick:ee(a.onClick,C=>{Y(Z=>!Z),j&&(P.current=C.isPropagationStopped(),P.current||C.stopPropagation())})}),j&&b.jsx(Q,{control:f,bubbles:!P.current,name:r,value:m,checked:S,required:c,disabled:o,form:d,style:{transform:"translateX(-100%)"}})]})});G.displayName=y;var J="SwitchThumb",K=n.forwardRef((a,l)=>{const{__scopeSwitch:e,...r}=a,t=ce(J,e);return b.jsx(W.span,{"data-state":V(t.checked),"data-disabled":t.disabled?"":void 0,...r,ref:l})});K.displayName=J;var ne="SwitchBubbleInput",Q=n.forwardRef(({__scopeSwitch:a,control:l,checked:e,bubbles:r=!0,...t},u)=>{const c=n.useRef(null),o=X(c,u),m=re(e),E=oe(l);return n.useEffect(()=>{const d=c.current;if(!d)return;const x=window.HTMLInputElement.prototype,h=Object.getOwnPropertyDescriptor(x,"checked").set;if(m!==e&&h){const D=new Event("click",{bubbles:r});h.call(d,e),d.dispatchEvent(D)}},[m,e,r]),b.jsx("input",{type:"checkbox","aria-hidden":!0,defaultChecked:e,...t,tabIndex:-1,ref:o,style:{...t.style,...E,position:"absolute",pointerEvents:"none",opacity:0,margin:0}})});Q.displayName=ne;function V(a){return a?"checked":"unchecked"}var de=G,ie=K;const ue="_wrapper_omyuj_1",me="_root_omyuj_7",pe="_thumb_omyuj_34",be="_label_omyuj_55",fe="_labelDisabled_omyuj_65",p={wrapper:ue,root:me,thumb:pe,label:be,labelDisabled:fe};function i({checked:a,defaultChecked:l,onCheckedChange:e,disabled:r,label:t,id:u,required:c}){const o=u??`switch-${Math.random().toString(36).slice(2,8)}`;return s.createElement("div",{className:p.wrapper},s.createElement(de,{className:p.root,id:o,checked:a,defaultChecked:l,onCheckedChange:e,disabled:r,required:c},s.createElement(ie,{className:p.thumb})),t&&s.createElement("label",{htmlFor:o,className:[p.label,r?p.labelDisabled:""].filter(Boolean).join(" ")},t))}i.__docgenInfo={description:"",methods:[],displayName:"Switch"};const xe={title:"Components/Switch",component:i,tags:["autodocs"],argTypes:{label:{control:"text"},disabled:{control:"boolean"},defaultChecked:{control:"boolean"}},args:{label:"Enable notifications",disabled:!1,defaultChecked:!1}},w={},k={args:{defaultChecked:!0,label:"Enabled"}},_={args:{disabled:!0,label:"Disabled off"}},g={name:"Disabled + Checked",args:{disabled:!0,defaultChecked:!0,label:"Disabled on"}},v={name:"All States",render:()=>s.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"12px"}},s.createElement(i,{label:"Off"}),s.createElement(i,{label:"On",defaultChecked:!0}),s.createElement(i,{label:"Disabled off",disabled:!0}),s.createElement(i,{label:"Disabled on",disabled:!0,defaultChecked:!0}))};var R,N,B;w.parameters={...w.parameters,docs:{...(R=w.parameters)==null?void 0:R.docs,source:{originalSource:"{}",...(B=(N=w.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};var I,T,A;k.parameters={...k.parameters,docs:{...(I=k.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    defaultChecked: true,
    label: 'Enabled'
  }
}`,...(A=(T=k.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var O,M,H;_.parameters={..._.parameters,docs:{...(O=_.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    disabled: true,
    label: 'Disabled off'
  }
}`,...(H=(M=_.parameters)==null?void 0:M.docs)==null?void 0:H.source}}};var U,q,z;g.parameters={...g.parameters,docs:{...(U=g.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Disabled + Checked',
  args: {
    disabled: true,
    defaultChecked: true,
    label: 'Disabled on'
  }
}`,...(z=(q=g.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};var F,L,$;v.parameters={...v.parameters,docs:{...(F=v.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...($=(L=v.parameters)==null?void 0:L.docs)==null?void 0:$.source}}};const De=["Playground","Checked","Disabled","DisabledChecked","AllStates"];export{v as AllStates,k as Checked,_ as Disabled,g as DisabledChecked,w as Playground,De as __namedExportsOrder,xe as default};
