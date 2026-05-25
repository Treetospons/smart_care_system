import reducer, { login, logout, TAuth } from './auth-slice';

describe('authSlice', () => {
  const initialState: TAuth = { isLogedIn: false, userToken: null };

  it('returns the initial state', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('handles login by storing the token and flag', () => {
    const state = reducer(initialState, login({ userToken: 'abc123' }));
    expect(state).toEqual({ isLogedIn: true, userToken: 'abc123' });
  });

  it('handles logout by clearing the token and flag', () => {
    const loggedIn: TAuth = { isLogedIn: true, userToken: 'abc123' };
    expect(reducer(loggedIn, logout())).toEqual(initialState);
  });
});
