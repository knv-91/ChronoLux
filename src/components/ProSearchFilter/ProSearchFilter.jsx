import Select from "react-select";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import "./proSearchFilter.css";

export default function ProSearchFilter({
  search,setSearch,
  priceRange,setPriceRange,
  brandFilter,setBrandFilter,
  strapFilter,setStrapFilter,
  dialFilter,setDialFilter
}){

  const brandOptions = [
    {value:"Omega",label:"Omega"},
    {value:"Rado",label:"Rado"},
    {value:"Tissot", label:"Tissot"}
  ];

  const toggleArray = (value,setter,state)=>{
    if(state.includes(value))
      setter(state.filter(x=>x!==value));
    else
      setter([...state,value]);
  };

  return(
    <div className="pro-filter">

      {/* Search */}
      <input
        className="search-input"
        placeholder="Search luxury watches..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      {/* Brand Select */}
      <div className="mt-4">
        <p className="filter-title">Brand</p>

        <Select
          options={brandOptions}
          isMulti
          placeholder="Select Brands"
          onChange={(selected)=>{
            setBrandFilter(selected ? selected.map(x=>x.value):[]);
          }}
          classNamePrefix="react-select"
        />
      </div>

      {/* Dual Price Slider */}
      <div className="mt-4">
        <p className="filter-title">
          Price ₹{priceRange[0]} — ₹{priceRange[1]}
        </p>

        <Slider
          range
          min={0}
          max={1500000}
          step={5000}
          value={priceRange}
          onChange={(val)=>setPriceRange(val)}
        />
      </div>

      {/* Strap Type */}
      <div className="mt-4">
        <p className="filter-title">Strap Type</p>

        {["Leather","Stainless Steel","Fabric","Rubber"].map(s=>(
          <label key={s} className="check">
            <input
              type="checkbox"
              onChange={()=>toggleArray(s,setStrapFilter,strapFilter)}
            />
            {s}
          </label>
        ))}
      </div>

      {/* Dial Color */}
      <div className="mt-4">
        <p className="filter-title">Dial Color</p>

        <div className="dial-swatches">
          {["Black","Blue","White","Green","Gold","Purple"].map(d=>(
            <span
              key={d}
              className={`swatch ${d.toLowerCase()}`}
              onClick={()=>toggleArray(d,setDialFilter,dialFilter)}
            />
          ))}
        </div>
      </div>

    </div>
  );
}