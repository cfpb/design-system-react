import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{i,n as a,r as o,t as s}from"./expandable-group-Bsnyr03l.js";async function c(e){return new Promise(t=>{setTimeout(t,e)})}var l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),a(),l=r(),t(),{expect:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components (Verified)/Expandables`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:`
Expandables are components that have additional content that can be opened (expanded) and closed (collapsed). They can appear on their own or in groups. They may be helpful for FAQ sections, schedules, and for conserving vertical space by collapsing secondary information on mobile devices.

Source: https://cfpb.github.io/design-system/components/expandables
`}}}},h=(0,l.jsxs)(`p`,{children:[`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque ipsa voluptatibus soluta nobis unde quisquam temporibus magnam debitis quidem. Ducimus ratione corporis nesciunt earum vel est quaerat blanditiis dolore ipsa?\xA0`,(0,l.jsx)(`a`,{href:`./?path=/story/components-expandable--default`,children:`Lorem link`})]}),g=({accordion:e})=>(0,l.jsxs)(`p`,{children:[`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque ipsa voluptatibus soluta nobis unde quisquam temporibus magnam debitis quidem. Ducimus ratione corporis nesciunt earum vel est quaerat blanditiis dolore ipsa?\xA0`,(0,l.jsx)(`a`,{href:`./?path=/story/components-expandablegroup--${e?`accordion`:`default`}`,children:`Lorem link`})]}),_={name:`Single`,args:{header:`Expandable label`,children:h}},v={name:`Padded`,args:{..._.args,header:`Expandable label`,isPadded:!0}},y={name:`Open on load`,args:{..._.args,header:`Expandable label`,openOnLoad:!0}},b={name:`Group`,render:e=>(0,l.jsx)(s,{...e,children:[`label`,`label`,`label`].map((t,n)=>(0,l.jsx)(o,{header:`Expandable ${t}`,inAccordion:e.accordion,children:(0,l.jsx)(g,{accordion:e.accordion})},`item-${t}-${n}`))}),play:async({canvasElement:e,step:t})=>{let n=1e3,r={timeout:n},i=(await p(e).findAllByTitle(`Expandable label`))[0],a=e=>{u(i.ariaExpanded).toBe(e)};await t(`Starts out collapsed`,async()=>{await f(()=>a(`false`),r)}),await t(`Click to expanded`,async()=>{await d.click(i),await f(()=>a(`true`),r),await c(n)}),await t(`Click to collapse`,async()=>{await d.click(i),await f(()=>a(`false`),r)})},args:{groupId:`DefaultGroup`}},x={...b,args:{accordion:!0,groupId:`AccordionGroup`}},S=[`Default`,`PaddedExpandable`,`OpenOnLoad`,`DefaultExpandableGroup`,`Accordion`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Single',
  args: {
    header: 'Expandable label',
    children: Content,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Padded',
  args: {
    ...Default.args,
    header: 'Expandable label',
    isPadded: true,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Open on load',
  args: {
    ...Default.args,
    header: 'Expandable label',
    openOnLoad: true,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Group',
  render: (arguments_: ExpandableGroupArguments) => (
    <ExpandableGroup {...arguments_}>
      {['label', 'label', 'label'].map((value, index) => (
        <Expandable
          key={\`item-\${value}-\${index}\`}
          header={\`Expandable \${value}\`}
          inAccordion={arguments_.accordion}
        >
          <ContentForGroup accordion={arguments_.accordion} />
        </Expandable>
      ))}
    </ExpandableGroup>
  ),
  play: async ({ canvasElement, step }) => {
    // Setup
    const timeout = 1000;
    const options = { timeout };
    const canvas = within(canvasElement);
    const allElements = await canvas.findAllByTitle('Expandable label');

    // get the first one
    const element = allElements[0];

    // Helpers
    const expectAriaExpanded = (expandedState: string) => {
      void expect(element.ariaExpanded).toBe(expandedState);
    };

    // Test
    await step('Starts out collapsed', async () => {
      await waitFor(() => expectAriaExpanded('false'), options);
    });

    await step('Click to expanded', async () => {
      await userEvent.click(element);
      await waitFor(() => expectAriaExpanded('true'), options);
      await sleep(timeout);
    });

    await step('Click to collapse', async () => {
      await userEvent.click(element);
      await waitFor(() => expectAriaExpanded('false'), options);
    });
  },
  args: {
    groupId: 'DefaultGroup',
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...DefaultExpandableGroup,
  args: {
    accordion: true,
    groupId: 'AccordionGroup',
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Accordion,_ as Default,b as DefaultExpandableGroup,y as OpenOnLoad,v as PaddedExpandable,S as __namedExportsOrder,m as default};