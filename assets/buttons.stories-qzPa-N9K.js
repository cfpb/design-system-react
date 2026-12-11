import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{r as i,t as a}from"./link-DagDjy4L.js";import{n as o,t as s}from"./button-CQd_vzgN.js";import{n as c,t as l}from"./button-group-1rvRFK4T.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),o(),i(),c(),u=r(),t(),{expect:d,fn:f,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components (Verified)/Buttons`,component:s,tags:[`autodocs`],argTypes:{appearance:{control:`select`},size:{control:`select`},disabled:{control:`boolean`}},parameters:{docs:{description:{component:`Buttons are interactive elements that signal actions. They should be used sparingly as each additional button on a page reduces the visual prominence of a call to action. In contrast, links should lead users to another page or further information.

Source: <a href="https://cfpb.github.io/design-system/components/buttons" target="_blank">https://cfpb.github.io/design-system/components/buttons</a>`}}}},g={args:{label:`Primary`,appearance:`primary`,size:`default`,disabled:!1,isLink:!1,iconLeft:void 0,iconRight:void 0,onClick:f()},play:async({canvasElement:e,args:t})=>{let n=m(e).getByRole(`button`,{name:/primary/i});await p.click(n),await d(t.onClick).toHaveBeenCalledTimes(1)}},_={args:{...g.args,label:`Secondary`,appearance:`secondary`}},v={args:{...g.args,label:`Disabled`,disabled:!0,onClick:f()},play:async({canvasElement:e,args:t})=>{let n=m(e).getByRole(`button`,{name:/disabled/i});await p.click(n),await d(n).toBeDisabled(),await d(t.onClick).not.toHaveBeenCalled()}},y={args:{...g.args,label:`Destructive`,appearance:`warning`}},b={name:`With icon`,args:{...g.args},render:e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)(l,{children:[(0,u.jsx)(s,{...e,label:`Go back`,iconLeft:`left`,appearance:`secondary`}),(0,u.jsx)(s,{...e,label:`Continue`,iconRight:`right`,appearance:`secondary`})]}),(0,u.jsx)(`br`,{}),(0,u.jsx)(s,{iconRight:`upload`,label:`Upload file`})]})},x={name:`With animated icon`,args:{...g.args,label:`Submit your complaint`},render:e=>(0,u.jsx)(s,{...e,iconRight:`updating`})},S={name:`Button group`,render:e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)(l,{children:[(0,u.jsx)(s,{...e,appearance:`secondary`,label:`Go back`,iconLeft:`left`},`Go back`),(0,u.jsx)(s,{...e,label:`Continue`,iconRight:`right`},`Continue`)]}),(0,u.jsx)(`br`,{}),(0,u.jsxs)(l,{children:[(0,u.jsx)(s,{...e,label:`Submit`},`Submit`),(0,u.jsx)(s,{appearance:`warning`,isLink:!0,...e,label:`Clear form`},`Clear form`)]})]})},C={name:`Full-width (on x-small screens)`,args:{...g.args,label:`Full-width`,appearance:`primary`,size:`full`}},w={name:`Button link`,render:e=>(0,u.jsxs)(l,{children:[(0,u.jsx)(a,{isButton:!0,to:`/`,label:`Link styled as a button`,iconRight:`download`}),(0,u.jsx)(s,{isLink:!0,...e,label:`Button styled as a link`,iconRight:`download`},`1`)]})},T=[`Primary`,`Secondary`,`Disabled`,`Destructive`,`StaticIconButtons`,`AnimatedIconButtons`,`ButtonsGroup`,`FullWidthOnSmallScreens`,`ButtonLink`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Primary',
    appearance: 'primary',
    size: 'default',
    disabled: false,
    isLink: false,
    iconLeft: undefined,
    iconRight: undefined,
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /primary/i });

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: 'Secondary',
    appearance: 'secondary',
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: 'Disabled',
    disabled: true,
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /disabled/i });

    await userEvent.click(button);
    await expect(button).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: 'Destructive',
    appearance: 'warning',
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'With icon',
  args: {
    ...Primary.args,
  },
  render: (arguments_) => (
    <>
      <ButtonGroup>
        <Button
          {...arguments_}
          label='Go back'
          iconLeft='left'
          appearance='secondary'
        />
        <Button
          {...arguments_}
          label='Continue'
          iconRight='right'
          appearance='secondary'
        />
      </ButtonGroup>
      <br />
      <Button iconRight='upload' label='Upload file' />
    </>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'With animated icon',
  args: {
    ...Primary.args,
    label: 'Submit your complaint',
  },
  render: (arguments_) => <Button {...arguments_} iconRight='updating' />,
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Button group',
  render: (arguments_) => (
    <>
      <ButtonGroup>
        <Button
          key='Go back'
          {...arguments_}
          appearance='secondary'
          label='Go back'
          iconLeft='left'
        />
        <Button
          key='Continue'
          {...arguments_}
          label='Continue'
          iconRight='right'
        />
      </ButtonGroup>
      <br />
      <ButtonGroup>
        <Button key='Submit' {...arguments_} label='Submit' />
        <Button
          appearance='warning'
          isLink
          key='Clear form'
          {...arguments_}
          label='Clear form'
        />
      </ButtonGroup>
    </>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Full-width (on x-small screens)',
  args: {
    ...Primary.args,
    label: 'Full-width',
    appearance: 'primary',
    size: 'full',
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Button link',
  render: (arguments_) => (
    <ButtonGroup>
      <Link
        isButton
        to='/'
        label='Link styled as a button'
        iconRight='download'
      />
      <Button
        isLink
        key='1'
        {...arguments_}
        label='Button styled as a link'
        iconRight='download'
      />
    </ButtonGroup>
  ),
}`,...w.parameters?.docs?.source}}}})))()}E();export{x as AnimatedIconButtons,w as ButtonLink,S as ButtonsGroup,y as Destructive,v as Disabled,C as FullWidthOnSmallScreens,g as Primary,_ as Secondary,b as StaticIconButtons,T as __namedExportsOrder,h as default};