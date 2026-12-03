import '@testing-library/jest-dom';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { Expandable } from './expandable';
import { ExpandableGroup } from './expandable-group';

const renderGroup = (headers: string[], isAccordion = false) => (
  <ExpandableGroup groupId='test-group' accordion={isAccordion}>
    {headers.map((header) => (
      <Expandable key={header} header={header}>
        <p>{`${header} content`}</p>
      </Expandable>
    ))}
  </ExpandableGroup>
);

const expectAllInitialized = (): void => {
  for (const button of screen.getAllByRole('button')) {
    expect(button).toHaveAttribute('aria-expanded', 'false');
  }
  for (const content of screen.getAllByTestId('expandable-content')) {
    expect(content).toHaveClass('u-hidden');
  }
};

const headerButton = (header: string): HTMLElement =>
  screen.getByRole('button', { name: new RegExp(header) });

// The design system sets aria-expanded when the max-height transition ends.
// jsdom does not fire that event, so finish the same event the DS listens for.
const finishOpenTransition = (header: string): void => {
  const content = screen
    .getAllByTestId('expandable-content')
    .find((element) => within(element).queryByText(`${header} content`));
  if (!content) {
    throw new Error(`Missing content for ${header}`);
  }
  const style = content.style as CSSStyleDeclaration & {
    WebkitTransition?: string;
  };
  const eventName =
    style.WebkitTransition === undefined
      ? 'transitionend'
      : 'webkitTransitionEnd';
  content.dispatchEvent(
    new TransitionEvent(eventName, {
      propertyName: 'max-height',
      bubbles: true,
    }),
  );
};

describe('<ExpandableGroup />', () => {
  it('initializes the expandables it renders with', () => {
    render(renderGroup(['First', 'Second']));
    expectAllInitialized();
  });

  it.each([false, true])(
    'initializes expandables added after mount (accordion: %s)',
    (isAccordion) => {
      const { rerender } = render(renderGroup(['First'], isAccordion));
      rerender(renderGroup(['First', 'Second', 'Third'], isAccordion));
      expectAllInitialized();
    },
  );

  it('closes the open item when a late-added accordion item opens', () => {
    const { rerender } = render(renderGroup(['First'], true));
    rerender(renderGroup(['First', 'Second'], true));

    fireEvent.click(headerButton('First'));
    finishOpenTransition('First');
    expect(headerButton('First')).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(headerButton('Second'));
    expect(headerButton('First')).toHaveAttribute('aria-expanded', 'false');
    finishOpenTransition('Second');
    expect(headerButton('Second')).toHaveAttribute('aria-expanded', 'true');
  });

  it('initializes expandables that are re-added after being removed', () => {
    const { rerender } = render(renderGroup(['First', 'Second'], true));
    rerender(renderGroup(['First'], true));
    rerender(renderGroup(['First', 'Second'], true));
    expectAllInitialized();
  });
});
