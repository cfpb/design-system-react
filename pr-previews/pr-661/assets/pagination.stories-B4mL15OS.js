import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BBPpYFU7.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{i,n as a,r as o,t as s}from"./use-pagination-D-hpw3xP.js";var c,l,u,d;function f(){return(f=e((()=>{c=1,l=2,u=e=>Array.from({length:e},(e,t)=>[`A${t+c}`,`B${t+c}`]),d=e=>{let t=`____PLACEHOLDER____`,n=[],r=JSON.stringify(e,(e,r)=>typeof r==`function`?(n.push(r),t):r,l);return r=r.replaceAll(RegExp(`"${t}"`,`g`),()=>String(n.shift()??``)),r}})))()}var p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),s(),f(),p=r(),t(),{expect:m,fn:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components (Verified)/Pagination`,tags:[`autodocs`],component:o},y=1,b=20,x=40,S={name:`Default pagination`,args:{page:b,pageCount:x,onClickPrevious:h(),onClickNext:h()},play:async({canvasElement:e,args:t})=>{let n=_(e),r=n.getByRole(`button`,{name:/next/i}),i=n.getByRole(`button`,{name:/previous/i});await g.click(r),await m(t.onClickNext).toHaveBeenCalledTimes(1),await g.click(i),await m(t.onClickPrevious).toHaveBeenCalledTimes(1)}},C={name:`Previous button disabled on first page`,args:{page:y,pageCount:x}},w={name:`Next button disabled on last page`,args:{page:x,pageCount:x}},T={name:`usePagination`,parameters:{docs:{description:{story:`A custom hook to manage paginated data and generate props for the Pagination component. The hook internally tracks pagination state and provides event handlers to update this state.`}}},render:()=>{let e=u(6),[t,n]=a({rows:e,perPage:2,startPage:1});return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`h4`,{children:`Calling the hook`}),(0,p.jsxs)(`pre`,{children:[`const [visibleRows, paginationProperties] = usePagination({
`,`	startPage: 1,
`,`	perPage: 2,
`,`\trows: ${JSON.stringify(e)}\n`,`});`]})]}),(0,p.jsx)(`br`,{}),(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`h4`,{children:[`Output: `,(0,p.jsx)(`code`,{children:`visibleRows`})]}),(0,p.jsx)(`pre`,{children:JSON.stringify(t)})]}),(0,p.jsx)(`br`,{}),(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`h4`,{children:[`Output: `,(0,p.jsx)(`code`,{children:`paginationProperties`})]}),(0,p.jsx)(`pre`,{children:d(n)})]}),(0,p.jsx)(`br`,{}),(0,p.jsx)(o,{...n})]})}},E=[`Base`,`PreviousDisabledAtMinPage`,`NextDisabledAtMaxPage`,`UsePagination`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Default pagination',
  args: {
    page: MIDDLE_PAGE,
    pageCount: MAX_PAGE,
    onClickPrevious: fn(),
    onClickNext: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const nextButton = canvas.getByRole('button', { name: /next/i });
    const previousButton = canvas.getByRole('button', { name: /previous/i });

    await userEvent.click(nextButton);
    await expect(args.onClickNext).toHaveBeenCalledTimes(1);

    await userEvent.click(previousButton);
    await expect(args.onClickPrevious).toHaveBeenCalledTimes(1);
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Previous button disabled on first page',
  args: {
    page: FIRST_PAGE,
    pageCount: MAX_PAGE,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Next button disabled on last page',
  args: {
    page: MAX_PAGE,
    pageCount: MAX_PAGE,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'usePagination',
  parameters: {
    docs: {
      description: {
        story:
          'A custom hook to manage paginated data and generate props for the Pagination component. The hook internally tracks pagination state and provides event handlers to update this state.',
      },
    },
  },
  render: (): JSX.Element => {
    const START_PAGE = 1;
    const PER_PAGE = 2;
    const ROW_COUNT = 6;

    const paginationRows = generateTestRows(ROW_COUNT);

    const usePaginationArguments = {
      rows: paginationRows,
      perPage: PER_PAGE,
      startPage: START_PAGE,
    };

    const [visibleRows, paginationProperties] = usePagination(
      usePaginationArguments,
    );

    return (
      <>
        <div>
          <h4>Calling the hook</h4>
          <pre>
            {\`const [visibleRows, paginationProperties] = usePagination({\\n\`}
            {\`\\tstartPage: \${START_PAGE},\\n\`}
            {\`\\tperPage: \${PER_PAGE},\\n\`}
            {\`\\trows: \${JSON.stringify(paginationRows)}\\n\`}
            {\`});\`}
          </pre>
        </div>
        <br />
        <div>
          <h4>
            Output: <code>visibleRows</code>
          </h4>
          <pre>{JSON.stringify(visibleRows)}</pre>
        </div>
        <br />
        <div>
          <h4>
            Output: <code>paginationProperties</code>
          </h4>
          <pre>{stringify(paginationProperties)}</pre>
        </div>
        <br />
        <Pagination {...paginationProperties} />
      </>
    );
  },
}`,...T.parameters?.docs?.source}}}})))()}D();export{S as Base,w as NextDisabledAtMaxPage,C as PreviousDisabledAtMinPage,T as UsePagination,E as __namedExportsOrder,v as default};