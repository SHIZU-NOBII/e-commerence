import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Mail, Lock } from "lucide-react";
import { userActions } from "../_action/user.action";
import LoadingSpinner from "./LoadingSpinner";

const AuthModal = () => {
  const dispatch = useDispatch();
  const { isAuthModalOpen, loading } = useSelector((state) => state.user);
  const [formData, setFormData] = useState({
    email: "user@example.com",
    password: "secret123",
  });

  const handleClose = () => {
    dispatch(userActions.toggleAuthModal());
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      userActions.login({
        email: formData.email,
        password: formData.password,
      })
    );
  };

  if (!isAuthModalOpen) return null;

  return (
    <>
      <div className="auth-backdrop" onClick={handleClose} />
      <div className="auth-modal">
        <div className="auth-header">
          <h2>Login</h2>
          <button className="close-btn" onClick={handleClose}>
            <X size={24} />
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <div className="input-wrapper">
              <Mail size={20} className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="input-wrapper">
              <Lock size={20} className="input-icon" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? (
              <>
                <LoadingSpinner size={16} />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="demo-credentials">
          <p>
            <strong>Demo Credentials:</strong>
          </p>
          <p>Email: user@example.com</p>
          <p>Password: secret123</p>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
