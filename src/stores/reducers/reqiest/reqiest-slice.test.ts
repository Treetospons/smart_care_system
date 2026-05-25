import reducer, { add, clear, TInitialRequest } from './reqiest-slice';
import { TRequest } from '~/modules/request/models/request-model';

describe('reqiestSlice', () => {
  const initialState: TInitialRequest = { data: [] };
  const item: TRequest = { id: '1', title: 'หัวข้อ', description: 'รายละเอียด' };

  it('returns the initial state', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('appends an item with add', () => {
    const state = reducer(initialState, add(item));
    expect(state.data).toEqual([item]);
  });

  it('keeps existing items when adding more', () => {
    const second: TRequest = { id: '2', title: 'a', description: 'b' };
    const state = reducer({ data: [item] }, add(second));
    expect(state.data).toEqual([item, second]);
  });

  it('empties the list with clear', () => {
    expect(reducer({ data: [item] }, clear())).toEqual(initialState);
  });
});
