import{R as e}from"./iframe-BEespNAn.js";import"./preload-helper-C1FmrZbK.js";const x="_card_shmpz_1",b="_header_shmpz_16",w="_body_shmpz_26",A="_footer_shmpz_35",I="_variantDefault_shmpz_44",N="_variantPrimary_shmpz_51",D="_variantDanger_shmpz_58",t={card:x,header:b,body:w,footer:A,variantDefault:I,variantPrimary:N,variantDanger:D},F={default:t.variantDefault,primary:t.variantPrimary,danger:t.variantDanger};function n({variant:a="default",className:r,children:B,...E}){return e.createElement("div",{className:[t.card,F[a],r].filter(Boolean).join(" "),...E},B)}function i({children:a,className:r}){return e.createElement("div",{className:[t.header,r].filter(Boolean).join(" ")},a)}function l({children:a,className:r}){return e.createElement("div",{className:[t.body,r].filter(Boolean).join(" ")},a)}function c({children:a,className:r}){return e.createElement("div",{className:[t.footer,r].filter(Boolean).join(" ")},a)}n.__docgenInfo={description:"",methods:[],displayName:"Card",props:{variant:{defaultValue:{value:"'default'",computed:!1},required:!1}}};i.__docgenInfo={description:"",methods:[],displayName:"CardHeader"};l.__docgenInfo={description:"",methods:[],displayName:"CardBody"};c.__docgenInfo={description:"",methods:[],displayName:"CardFooter"};const g=["default","primary","danger"],V={title:"Components/Card",component:n,tags:["autodocs"],argTypes:{variant:{control:"select",options:g}},args:{variant:"default"}},o={render:a=>e.createElement(n,{...a,style:{width:320}},e.createElement(i,null,"Card Title"),e.createElement(l,null,"This is the card body content. It can contain any content."),e.createElement(c,null,"Footer text"))},d={name:"All Variants",render:()=>e.createElement("div",{style:{display:"flex",gap:"16px",flexWrap:"wrap",alignItems:"flex-start"}},g.map(a=>e.createElement(n,{key:a,variant:a,style:{width:280}},e.createElement(i,null,a," card"),e.createElement(l,null,"Card body content for the ",a," variant."),e.createElement(c,null,"Card footer"))))},s={name:"Body Only",render:()=>e.createElement(n,{style:{width:320}},e.createElement(l,null,"A card with just a body section and no header or footer."))};var m,y,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => <Card {...args} style={{
    width: 320
  }}>
      <CardHeader>Card Title</CardHeader>
      <CardBody>This is the card body content. It can contain any content.</CardBody>
      <CardFooter>Footer text</CardFooter>
    </Card>
}`,...(p=(y=o.parameters)==null?void 0:y.docs)==null?void 0:p.source}}};var u,f,C;d.parameters={...d.parameters,docs:{...(u=d.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(C=(f=d.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var h,_,v;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Body Only',
  render: () => <Card style={{
    width: 320
  }}>
      <CardBody>A card with just a body section and no header or footer.</CardBody>
    </Card>
}`,...(v=(_=s.parameters)==null?void 0:_.docs)==null?void 0:v.source}}};const j=["Playground","AllVariants","BodyOnly"];export{d as AllVariants,s as BodyOnly,o as Playground,j as __namedExportsOrder,V as default};
