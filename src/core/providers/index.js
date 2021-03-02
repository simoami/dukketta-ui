
import React from 'react'

/**
 * Example:
 *  import Context1 from './context1';
 *  import Context2 from './context2';
 *  import Context3 from './context3';
 *  ...
 *  import Context15 from './context15';
 *
 *  const MyComponent = (props) => {
 *    // const value1..15 = ... get the values from somewhere ;
 *
 *    return compose(
 *      [
 *        [Context1, value1],
 *        [Context2, value2],
 *        [Context3, value3],
 *        ...
 *        [Context15, value15],
 *      ],
 *      <SomeSubComponent/>
 *    );
 *  }
 *
 * @param {*} contexts The context to attach
 * @param {*} children The child element(s) to wrap
 */
export const composeProviders = (contexts, children) =>
  contexts.reduce((acc, [Context, value]) => {
    return (
      <Context.Provider value={value}>
        {acc}
      </Context.Provider>
    )
  }, children)
