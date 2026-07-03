import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            const res = await api.post("/auth/login", {
                email,
                password,
            });

            // Save JWT Token
            localStorage.setItem("token", res.data.token);

            // Go to Dashboard
            navigate("/dashboard");

        } catch (err) {
            console.log(err);

            alert(
                err.response?.data?.message ||
                "Login Failed"
            );
        }
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "400px" }}>
            <h2 className="text-center mb-4">Login</h2>

            <input
                type="email"
                className="form-control mb-3"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                className="btn btn-primary w-100"
                onClick={login}
            >
                Login
            </button>
        </div>
    );
}

export default Login;