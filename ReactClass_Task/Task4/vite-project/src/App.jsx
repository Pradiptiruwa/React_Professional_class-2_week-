
import { useSelector, useDispatch } from "react-redux";

import {
  increment,
  decrement,
  incrementByFive,
  decrementByFive,
} from "./redux/slices/counterSlice";

function App() {
  const count = useSelector((state) => state.counter.count);

  const dispatch = useDispatch();

  return (
    <div className="app">
      <div className="counter-card">

        <h1>Redux Counter</h1>

        <p className="subtitle">
          React + Redux Toolkit
        </p>

        <div className="count-section">
          <p>Current Count</p>

          <h2>{count}</h2>
        </div>

        <div className="buttons">
          <button
            className="decrease"
            onClick={() => dispatch(decrement())}
          >
            −1
          </button>

          <button
            className="increase"
            onClick={() => dispatch(increment())}
          >
            +1
          </button>
        </div>

        <div className="buttons">
          <button
            className="decrease"
            onClick={() => dispatch(decrementByFive())}
          >
            −5
          </button>

          <button
            className="increase"
            onClick={() => dispatch(incrementByFive())}
          >
            +5
          </button>
        </div>

        <p className="footer-text">
          Powered by Redux
        </p>

      </div>
    </div>
  );
}

export default App;
