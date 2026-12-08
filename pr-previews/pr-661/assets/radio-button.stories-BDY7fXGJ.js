import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{n as r,t as i}from"./radio-button-SCW1e5sv.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),t(),{expect:a,userEvent:o,waitFor:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components (Verified)/Radio buttons`,tags:[`autodocs`],component:i,argTypes:{disabled:{control:`boolean`},isLarge:{control:`boolean`}},parameters:{docs:{description:{component:`Use radio buttons when the user can select exactly one option from a group. Avoid long lists of radio buttons (usually no more than 6-8 options). When there are more than two options, stack radio buttons vertically. Use [checkboxes](https://cfpb.github.io/design-system/components/checkboxes) when the user can select more than one option from a group.

Source: https://cfpb.github.io/design-system/components/radio-buttons`}}}},u=`This is optional helper text`,d={name:`Standard radio button`,args:{id:`testRadio`,label:`Standard radio button`,name:`Radio select`},play:async({canvasElement:e})=>{let t=c(e).getByRole(`radio`,{name:/standard radio button/i});await s(()=>a(t).not.toBeChecked()),await o.click(t),await s(()=>a(t).toBeChecked())}},f={name:`Standard radio button with helper text`,args:{...d.args,id:`StandardRadioWithHelper`,helperText:u}},p={name:`Large target area radio button`,args:{...d.args,id:`LargeRadio`,isLarge:!0,label:`Large target area radio button`}},m={name:`Large target area radio button with helper text`,args:{...p.args,id:`LargeRadioWithHelper`,isLarge:!0,helperText:u}},h=[`StandardRadio`,`StandardRadioWithHelper`,`LargeRadio`,`LargeRadioWithHelper`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Standard radio button',
  args: {
    id: 'testRadio',
    label: 'Standard radio button',
    name: 'Radio select',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = canvas.getByRole('radio', { name: /standard radio button/i });
    await waitFor(() => expect(radio).not.toBeChecked());
    await userEvent.click(radio);
    await waitFor(() => expect(radio).toBeChecked());
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Standard radio button with helper text',
  args: {
    ...StandardRadio.args,
    id: 'StandardRadioWithHelper',
    helperText,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Large target area radio button',
  args: {
    ...StandardRadio.args,
    id: 'LargeRadio',
    isLarge: true,
    label: 'Large target area radio button',
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Large target area radio button with helper text',
  args: {
    ...LargeRadio.args,
    id: 'LargeRadioWithHelper',
    isLarge: true,
    helperText,
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as LargeRadio,m as LargeRadioWithHelper,d as StandardRadio,f as StandardRadioWithHelper,h as __namedExportsOrder,l as default};