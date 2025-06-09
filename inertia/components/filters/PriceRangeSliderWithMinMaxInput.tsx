export default function PriceRangeSliderWithMinMaxInput() {
  return (
    <div className="w-100 rounded-sm bg-white p-5">
      <header>
        <h2>Price Range</h2>
        <p>Use slider or enter min and max price</p>
      </header>
      <div className="price-input">
        <div className="field">
          <span>Min</span>
          <input type="number" className="input-min" value="2500" />
        </div>
        <div className="separator">-</div>
        <div className="field">
          <span>Max</span>
          <input type="number" className="input-max" value="7500" />
        </div>
      </div>
      <div className="relative h-1.25 rounded-sm bg-neutral-300">
        <div className="absolute right-1/4 left-1/4 h-1.25 rounded-sm bg-blue-500"></div>
      </div>
      <div className="relative">
        <input
          type="range"
          className="range-min absolute -top-1.25 h-1.25 w-full appearance-none bg-none"
          min="0"
          max="10000"
          value="2500"
        />
        <input
          type="range"
          className="range-max absolute -top-1.25 h-1.25 w-full appearance-none bg-none"
          min="0"
          max="10000"
          value="7500"
        />
      </div>
    </div>
  );
}
