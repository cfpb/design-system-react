import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./list-C_E9VCTy.js";import{c as o,n as s,r as c,s as l,t as u}from"./link-DagDjy4L.js";import{n as d,t as f}from"./heading-CkAMxYtA.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),d(),c(),i(),o(),p=r(),t(),{expect:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components (Verified)/Links`,tags:[`autodocs`],component:u,excludeStories:[`CustomLinkComponent`]},v={args:{to:`#`,children:`Link Text`}},y={render:()=>(0,p.jsxs)(`p`,{children:[`Here's the default `,(0,p.jsx)(u,{to:`/#`,label:`inline link`}),` style.`]})},b={render:e=>(0,p.jsx)(u,{...e,to:`/#`,isJump:!0,label:`Standalone link`}),play:async({canvasElement:e})=>{let t=g(e).getByRole(`link`,{name:/standalone link/i});await m(t).toHaveAttribute(`to`,`/#`);let n=location.href;await h.click(t),await m(location.href).toBe(n)}},x={name:`With icon`,args:{...v.args},render:()=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(f,{type:`4`,children:`Inline`}),(0,p.jsxs)(`p`,{children:[`The document icon should emphasize a link that contains a`,` `,(0,p.jsx)(u,{to:v.args.to,label:`file or document`,iconRight:`download`}),`. The external link icon is used to emphasize a link to a`,` `,(0,p.jsx)(u,{to:v.args.to,label:`non-CFPB webpage`,iconRight:`external-link`}),`.`]}),(0,p.jsx)(f,{type:`4`,children:`Standalone`}),(0,p.jsx)(`p`,{children:(0,p.jsx)(u,{isJump:!0,to:`https://www.example.com`,iconLeft:`left`,label:`Go back`})}),(0,p.jsx)(`p`,{children:(0,p.jsx)(u,{isJump:!0,to:`https://www.example.com`,label:`Continue`,iconRight:`right`})}),(0,p.jsx)(`p`,{children:(0,p.jsx)(u,{isJump:!0,to:`https://www.example.com`,label:`External link`,iconRight:`external-link`})}),(0,p.jsx)(`p`,{children:(0,p.jsx)(u,{isJump:!0,to:`https://www.example.com`,label:`Document or file`,iconRight:`document`})})]})},S={name:`List`,args:{...v.args},render:()=>(0,p.jsxs)(a,{isLinks:!0,children:[(0,p.jsx)(s,{to:`/#`,label:`List item 1`}),(0,p.jsx)(s,{to:`/#`,label:`List item 2`}),(0,p.jsx)(s,{to:`/#`,label:`List item 3`})]})},C={args:{...v.args},render:()=>(0,p.jsx)(u,{to:`/#`,type:`destructive`,label:`Destructive link`})},w=({to:e,children:t,...n})=>(0,p.jsx)(`a`,{href:e,...n,"data-link-component":`custom`,children:t}),T={name:`Link using custom component`,decorators:[e=>(0,p.jsx)(l,{value:{LinkComponent:w},children:(0,p.jsx)(e,{})})],render:()=>(0,p.jsx)(u,{to:`/#`,label:`Link using custom link component`})},E=[`Inline`,`Standalone`,`WithIcon`,`Listlink`,`Destructive`,`LinkWithCustomLinkComponent`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <p>
      Here&apos;s the default <Link to='/#' label='inline link' /> style.
    </p>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (arguments_) => (
    <Link {...arguments_} to='/#' isJump label='Standalone link' />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: /standalone link/i });
    await expect(link).toHaveAttribute('to', '/#');

    const initialHref = location.href;
    await userEvent.click(link);
    await expect(location.href).toBe(initialHref);
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'With icon',
  args: {
    ...DefaultArguments.args,
  },
  render: () => (
    <>
      <Heading type='4'>Inline</Heading>
      <p>
        The document icon should emphasize a link that contains a{' '}
        <Link
          to={DefaultArguments.args.to}
          label='file or document'
          iconRight='download'
        />
        . The external link icon is used to emphasize a link to a{' '}
        <Link
          to={DefaultArguments.args.to}
          label='non-CFPB webpage'
          iconRight='external-link'
        />
        .
      </p>
      <Heading type='4'>Standalone</Heading>
      <p>
        <Link
          isJump
          to='https://www.example.com'
          iconLeft='left'
          label='Go back'
        />
      </p>
      <p>
        <Link
          isJump
          to='https://www.example.com'
          label='Continue'
          iconRight='right'
        />
      </p>
      <p>
        <Link
          isJump
          to='https://www.example.com'
          label='External link'
          iconRight='external-link'
        />
      </p>
      <p>
        <Link
          isJump
          to='https://www.example.com'
          label='Document or file'
          iconRight='document'
        />
      </p>
    </>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'List',
  args: {
    ...DefaultArguments.args,
  },
  render: () => (
    <List isLinks>
      <ListLink to='/#' label='List item 1' />
      <ListLink to='/#' label='List item 2' />
      <ListLink to='/#' label='List item 3' />
    </List>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...DefaultArguments.args,
  },
  render: () => <Link to='/#' type='destructive' label='Destructive link' />,
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Link using custom component',
  decorators: [
    (Story) => (
      <DSRContext value={{ LinkComponent: CustomLinkComponent }}>
        <Story />
      </DSRContext>
    ),
  ],
  render: () => <Link to='/#' label='Link using custom link component' />,
}`,...T.parameters?.docs?.source},description:{story:`You can configure the DSR to use a router library's link component by wrapping your app
in the DSRContext provider and setting a \`LinkComponent\` value.
Your custom link component will be output instead of the default anchor element
everywhere the DSR's Link component is used.

Example usage:

 \\<DSRContext value={{LinkComponent: YourRouterLinkComponent}} >
   App content
 \\</DSRContext>`,...T.parameters?.docs?.description}}}})))()}D();export{C as Destructive,y as Inline,T as LinkWithCustomLinkComponent,S as Listlink,b as Standalone,x as WithIcon,E as __namedExportsOrder,_ as default};