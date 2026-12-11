import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./react-Dl6wxFMh.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,t as o}from"./icon-CzYTEGxR.js";import{n as s,t as c}from"./text-input-DaMp3X_c.js";import{n as l,t as u}from"./button-CQd_vzgN.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),d=r(),l(),a(),s(),f=i(),t(),{expect:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Components (Verified)/Text inputs/Text input`,tags:[`autodocs`],component:c,argTypes:{isFullWidth:{control:`boolean`},isDisabled:{control:`boolean`}}},_={args:{name:`Enabled`,id:`Enabled`,value:`Enabled`,type:`text`},play:async({canvasElement:e})=>{let t=h(e).getByRole(`textbox`);await p(t).toHaveValue(`Enabled`),await m.click(t),await p(t).toHaveFocus()}},v={args:{..._.args,name:`Hover`,id:`Hover`,value:`Hover`},render:e=>(0,f.jsx)(c,{...e,className:`hover`})},y={args:{..._.args,name:`Focus`,id:`Focus`,value:`Focus`},render:e=>(0,f.jsx)(c,{...e,className:`focus`})},b={args:{..._.args,value:`Disabled`,name:`Disabled`,id:`Disabled`,disabled:!0}},x={args:{..._.args,value:`Success`,name:`Success`,id:`Success`,status:`success`}},S={args:{..._.args,value:`Warning`,name:`Warning`,id:`Warning`,status:`warning`}},C={args:{..._.args,value:`Error`,name:`Error`,id:`Error`,status:`error`}},w={name:`Full width`,args:{..._.args,value:`Input text`,name:`fullWidth`,id:`fullWidth`,isFullWidth:!0}},T={name:`Search input`,argTypes:{isFullWidth:{control:!1}},args:{..._.args,value:``,placeholder:`Enter your search term(s)`,name:`SearchInput`,id:`SearchInput`,type:`search`},render:e=>{let{value:t=``,...n}=e,[r,i]=(0,d.useState)(t);return(0,f.jsx)(`form`,{onSubmit:e=>{e.preventDefault()},onReset:()=>i(``),children:(0,f.jsxs)(`div`,{className:`o-search-input`,children:[(0,f.jsxs)(`div`,{className:`o-search-input__input`,children:[(0,f.jsx)(`label`,{htmlFor:`SearchInput`,className:`o-search-input__input-label`,"aria-label":`Search for a term`,children:(0,f.jsx)(o,{name:`search`})}),(0,f.jsx)(c,{...n,value:r,onChange:e=>i(e.target.value)}),(0,f.jsx)(`button`,{type:`reset`,"aria-label":`Clear search`,title:`Clear search`,children:(0,f.jsx)(o,{name:`error`})})]}),(0,f.jsx)(u,{type:`submit`,"aria-label":`Search for term(s)`,label:`Search`})]})})}},E=[`Enabled`,`Hover`,`Focus`,`Disabled`,`Success`,`Warning`,`Error`,`FullWidth`,`SearchInput`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Enabled',
    id: 'Enabled',
    value: 'Enabled',
    type: 'text',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await expect(input).toHaveValue('Enabled');
    await userEvent.click(input);
    await expect(input).toHaveFocus();
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Enabled.args,
    name: 'Hover',
    id: 'Hover',
    value: 'Hover',
  },
  render: (_arguments) => <TextInput {..._arguments} className='hover' />,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Enabled.args,
    name: 'Focus',
    id: 'Focus',
    value: 'Focus',
  },
  render: (_arguments) => <TextInput {..._arguments} className='focus' />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Enabled.args,
    value: 'Disabled',
    name: 'Disabled',
    id: 'Disabled',
    disabled: true,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Enabled.args,
    value: 'Success',
    name: 'Success',
    id: 'Success',
    status: 'success',
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Enabled.args,
    value: 'Warning',
    name: 'Warning',
    id: 'Warning',
    status: 'warning',
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Enabled.args,
    value: 'Error',
    name: 'Error',
    id: 'Error',
    status: 'error',
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: {
    ...Enabled.args,
    value: 'Input text',
    name: 'fullWidth',
    id: 'fullWidth',
    isFullWidth: true,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Search input',
  argTypes: {
    isFullWidth: { control: false },
  },
  args: {
    ...Enabled.args,
    value: '',
    placeholder: 'Enter your search term(s)',
    name: 'SearchInput',
    id: 'SearchInput',
    type: 'search',
  },
  render: (arguments_) => {
    const { value: initialValue = '', ...restArguments } =
      arguments_ as TextInputProperties & {
        value: string;
      };
    const [value, setValue] = useState(initialValue);
    return (
      <form
        onSubmit={(event_) => {
          event_.preventDefault();
        }}
        onReset={() => setValue('')}
      >
        <div className='o-search-input'>
          <div className='o-search-input__input'>
            <label
              htmlFor='SearchInput'
              className='o-search-input__input-label'
              aria-label='Search for a term'
            >
              <Icon name='search' />
            </label>
            <TextInput
              {...restArguments}
              value={value}
              onChange={(event_) => setValue(event_.target.value)}
            />
            <button type='reset' aria-label='Clear search' title='Clear search'>
              <Icon name='error' />
            </button>
          </div>
          <Button
            type='submit'
            aria-label='Search for term(s)'
            label='Search'
          />
        </div>
      </form>
    );
  },
}`,...T.parameters?.docs?.source}}}})))()}D();export{b as Disabled,_ as Enabled,C as Error,y as Focus,w as FullWidth,v as Hover,T as SearchInput,x as Success,S as Warning,E as __namedExportsOrder,g as default};