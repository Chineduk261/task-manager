import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {api} from "../Api/api";


function login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); 

    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }
        try {
            const response = await api.post("/users/login", {
                email,
                password
            });
            const user = response.data;
            localStorage.setItem("userId", user.id);
            localStorage.setItem("name", user.name);
            navigate("/tasks");
        } catch (error) {
           const data = error.response.data;
              setError(data.message || "Login failed. Please try again.");
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow-md w-full max-w-sm"
            >
                <h2 className="text-2xl font-bold mb-4">Login</h2>

                {error && (
                    <p className="text-red-500 mb-4">{error}</p>
                )}

                <div className="flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border rounded py-2 px-4"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border rounded py-2 px-4"
                    />

                    <button
                        type="submit"
                        className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                    >
                        Login
                    </button>
                    <p className="text-sm text-gray-600 mt-2">
                        Don't have an account?{" "}
                        <span
                            onClick={() => navigate("/register")}
                            className="text-blue-500 hover:underline cursor-pointer"
                        >
                            Register
                        </span>
                    </p>
                </div>
            </form>
        </div>
    )
}
    export default login;
