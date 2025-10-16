import React, { useState } from "react";

export default function Subscribe(props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setSuccessMessage("");
      setError(null);
      
      const response = await fetch("https://reqres.in/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          name: email.split("@")[0], 
        }),
      });

      const data = await response.json();
      
      setTimeout(() => {
        setLoading(false);
        setSuccessMessage("Subscribed Successfully!");
        setError(null);
        setEmail("");
      }, 200);
      
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

    } catch (error) {
      console.error("Subscription error:", error);
      setLoading(false);
      setError("Some Error Occurred. Please try again.");
    }
  };

  return (
    <div 
      style={{
        background: props.darkMode === "dark" 
          ? "linear-gradient(to bottom right, #1e1b4b, #312e81, #1e3a8a)" 
          : "linear-gradient(to bottom right, #7c3aed, #9333ea, #4338ca)",
        minHeight: "calc(100vh - 56px)",
        transition: "background 0.3s ease",
        paddingTop: "80px",
        paddingBottom: "50px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <form 
        onSubmit={handleSearch}
        style={{ 
          borderRadius: "16px", 
          boxShadow: props.darkMode === "dark" 
            ? "0 10px 30px rgba(139, 92, 246, 0.3)" 
            : "0 10px 30px rgba(255, 255, 255, 0.2)", 
          padding: "40px", 
          backgroundColor: props.darkMode === "dark" ? "#2d2a5e" : "rgba(255, 255, 255, 0.95)", 
          width: "90%",
          maxWidth: "600px",
          color: props.darkMode === "dark" ? "white" : "black",
          transition: "all 0.3s ease",
          backdropFilter: "blur(10px)"
        }}
      >
        <div className="mb-3">
          <label
            htmlFor="exampleInputEmail1"
            className="form-label"
            style={{
              fontFamily: "Space Mono, monospace",
              fontSize: "clamp(24px, 5vw, 32px)",
              color: props.darkMode === "dark" ? "#e0e7ff" : "#1e1b4b",
              width: "100%",
              textAlign: "center",
              fontWeight: "bold",
              marginBottom: "30px",
              display: "block"
            }}
          >
            Enter Your Email Address
          </label>
          
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            value={email}
            aria-describedby="emailHelp"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: "16px",
              backgroundColor: props.darkMode === "dark" ? "#3f3a7a" : "white",
              color: props.darkMode === "dark" ? "white" : "black",
              border: props.darkMode === "dark" ? "2px solid #6366f1" : "2px solid #e5e7eb",
              borderRadius: "8px",
              transition: "all 0.3s ease",
              outline: "none"
            }}
            onFocus={(e) => {
              e.target.style.borderColor = props.darkMode === "dark" ? "#8b5cf6" : "#7c3aed";
              e.target.style.boxShadow = props.darkMode === "dark" 
                ? "0 0 0 3px rgba(139, 92, 246, 0.2)" 
                : "0 0 0 3px rgba(124, 58, 237, 0.2)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = props.darkMode === "dark" ? "#6366f1" : "#e5e7eb";
              e.target.style.boxShadow = "none";
            }}
            required
          />
          
          <div
            id="emailHelp"
            className="form-text"
            style={{
              fontFamily: "Space Mono, monospace",
              fontSize: "14px",
              color: props.darkMode === "dark" ? "#c7d2fe" : "#4b5563",
              marginTop: "12px",
              textAlign: "center"
            }}
          >
            We'll never share your email with anyone else.
          </div>
          
          {successMessage && (
            <div 
              className="alert alert-success" 
              role="alert" 
              style={{ 
                marginTop: "20px",
                borderRadius: "8px",
                fontFamily: "Space Mono, monospace"
              }}
            >
              {successMessage}
            </div>
          )}
          
          {error && (
            <div 
              className="alert alert-danger" 
              role="alert" 
              style={{ 
                marginTop: "20px",
                borderRadius: "8px",
                fontFamily: "Space Mono, monospace"
              }}
            >
              {error}
            </div>
          )}
          
          <button
            type="submit"
            className="btn btn-primary"
            style={{
              fontFamily: "Space Mono, monospace",
              fontWeight: "bold",
              fontSize: "16px",
              color: "white",
              width: "100%",
              marginTop: "24px",
              padding: "12px",
              backgroundColor: props.darkMode === "dark" ? "#6366f1" : "#7c3aed",
              border: "none",
              borderRadius: "8px",
              transition: "all 0.3s ease",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.backgroundColor = props.darkMode === "dark" ? "#8b5cf6" : "#9333ea";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 12px rgba(124, 58, 237, 0.4)";
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = props.darkMode === "dark" ? "#6366f1" : "#7c3aed";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
            disabled={loading}
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </div>
      </form>
    </div>
  );
}