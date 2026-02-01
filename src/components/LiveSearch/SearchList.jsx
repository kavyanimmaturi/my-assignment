import { useState } from "react";
import "./SearchList.css";

const SearchList = () => {
   const listOfNames = [
     "Ammu",
     "Kavya",
     "Pavan",,
     "Delhi",
     "Hyderabad",
     "TajMahal",
     "Mangoes",
     "Goa",
     "Tea"
   ];

   const[searchItem,setSearchItem] = useState("");

   const filterNames = listOfNames.filter((name) =>
     name.toLowerCase().includes(searchItem.toLowerCase())
  );


  return (
    <div className="search-cont">
        <h1 className="search-tile">Live Search Bar</h1>

        <input type="text"
          placeholder="Enter text here..."
          value={searchItem}
          onChange={(event) => setSearchItem(event.target.value)}
          className="search-input"
        />

        <ul className="search-items-cont">
            {filterNames.length > 0 ? (
                filterNames.map((name,index) => (
                    <li key={index} className="items-list">{name}</li>
                ))
            ):(
                <p className="error-text">No matches found!!</p>
            )}
        </ul>
    </div>
  )
}

export default SearchList
