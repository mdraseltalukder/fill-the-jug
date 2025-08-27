const Jug = ({ fillingWater }) => {
  return (
    <>
      <div
        className="w-full absolute bottom-0  bg-blue-500 opacity-70 wave"
        style={{ height: `${fillingWater}%` }}
      ></div>
    </>
  );
};
export default Jug;
