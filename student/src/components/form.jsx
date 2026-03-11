import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Updated schema for student feedback
const schema = yup
  .object({
    studentName: yup
      .string()
      .required("Student name is required")
      .min(3, "Minimum 3 characters"),
    studentEmail: yup
      .string()
      .required("Email is required")
      .email("Invalid email format"),
    feedback: yup
      .string()
      .required("Feedback is required")
      .min(10, "Please write at least 10 characters"),
    terms: yup.boolean().oneOf([true], "You must confirm your submission"),
  })
  .required();

export default function FormSection() {
  const [preview, setPreview] = useState(null);
  const [successMessage, setSuccessMessage] = useState(""); // State for submission message

  const {
    register,
    handleSubmit,
    reset, // Added to clear the form after submission
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Updated submit handler
  const onSubmit = (data) => {
    console.log("Feedback Submitted:", data);
    setSuccessMessage(
      "Thank you! Your feedback has been submitted successfully.",
    );
    reset(); // Clear the form fields
    setPreview(null); // Clear the image preview
  };

  return (
    <div style={{ maxWidth: "800px", margin: "3rem auto", padding: "0 1rem" }}>
      <header style={{ marginBottom: "3rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem" }}>Student Feedback</h1>
        <p style={{ color: "#666" }}>Form Handling & Schema Validation</p>
      </header>

      <div style={{ display: "grid", gap: "2rem" }}>
        {/* Feedback Card */}
        <div
          style={{
            border: "1px solid #e5e5e5",
            padding: "2rem",
            borderRadius: "8px",
          }}
        >
          <h3 style={{ marginBottom: "1.5rem" }}>Submit Your Feedback</h3>

          {/* Display success message after form submission */}
          {successMessage && (
            <div
              style={{
                padding: "1rem",
                marginBottom: "1.5rem",
                backgroundColor: "#d4edda",
                color: "#155724",
                borderRadius: "5px",
                border: "1px solid #c3e6cb",
              }}
            >
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ fontSize: "0.85rem", fontWeight: "600" }}>
                STUDENT NAME
              </label>
              <input
                {...register("studentName")}
                placeholder="e.g. Pratyush Singh"
              />
              <p className="error-text">{errors.studentName?.message}</p>
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={{ fontSize: "0.85rem", fontWeight: "600" }}>
                STUDENT EMAIL
              </label>
              <input
                {...register("studentEmail")}
                placeholder="name@university.edu"
              />
              <p className="error-text">{errors.studentEmail?.message}</p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ fontSize: "0.85rem", fontWeight: "600" }}>
                YOUR FEEDBACK
              </label>
              <textarea
                {...register("feedback")}
                placeholder="Write your feedback here..."
                rows="4"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  fontFamily: "inherit",
                }} // Basic styling for textarea to match inputs
              />
              <p className="error-text">{errors.feedback?.message}</p>
            </div>

            <div
              style={{
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <input
                type="checkbox"
                {...register("terms")}
                style={{ width: "auto", margin: 0 }}
              />
              <span style={{ fontSize: "0.9rem" }}>
                I confirm this feedback is genuine
              </span>
            </div>
            {errors.terms && (
              <p className="error-text">{errors.terms.message}</p>
            )}

            <button type="submit" style={{ width: "100%" }}>
              SUBMIT FEEDBACK
            </button>
          </form>
        </div>

        
        </div>
      </div>
    
  );
}
