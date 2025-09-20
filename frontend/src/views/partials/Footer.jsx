import "../../App.css"
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer>
            <div className="mt-100 py-3 mb-md-0 mb-0 bg-dark text-center">
                <div className="text-primary-hover text-white text-center">
                    <Link className="text-center text-decoration-none text-white   " to="/" />
                    DevDiary | Made with ❤️ by Abhay
                </div>
            </div>
        </footer>
    );
}

export default Footer;
