import { useState } from "react";

export default function MultiProgressBar() {
  const [values, setValues] = useState([0, 0, 0]);

  const intValues = (num) => Math.min(100, Math.max(0, num));

  const onHandleChange = (index, e) => {
    let val = parseInt(e.target.value || "");
    val = intValues(val);


    const updatedValues = [...values];
    updatedValues[index] = val;
    setValues(updatedValues);
  };

  const averageVal = 
    values.reduce((acc, v) => acc + v, 0) / values.length;

  const setColor = (percent) => {
    if (percent < 40) return "#FF0000";
    if (percent > 70) return "#f1c40f"

    return "#2ecc71";
  }


  return (
    <div style={styles.progressContainer}>
      <h1 style={styles.h1}>Progress Bar Input</h1>

      {values.map((val, i) => (
        <input style={styles.input}
          key={i}
          type="number"
          value={val}
          min="0"
          max="100"
          onChange={(e) => onHandleChange(i, e)}

        />
      ))}
      <div style={styles.progressBar}>
        <div
          style={{
            ...styles.fill,
            width: `${averageVal}%`,
            background: setColor(averageVal),
          }}
        >
          {Math.round(averageVal)}%
        </div>
      </div>
      <h2 style={styles.subTitle}>Sub Bars</h2>

      {values.map((val, i) => (
        <div key={i} style={styles.subBar}>
          <div
            style={{
              ...styles.fill,
              width: `${val}%`,
              background: setColor(val),
            }}
          >
           {val}%
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  progressContainer: {
    width: "400px",
    textAlign: "center",
    backgroundColor: "white",
    marginLeft: "150px ",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0.0)",
    padding:"18px",
  },

  input: {
    width: "80px",
    margin: "6px",
    padding: "6px",

  },
  progressBar: {
    height: "30px",
    background: "#eee",
    borderRadius: "8px",
    overflow: "hidden",
    marginTop: "20px",
    margin:"20px auto",
   
  },
  h1: {
    backgroundImage: "linear-gradient(45deg, #6be585, #dd3e54)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textFillColor: "transparent",
    color: "#f3ec78",
  },
  subBar:{
     height:"20px",
     borderRadius:"20px",
     overflow:"hidden",
     marginTop:"10px",
     display:"flex",
    
    
  },
  fill:{
    height:"100%",
    color:"#000",
    alignItems:"center",
    justifyContent:"center",
    transition:"width 0.4s ease-in-out",
    fontWeight:"bold",
     
  },
  subTitle:{
    backgroundImage: "linear-gradient(45deg, #ee4ed4, #dd3e54)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textFillColor: "transparent",
    color: "#f3ec78",
    fontWeight:"700",
    fontSize:"28px",
  }
};
