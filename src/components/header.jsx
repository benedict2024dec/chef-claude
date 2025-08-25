import "./header.css";
import chefClaudeLogo from "/images/chefclaude.png";
export default function Header() {
  return (
    <header>
      <img src={chefClaudeLogo} />
      <h6>Chef Claude</h6>
    </header>
  );
}
