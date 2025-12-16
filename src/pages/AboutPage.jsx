import { NavLink } from "react-router";

export function AboutPage() {
  return (
    <>
      <header className="header">
        <NavLink to="/home">← Назад</NavLink>
      </header>
    </>
  );
}
