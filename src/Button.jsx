export default function Button({
  increase,
  decrease,
  reset,
  numberOfFours,
  numberOfSix,
}) {
  return (
    <div className="my-5">
      <button onClick={increase} className="">
        Increase
      </button>
      <button onClick={decrease} className="mx-3">
        Decrease
      </button>
      <button onClick={reset} className="">
        Reset
      </button>
      <button onClick={numberOfFours} className="mx-3">
        +4
      </button>
      <button onClick={numberOfSix} className="">
        +6
      </button>
    </div>
  );
}
