import{j as e}from"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";const T="_card_lr1kt_1",R="_header_lr1kt_17",H="_body_lr1kt_27",A="_footer_lr1kt_36",F="_variantDefault_lr1kt_45",D="_variantPrimary_lr1kt_52",S="_variantSecondary_lr1kt_59",k="_variantDanger_lr1kt_66",r={card:T,header:R,body:H,footer:A,variantDefault:F,variantPrimary:D,variantSecondary:S,variantDanger:k},I={default:r.variantDefault,primary:r.variantPrimary,secondary:r.variantSecondary,danger:r.variantDanger};function n({variant:a="default",className:t,children:N,...b}){return e.jsx("div",{className:[r.card,I[a],t].filter(Boolean).join(" "),...b,children:N})}function c({children:a,className:t}){return e.jsx("div",{className:[r.header,t].filter(Boolean).join(" "),children:a})}function d({children:a,className:t}){return e.jsx("div",{className:[r.body,t].filter(Boolean).join(" "),children:a})}function m({children:a,className:t}){return e.jsx("div",{className:[r.footer,t].filter(Boolean).join(" "),children:a})}n.__docgenInfo={description:"",methods:[],displayName:"Card",props:{variant:{required:!1,tsType:{name:"union",raw:"'default' | 'primary' | 'secondary' | 'danger'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"},{name:"literal",value:"'danger'"}]},description:"",defaultValue:{value:"'default'",computed:!1}}}};c.__docgenInfo={description:"",methods:[],displayName:"CardHeader",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};d.__docgenInfo={description:"",methods:[],displayName:"CardBody",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};m.__docgenInfo={description:"",methods:[],displayName:"CardFooter",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const w=["default","primary","secondary","danger"],V={title:"Components/Card",component:n,tags:["autodocs"],argTypes:{variant:{control:"select",options:w}}},o={render:a=>e.jsxs(n,{...a,style:{width:360},children:[e.jsx(c,{children:"Card Title"}),e.jsx(d,{children:"This is the card body. It grows to fill available space and holds the main content."}),e.jsx(m,{children:"Footer action or metadata"})]}),args:{variant:"default"}},s={name:"All Variants",render:()=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"16px",maxWidth:800},children:w.map(a=>e.jsxs(n,{variant:a,children:[e.jsxs(c,{children:["Card — ",a]}),e.jsxs(d,{children:["Body content for the ",a," card variant. Flexbox layout with header border-bottom and footer border-top."]}),e.jsx(m,{children:"Footer"})]},a))})},i={name:"Header + Body",render:()=>e.jsxs(n,{style:{width:360},children:[e.jsx(c,{children:"Header without footer"}),e.jsx(d,{children:"A card with just a header and body section, no footer."})]})},l={name:"Body Only",render:()=>e.jsx(n,{style:{width:360},children:e.jsx(d,{children:"A minimal card with no header or footer."})})};var p,y,u;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => <Card {...args} style={{
    width: 360
  }}>
      <CardHeader>Card Title</CardHeader>
      <CardBody>
        This is the card body. It grows to fill available space and holds the main content.
      </CardBody>
      <CardFooter>Footer action or metadata</CardFooter>
    </Card>,
  args: {
    variant: 'default'
  }
}`,...(u=(y=o.parameters)==null?void 0:y.docs)==null?void 0:u.source}}};var h,f,C;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    maxWidth: 800
  }}>
      {VARIANTS.map(variant => <Card key={variant} variant={variant}>
          <CardHeader>Card — {variant}</CardHeader>
          <CardBody>
            Body content for the {variant} card variant. Flexbox layout with header border-bottom
            and footer border-top.
          </CardBody>
          <CardFooter>Footer</CardFooter>
        </Card>)}
    </div>
}`,...(C=(f=s.parameters)==null?void 0:f.docs)==null?void 0:C.source}}};var v,_,g;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Header + Body',
  render: () => <Card style={{
    width: 360
  }}>
      <CardHeader>Header without footer</CardHeader>
      <CardBody>A card with just a header and body section, no footer.</CardBody>
    </Card>
}`,...(g=(_=i.parameters)==null?void 0:_.docs)==null?void 0:g.source}}};var x,j,B;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'Body Only',
  render: () => <Card style={{
    width: 360
  }}>
      <CardBody>A minimal card with no header or footer.</CardBody>
    </Card>
}`,...(B=(j=l.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};const P=["Default","AllVariants","HeaderOnly","BodyOnly"];export{s as AllVariants,l as BodyOnly,o as Default,i as HeaderOnly,P as __namedExportsOrder,V as default};
