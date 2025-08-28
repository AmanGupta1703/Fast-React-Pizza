import { Link } from "react-router-dom";

import { SearchOrder, Username } from "../features";

function Header() {
  return (
    <header className="flex items-center justify-between bg-yellow-400 px-3 py-4 uppercase xl:px-6">
      <Link to="/" className="inline-block tracking-widest">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
