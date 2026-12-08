import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./checkbox-C7_bzkUS.js";import{n as o,t as s}from"./fieldset-CCTPjCbb.js";import{n as c,t as l}from"./radio-button-SCW1e5sv.js";var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),o(),c(),u=r(),t(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components (Draft)/Fieldsets`,tags:[`autodocs`],component:s,argTypes:{legend:{control:`text`},legendHelperText:{control:`text`},isInline:{control:`boolean`}},parameters:{docs:{description:{component:`
The fieldset component is used to group several controls as well as labels within a web form. A fieldset includes a legend, block helper text (if necessary), labels, and a set of controls, such as checkboxes or radio buttons.

Source: https://cfpb.github.io/design-system/components/fieldsets
`}}}},g=`Use block helper text for instructions.`,_={name:`With checkboxes`,args:{legend:`Basic legend`,legendHelperText:g},render:e=>(0,u.jsx)(`form`,{className:`o-form`,children:(0,u.jsx)(`div`,{className:`o-form__group`,children:(0,u.jsxs)(s,{...e,children:[(0,u.jsx)(a,{id:`fieldset-checkbox-1`,name:`test_checkbox`,label:`Label`}),(0,u.jsx)(a,{id:`fieldset-checkbox-2`,name:`test_checkbox`,label:`Label`})]})})}),play:async({canvasElement:e})=>{let t=m(e).getAllByRole(`checkbox`);await p(()=>d(t[0]).not.toBeChecked()),await p(()=>d(t[1]).not.toBeChecked()),await f.click(t[0]),await p(()=>d(t[0]).toBeChecked()),await d(t[1]).not.toBeChecked(),await f.click(t[1]),await p(()=>d(t[1]).toBeChecked()),await d(t[0]).toBeChecked()}},v={name:`With radio buttons`,args:{legend:`Basic legend`,legendHelperText:g},render:e=>(0,u.jsx)(`form`,{className:`o-form`,children:(0,u.jsx)(`div`,{className:`o-form__group`,children:(0,u.jsxs)(s,{...e,children:[(0,u.jsx)(l,{id:`fieldset-radio-1`,name:`test_radio`,label:`Label`}),(0,u.jsx)(l,{id:`fieldset-radio-2`,name:`test_radio`,label:`Label`})]})})}),play:async({canvasElement:e})=>{let t=m(e).queryAllByRole(`radio`,{name:/label/i}),n=t[0],r=t[1];await p(()=>d(n).not.toBeChecked()),await p(()=>d(r).not.toBeChecked()),await f.click(n),await p(()=>d(n).toBeChecked()),await d(r).not.toBeChecked(),await f.click(r),await p(()=>d(r).toBeChecked()),await d(n).not.toBeChecked()}},y={name:`Large target area with checkboxes`,args:{legend:`Basic legend`,legendHelperText:g},render:e=>(0,u.jsx)(`form`,{className:`o-form`,children:(0,u.jsx)(`div`,{className:`o-form__group`,children:(0,u.jsxs)(s,{...e,children:[(0,u.jsx)(a,{id:`fieldset-checkbox-lg-1`,name:`test_checkbox_lg`,label:`Label`,isLarge:!0}),(0,u.jsx)(a,{id:`fieldset-checkbox-lg-2`,name:`test_checkbox_lg`,label:`Label`,isLarge:!0}),(0,u.jsx)(a,{id:`fieldset-checkbox-lg-3`,name:`test_checkbox_lg`,label:`Label`,isLarge:!0}),(0,u.jsx)(a,{id:`fieldset-checkbox-lg-4`,name:`test_checkbox_lg`,label:`Label`,isLarge:!0})]})})})},b={name:`Large target area with radio buttons`,args:{legend:`Basic legend`,legendHelperText:g},render:e=>(0,u.jsx)(`form`,{className:`o-form`,children:(0,u.jsx)(`div`,{className:`o-form__group`,children:(0,u.jsxs)(s,{...e,children:[(0,u.jsx)(l,{id:`fieldset-radio-lg-1`,name:`test_radio_lg`,label:`Label`,isLarge:!0,value:`1`}),(0,u.jsx)(l,{id:`fieldset-radio-lg-2`,name:`test_radio_lg`,label:`Label`,isLarge:!0,value:`0`}),(0,u.jsx)(l,{id:`fieldset-radio-lg-3`,name:`test_radio_lg`,label:`Label`,isLarge:!0,value:`0`}),(0,u.jsx)(l,{id:`fieldset-radio-lg-4`,name:`test_radio_lg`,label:`Label`,isLarge:!0,value:`0`})]})})})},x=[`WithCheckboxes`,`WithRadioButtons`,`LargeTargetWithCheckboxes`,`LargeTargetWithRadioButtons`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'With checkboxes',
  args: {
    legend: 'Basic legend',
    legendHelperText,
  },
  render: (arguments_) => (
    <form className='o-form'>
      <div className='o-form__group'>
        <Fieldset {...arguments_}>
          <Checkbox
            id='fieldset-checkbox-1'
            name='test_checkbox'
            label='Label'
          />
          <Checkbox
            id='fieldset-checkbox-2'
            name='test_checkbox'
            label='Label'
          />
        </Fieldset>
      </div>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkboxes = canvas.getAllByRole('checkbox');

    await waitFor(() => expect(checkboxes[0]).not.toBeChecked());
    await waitFor(() => expect(checkboxes[1]).not.toBeChecked());

    await userEvent.click(checkboxes[0]);
    await waitFor(() => expect(checkboxes[0]).toBeChecked());
    await expect(checkboxes[1]).not.toBeChecked();

    await userEvent.click(checkboxes[1]);
    await waitFor(() => expect(checkboxes[1]).toBeChecked());
    await expect(checkboxes[0]).toBeChecked();
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'With radio buttons',
  args: {
    legend: 'Basic legend',
    legendHelperText,
  },
  render: (arguments_) => (
    <form className='o-form'>
      <div className='o-form__group'>
        <Fieldset {...arguments_}>
          <RadioButton id='fieldset-radio-1' name='test_radio' label='Label' />
          <RadioButton id='fieldset-radio-2' name='test_radio' label='Label' />
        </Fieldset>
      </div>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radioButtons = canvas.queryAllByRole('radio', { name: /label/i });
    const radioA = radioButtons[0];
    const radioB = radioButtons[1];

    await waitFor(() => expect(radioA).not.toBeChecked());
    await waitFor(() => expect(radioB).not.toBeChecked());

    await userEvent.click(radioA);
    await waitFor(() => expect(radioA).toBeChecked());
    await expect(radioB).not.toBeChecked();

    await userEvent.click(radioB);
    await waitFor(() => expect(radioB).toBeChecked());
    await expect(radioA).not.toBeChecked();
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Large target area with checkboxes',
  args: {
    legend: 'Basic legend',
    legendHelperText,
  },
  render: (arguments_) => (
    <form className='o-form'>
      <div className='o-form__group'>
        <Fieldset {...arguments_}>
          <Checkbox
            id='fieldset-checkbox-lg-1'
            name='test_checkbox_lg'
            label='Label'
            isLarge
          />
          <Checkbox
            id='fieldset-checkbox-lg-2'
            name='test_checkbox_lg'
            label='Label'
            isLarge
          />
          <Checkbox
            id='fieldset-checkbox-lg-3'
            name='test_checkbox_lg'
            label='Label'
            isLarge
          />
          <Checkbox
            id='fieldset-checkbox-lg-4'
            name='test_checkbox_lg'
            label='Label'
            isLarge
          />
        </Fieldset>
      </div>
    </form>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Large target area with radio buttons',
  args: {
    legend: 'Basic legend',
    legendHelperText,
  },
  render: (arguments_) => (
    <form className='o-form'>
      <div className='o-form__group'>
        <Fieldset {...arguments_}>
          <RadioButton
            id='fieldset-radio-lg-1'
            name='test_radio_lg'
            label='Label'
            isLarge
            value='1'
          />
          <RadioButton
            id='fieldset-radio-lg-2'
            name='test_radio_lg'
            label='Label'
            isLarge
            value='0'
          />
          <RadioButton
            id='fieldset-radio-lg-3'
            name='test_radio_lg'
            label='Label'
            isLarge
            value='0'
          />
          <RadioButton
            id='fieldset-radio-lg-4'
            name='test_radio_lg'
            label='Label'
            isLarge
            value='0'
          />
        </Fieldset>
      </div>
    </form>
  ),
}`,...b.parameters?.docs?.source}}}})))()}S();export{y as LargeTargetWithCheckboxes,b as LargeTargetWithRadioButtons,_ as WithCheckboxes,v as WithRadioButtons,x as __namedExportsOrder,h as default};