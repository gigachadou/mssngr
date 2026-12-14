import { BiPlus, BiSearch } from "react-icons/bi";
import { CgMail, CgProfile } from "react-icons/cg";
import { HiOutlineHome } from "react-icons/hi";
import { useNavigate } from "react-router";

export default function Navbar() {
    const navigate = useNavigate();
    return (
        <div className="navbar">
            <div className="logo">Mssngr</div>
            <div className="navbar_container">
                <button onClick={() => navigate("home")}><HiOutlineHome /></button>
                <button onClick={() => navigate("dms")}><CgMail /></button>
                <button onClick={() => navigate("search")}><BiSearch /></button>
                <button onClick={() => navigate("addPost")}><BiPlus /></button>
                <button onClick={() => navigate("profile")}><CgProfile /></button>
            </div>
        </div>
    )
}