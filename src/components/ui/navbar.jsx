import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { setSearchItem } from "../../app/dashboardSlice";
import { useDispatch } from "react-redux";
export function Navbar() {
  const navigator = useNavigate();
  const dispatch = useDispatch();
  return (
    <header className="w-full border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Left */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-lg font-semibold">
            MyApp
          </Link>

          <nav className="hidden md:flex items-center gap-4 text-sm">
            <Link
              to="/features"
              className="text-muted-foreground hover:text-foreground"
            >
              Features
            </Link>
            <Link
              to="/pricing"
              className="text-muted-foreground hover:text-foreground"
            >
              Pricing
            </Link>
            <Link
              to="/about"
              className="text-muted-foreground hover:text-foreground"
            >
              About
            </Link>
          </nav>
          <input
            className="border-2 border-black rounded-[18px] p-1 pl-3 flex "
            placeholder="Serach"
            type="text"
            onChange={(e) => dispatch(setSearchItem(e.target.value))}
          />
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          <Button onClick={() => navigator("/login")} variant="ghost">
            Login
          </Button>
          <Button onClick={() => navigator("/register")}>Sign up</Button>
        </div>
      </div>
    </header>
  );
}
