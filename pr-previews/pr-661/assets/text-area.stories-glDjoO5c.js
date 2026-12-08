import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{n as r,t as i}from"./text-area-CKZGAh4C.js";var a,o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),r(),t(),{expect:a,userEvent:o,within:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components (Verified)/Text inputs/Text area`,tags:[`autodocs`],component:i,argTypes:{isFullWidth:{control:`boolean`},isDisabled:{control:`boolean`}}},l={args:{id:`Enabled`,placeholder:`Enabled`,name:`Enabled`},play:async({canvasElement:e})=>{let t=s(e).getByRole(`textbox`);await o.type(t,`Sample comment`),await a(t).toHaveValue(`Sample comment`)}},u={args:{id:`Hover`,placeholder:`Hover`,name:`Hover`,className:`hover`}},d={args:{id:`Focus`,placeholder:`Focus`,name:`Focus`,className:`focus`}},f={args:{id:`Disabled`,placeholder:`Disabled`,name:`Disabled`,isDisabled:!0}},p={args:{id:`Success`,placeholder:`Success`,name:`Success`,status:`success`}},m={args:{id:`Warning`,placeholder:`Warning`,name:`Warning`,status:`warning`}},h={args:{id:`Error`,placeholder:`Error`,name:`Error`,status:`error`}},g={args:{id:`Full width`,placeholder:`Full width`,name:`Full width`,isFullWidth:!0}},_=[`Enabled`,`Hover`,`Focus`,`Disabled`,`Success`,`Warning`,`Error`,`FullWidth`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Enabled',
    placeholder: 'Enabled',
    name: 'Enabled',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textbox = canvas.getByRole('textbox');
    await userEvent.type(textbox, 'Sample comment');
    await expect(textbox).toHaveValue('Sample comment');
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Hover',
    placeholder: 'Hover',
    name: 'Hover',
    className: 'hover',
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Focus',
    placeholder: 'Focus',
    name: 'Focus',
    className: 'focus',
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Disabled',
    placeholder: 'Disabled',
    name: 'Disabled',
    isDisabled: true,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Success',
    placeholder: 'Success',
    name: 'Success',
    status: 'success',
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Warning',
    placeholder: 'Warning',
    name: 'Warning',
    status: 'warning',
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Error',
    placeholder: 'Error',
    name: 'Error',
    status: 'error',
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Full width',
    placeholder: 'Full width',
    name: 'Full width',
    isFullWidth: true,
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{f as Disabled,l as Enabled,h as Error,d as Focus,g as FullWidth,u as Hover,p as Success,m as Warning,_ as __namedExportsOrder,c as default};