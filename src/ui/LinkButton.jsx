import { Link } from "react-router-dom";

function LinkButton() {
  return (
    <Link
      to="/menu"
      className="text-sm text-blue-500 transition-colors duration-300 hover:text-blue-600 focus:text-blue-600 focus:outline-none lg:text-base"
    >
      &larr; Back to menu
    </Link>
  );
}

export default LinkButton;
