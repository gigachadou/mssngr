import { BiPlus, BiSearch } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { HiOutlineHome } from "react-icons/hi";
import { useNavigate } from "react-router";

export default function Navbar() {
    const navigate = useNavigate();
    return (
        <div className="navbar">
            <div className="logo">Mssngr</div>
            <div className="navbar_container">
                <button onClick={() => navigate("search")}><BiSearch /></button>
                <button><HiOutlineHome /></button>
                <button><BiPlus /></button>
                <button><CgProfile /></button>
            </div>
        </div>
    )
}