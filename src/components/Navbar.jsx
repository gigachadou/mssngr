import { BiPlus } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { HiOutlineHome } from "react-icons/hi";

export default function Navbar() {
    return (
        <div className="navbar">
            <div className="logo">Mssngr</div>
            <div className="navbar_container">
                <button><HiOutlineHome /></button>
                <button><BiPlus /></button>
                <button><CgProfile /></button>
            </div>
        </div>
    )
}