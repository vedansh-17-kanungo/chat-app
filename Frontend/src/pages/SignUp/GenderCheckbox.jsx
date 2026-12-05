const GenderCheckbox = () => {
  return (
    <div className="flex gap-4">
      <div className="form-control">
        <label className="label gap-2 cursor-pointer">
          <span className="label-text text-white">Male</span>
          <input type="checkbox" className="checkbox checkbox-sm border-slate-300" />
        </label>
      </div>
      <div className="form-control">
        <label className="label gap-2 cursor-pointer">
          <span className="label-text text-white">Female</span>
          <input type="checkbox" className="checkbox checkbox-sm border-slate-300" />
        </label>
      </div>
    </div>
  );
};

export default GenderCheckbox;


// const GenderCheckbox = () => {
//   return (
//     <div className="flex gap-4">
//       <div className="form-control">
//         <label className="label gap-2 cursor-pointer">
//           <span className="label-text text-white">Male</span>
//           <input type="checkbox" className="checkbox checkbox-sm border-slate-300" />
//         </label>
//       </div>
//       <div className="form-control">
//         <label className="label gap-2 cursor-pointer">
//           <span className="label-text text-white">Female</span>
//           <input type="checkbox" className="checkbox checkbox-sm border-slate-300" />
//         </label>
//       </div>
//     </div>
//   );
// };

// export default GenderCheckbox;