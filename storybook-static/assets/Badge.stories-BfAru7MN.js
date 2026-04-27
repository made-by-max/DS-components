import{R as o}from"./iframe-BEespNAn.js";import"./preload-helper-C1FmrZbK.js";const A="_badge_1hpeu_1",C="_neutralSolid_1hpeu_16",B="_redSolid_1hpeu_22",E="_indigoSolid_1hpeu_28",k="_greenSolid_1hpeu_34",R="_yellowSolid_1hpeu_40",I="_blueSolid_1hpeu_46",W="_neutralOutline_1hpeu_54",L="_redOutline_1hpeu_60",N="_indigoOutline_1hpeu_66",V="_greenOutline_1hpeu_72",T="_yellowOutline_1hpeu_78",q="_blueOutline_1hpeu_84",e={badge:A,neutralSolid:C,redSolid:B,indigoSolid:E,greenSolid:k,yellowSolid:R,blueSolid:I,neutralOutline:W,redOutline:L,indigoOutline:N,greenOutline:V,yellowOutline:T,blueOutline:q},D={neutral:{solid:e.neutralSolid,outline:e.neutralOutline},red:{solid:e.redSolid,outline:e.redOutline},indigo:{solid:e.indigoSolid,outline:e.indigoOutline},green:{solid:e.greenSolid,outline:e.greenOutline},yellow:{solid:e.yellowSolid,outline:e.yellowOutline},blue:{solid:e.blueSolid,outline:e.blueOutline}};function a({color:l="neutral",variant:n="solid",children:h,className:w}){return o.createElement("span",{className:[e.badge,D[l][n],w].filter(Boolean).join(" ")},h)}a.__docgenInfo={description:"",methods:[],displayName:"Badge",props:{color:{defaultValue:{value:"'neutral'",computed:!1},required:!1},variant:{defaultValue:{value:"'solid'",computed:!1},required:!1}}};const s=["neutral","red","indigo","green","yellow","blue"],b=["solid","outline"],M={title:"Components/Badge",component:a,tags:["autodocs"],argTypes:{color:{control:"select",options:s},variant:{control:"select",options:b},children:{control:"text"}},args:{children:"Badge",color:"neutral",variant:"solid"}},r={},t={name:"All Colors — Solid",render:()=>o.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"}},s.map(l=>o.createElement(a,{key:l,color:l,variant:"solid"},l)))},i={name:"All Colors — Outline",render:()=>o.createElement("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap",alignItems:"center"}},s.map(l=>o.createElement(a,{key:l,color:l,variant:"outline"},l)))},d={name:"All Combinations",render:()=>o.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"8px"}},b.map(l=>o.createElement("div",{key:l,style:{display:"flex",gap:"8px",flexWrap:"wrap"}},s.map(n=>o.createElement(a,{key:n,color:n,variant:l},n)))))};var u,c,p;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,g,_;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'All Colors — Solid',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {COLORS.map(c => <Badge key={c} color={c} variant="solid">{c}</Badge>)}
    </div>
}`,...(_=(g=t.parameters)==null?void 0:g.docs)==null?void 0:_.source}}};var y,O,S;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'All Colors — Outline',
  render: () => <div style={{
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {COLORS.map(c => <Badge key={c} color={c} variant="outline">{c}</Badge>)}
    </div>
}`,...(S=(O=i.parameters)==null?void 0:O.docs)==null?void 0:S.source}}};var f,x,v;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(v=(x=d.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};const z=["Playground","AllColors","AllOutline","AllCombinations"];export{t as AllColors,d as AllCombinations,i as AllOutline,r as Playground,z as __namedExportsOrder,M as default};
