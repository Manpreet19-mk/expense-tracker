export default function Navbar() {
    return (
        <nav className="nav">
            <h3>Expense Tracker</h3>
            <button onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/login";
            }}>
                Logout
            </button>
        </nav>
    );
}
