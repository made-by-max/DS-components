import{a as w}from"./iframe-DJgJ_qPF.js";import"./preload-helper-C1FmrZbK.js";const A="_badge_1hpeu_1",C="_neutralSolid_1hpeu_16",R="_redSolid_1hpeu_22",B="_indigoSolid_1hpeu_28",E="_greenSolid_1hpeu_34",k="_yellowSolid_1hpeu_40",I="_blueSolid_1hpeu_46",W="_neutralOutline_1hpeu_54",L="_redOutline_1hpeu_60",N="_indigoOutline_1hpeu_66",V="_greenOutline_1hpeu_72",T="_yellowOutline_1hpeu_78",q="_blueOutline_1hpeu_84",e={badge:A,neutralSolid:C,redSolid:R,indigoSolid:B,greenSolid:E,yellowSolid:k,blueSolid:I,neutralOutline:W,redOutline:L,indigoOutline:N,greenOutline:V,yellowOutline:T,blueOutline:q},D={neutral:{solid:e.neutralSolid,outline:e.neutralOutline},red:{solid:e.redSolid,outline:e.redOutline},indigo:{solid:e.indigoSolid,outline:e.indigoOutline},green:{solid:e.greenSolid,outline:e.greenOutline},yellow:{solid:e.yellowSolid,outline:e.yellowOutline},blue:{solid:e.blueSolid,outline:e.blueOutline}};function n({color:l="neutral",variant:o="solid",children:b,className:h}){return w.createElement("span",{className:[e.badge,D[l][o],h].filter(Boolean).join(" ")},b)}n.__docgenInfo={description:"",methods:[],displayName:"Badge",props:{color:{defaultValue:{value:"'neutral'",computed:!1},required:!1},variant:{defaultValue:{value:"'solid'",computed:!1},required:!1}}};const d=["neutral","red","indigo","green","yellow","blue"],v=["solid","outline"],M={title:"Components/Badge",component:n,tags:["autodocs"],argTypes:{color:{control:"select",options:d},variant:{control:"select",options:v},children:{control:"text"}},args:{children:"Badge",color:"neutral",variant:"solid"}},a={},t={name:"All Colors — Solid",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"}},d.map(l=>React.createElement(n,{key:l,color:l,variant:"solid"},l)))},r={name:"All Colors — Outline",render:()=>React.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"}},d.map(l=>React.createElement(n,{key:l,color:l,variant:"outline"},l)))},i={name:"All Combinations",render:()=>React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"8px"}},v.map(l=>React.createElement("div",{key:l,style:{display:"flex",gap:"8px",flexWrap:"wrap"}},d.map(o=>React.createElement(n,{key:o,color:o,variant:l},o)))))};var s,u,c;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(c=(u=a.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var p,m,g;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'All Colors — Solid',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {COLORS.map(c => <Badge key={c} color={c} variant="solid">{c}</Badge>)}
    </div>
}`,...(g=(m=t.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var _,y,O;r.parameters={...r.parameters,docs:{...(_=r.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'All Colors — Outline',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {COLORS.map(c => <Badge key={c} color={c} variant="outline">{c}</Badge>)}
    </div>
}`,...(O=(y=r.parameters)==null?void 0:y.docs)==null?void 0:O.source}}};var S,f,x;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'All Combinations',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  }}>
      {VARIANTS.map(variant => <div key={variant} style={{
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    }}>
          {COLORS.map(color => <Badge key={color} color={color} variant={variant}>{color}</Badge>)}
        </div>)}
    </div>
}`,...(x=(f=i.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};const $=["Playground","AllColors","AllOutline","AllCombinations"];export{t as AllColors,i as AllCombinations,r as AllOutline,a as Playground,$ as __namedExportsOrder,M as default};
