    // import React, { useState } from "react";
    // import { useDispatch, useSelector } from "react-redux";
    // import { addMatrices, generateMatrices } from "../redux/slice/MatrixSlice";


    // const MatrixApp = () => {
    //     const dispatch = useDispatch();
    //     const { rows, cols, matrixA, matrixB, resultMatrix } = useSelector(
    //         (state) => state.matrix
    //     );

    //     const [inputRows, setInputRows] = useState("");
    //     const [inputCols, setInputCols] = useState("");

    //     const handleGenerate = () => {
    //         const r = parseInt(inputRows);
    //         const c = parseInt(inputCols);
    //         if (r > 0 && c > 0) {
    //             dispatch(generateMatrices({ rows: r, cols: c }));
    //         } else {
    //             alert("Please enter valid positive numbers!");
    //         }
    //     };

    //     const handleAdd = () => {
    //         dispatch(addMatrices());
    //     };

    //     // Render a table for given matrix
    //     const renderTable = (matrix, color) => (
    //         <table
    //             border="1"
    //             style={{
    //                 borderCollapse: "collapse",
    //                 margin: "10px",
    //             }}
    //         >
    //             <tbody>
    //                 {
    //                     matrix.map((row, i) => (
    //                         <tr key={i}>
    //                             {
    //                                 row.map((cell, j) => (
    //                                     <td
    //                                         key={j}
    //                                         style={{
    //                                             width: "40px",
    //                                             height: "40px",
    //                                             textAlign: "center",
    //                                             fontWeight: "bold",
    //                                             color: color,
    //                                         }
    //                                         }
    //                                     >
    //                                         {cell}
    //                                     </td>
    //                                 ))}
    //                         </tr>
    //                     ))
    //                 }
    //             </tbody>
    //         </table>
    //     );

    //     return (
    //         <div style={{ textAlign: "center", padding: "20px", color: "white", background: "white", minHeight: "100vh" }}>
    //             <h1>Matrix Generator</h1>

    //             {/* Input Section */}
    //             <div style={{ marginBottom: "20px" }}>
    //                 <input
    //                     type="number"
    //                     placeholder="Row"
    //                     value={inputRows}
    //                     onChange={(e) => setInputRows(e.target.value)}
    //                     style={{ padding: "5px", marginRight: "10px" }}
    //                 />
    //                 <input
    //                     type="number"
    //                     placeholder="Column"
    //                     value={inputCols}
    //                     onChange={(e) => setInputCols(e.target.value)}
    //                     style={{ padding: "5px", marginRight: "10px" }}
    //                 />
    //                 <button onClick={handleGenerate} style={{ padding: "5px 15px" }}>
    //                     Generate
    //                 </button>
    //             </div>

    //             {/* Two Matrices Side by Side */}
    //             {matrixA.length > 0 && (
    //                 <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "40px" }}>
    //                     <div>
    //                         <h3 style={{ color: "green" }}>Matrix A (i + j)</h3>
    //                         {renderTable(matrixA, "lightgreen")}
    //                     </div>

    //                     <div style={{ fontSize: "30px", color: "white" }}>+</div>

    //                     <div>
    //                         <h3 style={{ color: "red" }}>Matrix B (i * j)</h3>
    //                         {renderTable(matrixB, "red")}
    //                     </div>
    //                 </div>
    //             )}

    //             {/* Add Button */}
    //             {matrixA.length > 0 && (
    //                 <div style={{ marginTop: "20px" }}>
    //                     <button
    //                         onClick={handleAdd}
    //                         style={{
    //                             padding: "8px 20px",
    //                             backgroundColor: "white",
    //                             border: "none",
    //                             cursor: "pointer",
    //                             fontWeight: "bold",
    //                         }}
    //                     >
    //                         Add Matrix
    //                     </button>
    //                 </div>
    //             )}

    //             {/* Result Matrix */}
    //             {resultMatrix.length > 0 && (
    //                 <div style={{ marginTop: "30px" }}>
    //                     <h3 style={{ color: "orange" }}>Result Matrix (A + B)</h3>
    //                     {renderTable(resultMatrix, "orange")}
    //                 </div>
    //             )}
    //         </div>
    //     );
    // };

    // export default MatrixApp;
