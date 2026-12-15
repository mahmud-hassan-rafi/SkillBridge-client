import { useAppContext } from "@hooks/ContextHook";

const PayButton = ({ loading, stripe, courseData }) => {
  const { calculateActualPrice } = useAppContext();
  console.log("state of loading", loading);

  return (
    <button
      type="submit"
      onClick={(e) => e.stopPropagation()}
      disabled={!stripe || loading}
      className="w-full bg-black text-white py-2 rounded cursor-pointer"
    >
      {loading ? "Processing..." : `Pay $${calculateActualPrice(courseData)}`}
    </button>
  );
};

export default PayButton;
