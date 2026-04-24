import{j as n}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const b="_badge_hespk_1",A="_neutralSolid_hespk_20",R="_redSolid_hespk_26",j="_pinkSolid_hespk_32",B="_indigoSolid_hespk_38",C="_greenSolid_hespk_44",N="_yellowSolid_hespk_50",T="_blueSolid_hespk_56",W="_neutralOutline_hespk_66",I="_redOutline_hespk_72",q="_pinkOutline_hespk_78",L="_indigoOutline_hespk_84",V="_greenOutline_hespk_90",z="_yellowOutline_hespk_96",D="_blueOutline_hespk_102",e={badge:b,neutralSolid:A,redSolid:R,pinkSolid:j,indigoSolid:B,greenSolid:C,yellowSolid:N,blueSolid:T,neutralOutline:W,redOutline:I,pinkOutline:q,indigoOutline:L,greenOutline:V,yellowOutline:z,blueOutline:D},E={neutral:{solid:e.neutralSolid,outline:e.neutralOutline},red:{solid:e.redSolid,outline:e.redOutline},pink:{solid:e.pinkSolid,outline:e.pinkOutline},indigo:{solid:e.indigoSolid,outline:e.indigoOutline},green:{solid:e.greenSolid,outline:e.greenOutline},yellow:{solid:e.yellowSolid,outline:e.yellowOutline},blue:{solid:e.blueSolid,outline:e.blueOutline}};function o({color:l="neutral",variant:i="solid",children:k,className:w}){return n.jsx("span",{className:[e.badge,E[l][i],w].filter(Boolean).join(" "),children:k})}o.__docgenInfo={description:"",methods:[],displayName:"Badge",props:{color:{required:!1,tsType:{name:"union",raw:"'neutral' | 'red' | 'pink' | 'indigo' | 'green' | 'yellow' | 'blue'",elements:[{name:"literal",value:"'neutral'"},{name:"literal",value:"'red'"},{name:"literal",value:"'pink'"},{name:"literal",value:"'indigo'"},{name:"literal",value:"'green'"},{name:"literal",value:"'yellow'"},{name:"literal",value:"'blue'"}]},description:"",defaultValue:{value:"'neutral'",computed:!1}},variant:{required:!1,tsType:{name:"union",raw:"'solid' | 'outline'",elements:[{name:"literal",value:"'solid'"},{name:"literal",value:"'outline'"}]},description:"",defaultValue:{value:"'solid'",computed:!1}},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const d=["neutral","red","pink","indigo","green","yellow","blue"],f=["solid","outline"],F={title:"Components/Badge",component:o,tags:["autodocs"],argTypes:{color:{control:"select",options:d},variant:{control:"select",options:f},children:{control:"text"}},args:{children:"Badge",color:"indigo",variant:"solid"}},a={},r={name:"All Solid",render:()=>n.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:d.map(l=>n.jsx(o,{color:l,variant:"solid",children:l},l))})},t={name:"All Outline",render:()=>n.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:d.map(l=>n.jsx(o,{color:l,variant:"outline",children:l},l))})},s={name:"All Combinations",render:()=>n.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:f.map(l=>n.jsxs("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"},children:[n.jsx("span",{style:{fontSize:"12px",color:"#666",width:56,textAlign:"right",marginRight:4},children:l}),d.map(i=>n.jsx(o,{color:i,variant:l,children:i},i))]},l))})};var p,u,c;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(c=(u=a.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var m,g,_;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'All Solid',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }}>
      {COLORS.map(color => <Badge key={color} color={color} variant="solid">
          {color}
        </Badge>)}
    </div>
}`,...(_=(g=r.parameters)==null?void 0:g.docs)==null?void 0:_.source}}};var S,y,x;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'All Outline',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  }}>
      {COLORS.map(color => <Badge key={color} color={color} variant="outline">
          {color}
        </Badge>)}
    </div>
}`,...(x=(y=t.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var O,h,v;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'All Combinations',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  }}>
      {VARIANTS.map(variant => <div key={variant} style={{
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      alignItems: 'center'
    }}>
          <span style={{
        fontSize: '12px',
        color: '#666',
        width: 56,
        textAlign: 'right',
        marginRight: 4
      }}>
            {variant}
          </span>
          {COLORS.map(color => <Badge key={color} color={color} variant={variant}>
              {color}
            </Badge>)}
        </div>)}
    </div>
}`,...(v=(h=s.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};const G=["Playground","AllSolid","AllOutline","AllCombinations"];export{s as AllCombinations,t as AllOutline,r as AllSolid,a as Playground,G as __namedExportsOrder,F as default};
