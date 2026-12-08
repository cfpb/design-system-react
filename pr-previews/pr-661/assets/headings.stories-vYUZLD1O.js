import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./heading-CkAMxYtA.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o=r(),t(),{expect:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components (Verified)/Headings`,tags:[`autodocs`],component:a,argTypes:{type:{control:{type:`select`}}},parameters:{docs:{description:{component:`A successful type hierarchy establishes the order of importance of elements on a page. Consistent scaling, weights, and capitalization are used to create distinction between headings and provide users with familiar focus points when scanning text.

Source: <a href='https://cfpb.github.io/design-system/foundation/headings' target='_blank'> https://cfpb.github.io/design-system/foundation/headings</a>`}}}},u={name:`H1`,args:{children:`Heading 1`}},d={name:`H2`,args:{type:`2`,children:`Heading 2`}},f={name:`H3`,args:{type:`3`,children:`Heading 3`}},p={name:`H4`,args:{type:`4`,children:`Heading 4`}},m={name:`H5`,args:{type:`5`,children:`Heading 5`}},h={args:{type:`display`,children:`Display`}},g={args:{type:`eyebrow`,children:`Eyebrow`},render:e=>(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(a,{...e}),(0,o.jsx)(`div`,{className:`h1`,children:`Heading 1`})]}),play:async({canvasElement:e})=>{let t=c(e).getByText(/Heading 1/i);await document.fonts.ready;let n=document.fonts.check(`16px "Source Sans 3 Variable"`);await s(n).toBe(!0);let r=getComputedStyle(t);await s(r.fontFamily).toContain(`Source Sans 3 Variable`)}},_={args:{type:`slug`,children:`Slug`},play:async({canvasElement:e})=>{let t=c(e).getByRole(`heading`,{level:2,name:/slug/i});await s(t.classList.contains(`m-slug-header__heading`)).toBe(!0),await s(t.closest(`header`)?.classList.contains(`m-slug-header`)).toBe(!0)}},v=[`H1`,`H2`,`H3`,`H4`,`H5`,`Display`,`Eyebrow`,`Slug`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'H1',
  args: {
    children: 'Heading 1',
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'H2',
  args: {
    type: '2',
    children: 'Heading 2',
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'H3',
  args: {
    type: '3',
    children: 'Heading 3',
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'H4',
  args: {
    type: '4',
    children: 'Heading 4',
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'H5',
  args: {
    type: '5',
    children: 'Heading 5',
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'display',
    children: 'Display',
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'eyebrow',
    children: 'Eyebrow',
  },
  render: (arguments_) => (
    <>
      <Heading {...arguments_} />
      <div className='h1'>Heading 1</div>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textElement = canvas.getByText(/Heading 1/i);

    // Wait for all fonts in the document to finish loading
    await document.fonts.ready;
    // Check if your specific font is loaded and active
    const isFontLoaded = document.fonts.check('16px "Source Sans 3 Variable"');
    // Assert that the font is correctly loaded
    await expect(isFontLoaded).toBe(true);
    // Alternative: Assert the computed style of the element
    const computedStyle = getComputedStyle(textElement);
    await expect(computedStyle.fontFamily).toContain('Source Sans 3 Variable');
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'slug',
    children: 'Slug',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slugHeading = canvas.getByRole('heading', {
      level: 2,
      name: /slug/i,
    });

    await expect(slugHeading.classList.contains('m-slug-header__heading')).toBe(
      true,
    );
    await expect(
      slugHeading.closest('header')?.classList.contains('m-slug-header'),
    ).toBe(true);
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Display,g as Eyebrow,u as H1,d as H2,f as H3,p as H4,m as H5,_ as Slug,v as __namedExportsOrder,l as default};