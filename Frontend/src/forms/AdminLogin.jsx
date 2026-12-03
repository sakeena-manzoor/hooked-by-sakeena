import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { adminLoginAxiosFunction } from "../services/api.js";

const adminLoginSchema = z.object({
  adminEmail: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  adminPassword: z.string().min(1, "Password is required"),
});

function AdminLogin() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(adminLoginSchema) });

  async function handleAdminLoginSubmit(data) {
    try {
      const response = await adminLoginAxiosFunction(data);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      navigate("/admin/data", { replace: true });
    } catch (error) {
      console.error("Error logging in admin:", error);
      alert(error.response?.data?.message || "Failed to log in.");
    }
  }

  return (
    <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
      <h3 className="mb-4">Admin Login</h3>
      <form onSubmit={handleSubmit(handleAdminLoginSubmit)}>
        <div className="mb-3">
          <label htmlFor="adminEmail" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="adminEmail"
            autoComplete="username"
            {...register("adminEmail")}
          />
          {errors.adminEmail && <span className="text-danger">{errors.adminEmail.message}</span>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminPassword" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="adminPassword"
            autoComplete="current-password"
            {...register("adminPassword")}
          />
          {errors.adminPassword && <span className="text-danger">{errors.adminPassword.message}</span>}
        </div>
        <button type="submit" className="btn btn-brand">Log In</button>
      </form>
    </div>
  );
}

export default AdminLogin;
