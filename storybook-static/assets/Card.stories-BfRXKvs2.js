import{a as s}from"./iframe-DJgJ_qPF.js";import"./preload-helper-C1FmrZbK.js";const R="_card_shmpz_1",x="_header_shmpz_16",b="_body_shmpz_26",w="_footer_shmpz_35",A="_variantDefault_shmpz_44",I="_variantPrimary_shmpz_51",N="_variantDanger_shmpz_58",r={card:R,header:x,body:b,footer:w,variantDefault:A,variantPrimary:I,variantDanger:N},D={default:r.variantDefault,primary:r.variantPrimary,danger:r.variantDanger};function t({variant:e="default",className:a,children:B,...E}){return s.createElement("div",{className:[r.card,D[e],a].filter(Boolean).join(" "),...E},B)}function l({children:e,className:a}){return s.createElement("div",{className:[r.header,a].filter(Boolean).join(" ")},e)}function c({children:e,className:a}){return s.createElement("div",{className:[r.body,a].filter(Boolean).join(" ")},e)}function i({children:e,className:a}){return s.createElement("div",{className:[r.footer,a].filter(Boolean).join(" ")},e)}t.__docgenInfo={description:"",methods:[],displayName:"Card",props:{variant:{defaultValue:{value:"'default'",computed:!1},required:!1}}};l.__docgenInfo={description:"",methods:[],displayName:"CardHeader"};c.__docgenInfo={description:"",methods:[],displayName:"CardBody"};i.__docgenInfo={description:"",methods:[],displayName:"CardFooter"};const g=["default","primary","danger"],T={title:"Components/Card",component:t,tags:["autodocs"],argTypes:{variant:{control:"select",options:g}},args:{variant:"default"}},n={render:e=>React.createElement(t,{...e,style:{width:320}},React.createElement(l,null,"Card Title"),React.createElement(c,null,"This is the card body content. It can contain any content."),React.createElement(i,null,"Footer text"))},o={name:"All Variants",render:()=>React.createElement("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap",alignItems:"flex-start"}},g.map(e=>React.createElement(t,{key:e,variant:e,style:{width:280}},React.createElement(l,null,e," card"),React.createElement(c,null,"Card body content for the ",e," variant."),React.createElement(i,null,"Card footer"))))},d={name:"Body Only",render:()=>React.createElement(t,{style:{width:320}},React.createElement(c,null,"A card with just a body section and no header or footer."))};var m,y,p;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <Card {...args} style={{
    width: 320
  }}>
      <CardHeader>Card Title</CardHeader>
      <CardBody>This is the card body content. It can contain any content.</CardBody>
      <CardFooter>Footer text</CardFooter>
    </Card>
}`,...(p=(y=n.parameters)==null?void 0:y.docs)==null?void 0:p.source}}};var u,f,C;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    alignItems: 'flex-start'
  }}>
      {VARIANTS.map(v => <Card key={v} variant={v} style={{
      width: 280
    }}>
          <CardHeader>{v} card</CardHeader>
          <CardBody>Card body content for the {v} variant.</CardBody>
          <CardFooter>Card footer</CardFooter>
        </Card>)}
    </div>
}`,...(C=(f=o.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var h,_,v;d.parameters={...d.parameters,docs:{...(h=d.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Body Only',
  render: () => <Card style={{
    width: 320
  }}>
      <CardBody>A card with just a body section and no header or footer.</CardBody>
    </Card>
}`,...(v=(_=d.parameters)==null?void 0:_.docs)==null?void 0:v.source}}};const V=["Playground","AllVariants","BodyOnly"];export{o as AllVariants,d as BodyOnly,n as Playground,V as __namedExportsOrder,T as default};
