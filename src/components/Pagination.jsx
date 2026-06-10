// import { useState, useContext } from "react";
// import PaginationContext from "../context/PaginationContext";

// export default function Pagination() {
//   const {pageNo, setPageNo} = useContext(PaginationContext);
//   return (
//     <section className="bg-gray-400 mt-4 flex p-4 gap-8  justify-center text-2xl font-extrabold ">
//       {pageNo > 1 && (
//         <div className="cursor-pointer" onClick={() => setPageNo(pageNo - 1)}>
//           <i class="fa-solid fa-arrow-left"></i>
//         </div>
//       )}
//       <div>{pageNo}</div>
//       <div className="cursor-pointer" onClick={() => setPageNo(pageNo + 1)}>
//         <i class="fa-solid fa-arrow-right"></i>
//       </div>
//     </section>
//   );
// }

import {useSelector, useDispatch } from 'react-redux';
import paginationSlice from "../redux/paginationSlice";

const actions = paginationSlice.actions;


export default function Pagination() {
  const { pageNo } = useSelector((store)=>store.paginationState);
  const dispatch = useDispatch();
  console.log('PageNo', pageNo);
  return (
    <section className="bg-gray-400 mt-4 flex p-4 gap-8  justify-center text-2xl font-extrabold ">
      {pageNo > 1 && (
        <div className="cursor-pointer" onClick={() => dispatch(actions.handlePrev())}>
          <i class="fa-solid fa-arrow-left"></i>
        </div>
      )}
      <div>{pageNo}</div>
      <div className="cursor-pointer" onClick={() => dispatch(actions.handleNext())}>
        <i class="fa-solid fa-arrow-right"></i>
      </div>
    </section>
  );
}
