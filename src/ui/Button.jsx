import { Link } from "react-router-dom";

function Button({
  type,
  to,
  disabled,
  buttonType = "button",
  onClick,
  children,
}) {
  const base =
    "inline-block cursor-pointer rounded-full bg-yellow-400 font-semibold uppercase transition-all duration-300 hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed";

  const className = {
    primary: base + " px-4 py-3 text-sm md:px-6 md:py-4",
    round: base + " px-2.5 py-1 text-sm",
    small: base + " px-3 py-2 text-xs md:px-3.5 md:py-2.5",
    secondary:
      "inline-block cursor-pointer rounded-full border border-stone-300 px-4 py-2 font-medium text-stone-400 uppercase hover:bg-stone-300 hover:text-stone-700 focus:bg-stone-300 focus:text-stone-700 focus:ring-2 focus:ring-stone-300 focus:ring-offset-2 transition-all duration-300 focus:outline-none md:px-5 md:py-3",
  };

  if (to) {
    return (
      <Link to={to} className={className[type]}>
        {children}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} type={buttonType} className={className[type]}>
        {children}
      </button>
    );
  }

  if (buttonType) {
    return (
      <button disabled={disabled} type={buttonType} className={className[type]}>
        {children}
      </button>
    );
  }

  return <button className={className[type]}>{children}</button>;
}

export default Button;
