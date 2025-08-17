# React Redux Demo Project

## 1. Redux Basics Explained

### Store
The **store** is like a central database for your app. It holds the state (data).

### Reducer
A **reducer** is a pure function that decides how the state should change based on an action.  
Think of it as rules for modifying the store.

### Action
An **action** is just a plain object describing "what happened". Example: `{ type: 'INCREMENT' }`.

### Dispatcher
We don’t directly change the store. Instead, we **dispatch** an action. Redux takes care of applying the reducer.

### Selector
A **selector** is a function that reads a specific part of the state from the store.

### Middleware
Middleware sits between dispatching an action and the reducer. Commonly used for logging or async tasks.  
Example: `redux-thunk` lets you write async logic.

### Slice (Redux Toolkit)
Redux Toolkit combines actions + reducers into one file called a **slice**, making code cleaner.

### Async Thunks
For API calls or async work, we use `createAsyncThunk` in Redux Toolkit.

---

## 2. How This Project Uses Redux

1. **Store** → Configured in `store.js` using `configureStore`.
2. **Reducer** → Defined in `counterSlice.js` (`increment`, `decrement`, `reset`).
3. **Action** → Created automatically by `createSlice`.
4. **Dispatch** → We call `dispatch(increment())` in `Counter.js` when clicking the button.
5. **Selector** → `useSelector((state) => state.counter.value)` reads the counter value.
6. **Middleware (Async)** → We used `createAsyncThunk` to fetch a random number from an API.
7. **Slice** → The whole counter logic lives inside `counterSlice.js`.

---

## 3. Run the Project

```bash
# Install dependencies
npm install

# Start development server
npm start
