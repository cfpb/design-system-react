import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./checkbox-C7_bzkUS.js";import{n as o,r as s,t as c}from"./checkbox.utilities-Bvozu_EN.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),s(),l=r(),t(),{expect:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components (Verified)/Checkboxes/Checkbox`,tags:[`autodocs`],component:a,argTypes:{disabled:{control:`boolean`},isLarge:{control:`boolean`}},parameters:{docs:{description:{component:`Source: https://cfpb.github.io/design-system/components/checkboxes`}}}},h={render:e=>(0,l.jsx)(c,{...e}),args:{id:`enabled`,label:`Enabled`},play:async({canvasElement:e})=>{let t=p(e);await f(()=>u(t.getByRole(`checkbox`)).not.toBeChecked()),await d.click(t.getByRole(`checkbox`)),await f(()=>u(t.getByRole(`checkbox`)).toBeChecked())}},g={render:e=>o(e),args:{id:`hover`,inputClassName:`hover`,label:`Hover`}},_={render:e=>o(e),args:{id:`focus`,inputClassName:`focus`,label:`Focus`}},v={render:e=>o(e),args:{id:`selected`,label:`Selected`,checked:!0}},y={render:e=>o(e),args:{id:`disabled`,label:`Disabled`,checked:!1,disabled:!0},play:async({canvasElement:e})=>{let t=p(e).getByRole(`checkbox`);await d.click(t),await u(t).toBeDisabled(),await u(t).not.toBeChecked()}},b={render:e=>o(e),name:`Disabled/selected`,args:{id:`disabled/selected`,label:`Disabled/selected`,checked:!0,disabled:!0}},x={render:e=>o(e),args:{id:`success`,label:`Success`,status:`success`}},S={render:e=>o(e),args:{id:`warning`,label:`Warning`,status:`warning`}},C={render:e=>o(e),args:{id:`error`,label:`Error`,status:`error`}},w={render:e=>o(e),name:`With helper text`,args:{id:`WithHelper`,label:`Label`,helperText:`This is optional helper text`}},T={render:e=>o(e),name:`Indeterminate state`,args:{id:`indeterminate`,label:`Indeterminate`,isIndeterminate:!0}},E=[`Enabled`,`Hover`,`Focus`,`Selected`,`Disabled`,`Disabledselected`,`Success`,`Warning`,`Error`,`WithHelperText`,`Indeterminate`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => <CheckboxTestWrapper {..._arguments} />,
  args: {
    id: 'enabled',
    label: 'Enabled',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByRole('checkbox')).not.toBeChecked());
    await userEvent.click(canvas.getByRole('checkbox'));
    await waitFor(() => expect(canvas.getByRole('checkbox')).toBeChecked());
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  args: {
    id: 'hover',
    inputClassName: 'hover',
    label: 'Hover',
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  args: {
    id: 'focus',
    inputClassName: 'focus',
    label: 'Focus',
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  args: {
    id: 'selected',
    label: 'Selected',
    checked: true,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  args: {
    id: 'disabled',
    label: 'Disabled',
    checked: false,
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');
    await userEvent.click(checkbox);
    await expect(checkbox).toBeDisabled();
    await expect(checkbox).not.toBeChecked();
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  name: 'Disabled/selected',
  args: {
    id: 'disabled/selected',
    label: 'Disabled/selected',
    checked: true,
    disabled: true,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  args: {
    id: 'success',
    label: 'Success',
    status: 'success',
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  args: {
    id: 'warning',
    label: 'Warning',
    status: 'warning',
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  args: {
    id: 'error',
    label: 'Error',
    status: 'error',
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  name: 'With helper text',
  args: {
    id: 'WithHelper',
    label: 'Label',
    helperText: 'This is optional helper text',
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (_arguments) => CheckboxWrapper(_arguments),
  name: 'Indeterminate state',
  args: {
    id: 'indeterminate',
    label: 'Indeterminate',
    isIndeterminate: true,
  },
}`,...T.parameters?.docs?.source}}}})))()}D();export{y as Disabled,b as Disabledselected,h as Enabled,C as Error,_ as Focus,g as Hover,T as Indeterminate,v as Selected,x as Success,S as Warning,w as WithHelperText,E as __namedExportsOrder,m as default};