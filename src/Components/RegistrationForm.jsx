import { useState } from "react";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  role: "",
};

const RegisterForm = () => {
  const [formData, setFormData] = useState(initialFormData);

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    role: false,
  });

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";

        if (!/^[A-Za-z\s]{2,50}$/.test(value.trim())) {
          return "Invalid name format";
        }

        return "";

      case "email":
        if (!value.trim()) return "Email is required";

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
          return "Invalid email format";
        }

        return "";

      case "phone":
        if (!value.trim()) return "Phone number is required";

        if (value.length !== 10) {
          return "Invalid phone number, it should be exactly 10 digits";
        }

        return "";

      case "role":
        if (!value) return "Please select an option";

        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhoneChange = (e) => {
    const onlyNumbers = e.target.value
      .replace(/\D/g, "")
      .slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      phone: onlyNumbers,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allTouched = {
      name: true,
      email: true,
      phone: true,
      role: true,
    };

    setTouched(allTouched);

    const hasErrors = Object.entries(formData).some(
      ([name, value]) => validateField(name, value) !== ""
    );

    if (hasErrors) return;

    alert("Successfully registered!");

    setFormData(initialFormData);

    setTouched({
      name: false,
      email: false,
      phone: false,
      role: false,
    });
  };

  const nameError =
    touched.name && validateField("name", formData.name);

  const emailError =
    touched.email && validateField("email", formData.email);

  const phoneError =
    touched.phone && validateField("phone", formData.phone);

  const roleError =
    touched.role && validateField("role", formData.role);

  const isFormValid =
    validateField("name", formData.name) === "" &&
    validateField("email", formData.email) === "" &&
    validateField("phone", formData.phone) === "" &&
    validateField("role", formData.role) === "";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* Name */}
      <div>
        <label className="mb-2 block text-[16px] font-medium text-[#232323]">
          Full Name <span className="text-red-500">*</span>
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your full name"
          className={`h-[48px] w-full rounded-lg border px-4 text-[17.5px] outline-none transition ${
            nameError
              ? "border-red-500"
              : "border-[#D9D9D9] focus:border-[#4048C8]"
          }`}
        />

        {nameError && (
          <p className="mt-0 absolute text-[13px] text-red-500">
            {nameError}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="mb-2 block text-[16px] font-medium text-[#232323]">
          Email address <span className="text-red-500">*</span>
        </label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your email address"
          className={`h-[48px] w-full rounded-lg border px-4 text-[17.5px] outline-none transition ${
            emailError
              ? "border-red-500"
              : "border-[#D9D9D9] focus:border-[#4048C8]"
          }`}
        />

        {emailError && (
          <p className="mt-0 absolute text-[13px] text-red-500">
            {emailError}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label className="mb-2 block text-[16px] font-medium text-[#232323]">
          Phone Number <span className="text-red-500">*</span>
        </label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handlePhoneChange}
          onBlur={handleBlur}
          placeholder="Enter your phone number"
          className={`h-[48px] w-full rounded-lg border px-4 text-[17.5px] outline-none transition ${
            phoneError
              ? "border-red-500"
              : "border-[#D9D9D9] focus:border-[#4048C8]"
          }`}
        />

        {phoneError && (
          <p className="mt-0 absolute text-[13px] text-red-500">
            {phoneError}
          </p>
        )}
      </div>

      {/* Role */}
      <div>
        <label className="mb-3 block text-[16px] font-medium text-[#232323]">
          What describes you best{" "}
          <span className="text-red-500">*</span>
        </label>

        <div className="space-y-3">
          {/* Student */}
          <label className="flex cursor-pointer items-center gap-4">
            <input
              type="radio"
              name="role"
              value="student"
              checked={formData.role === "student"}
              onChange={handleChange}
              onBlur={handleBlur}
              className="peer sr-only"
            />

            <span
              className="
                relative h-5 w-5 rounded-full border-2
                border-[#BDBDBD]
                transition-all
                peer-checked:border-[#ED0331]
                peer-checked:after:absolute
                peer-checked:after:left-1/2
                peer-checked:after:top-1/2
                peer-checked:after:h-2.5
                peer-checked:after:w-2.5
                peer-checked:after:-translate-x-1/2
                peer-checked:after:-translate-y-1/2
                peer-checked:after:rounded-full
                peer-checked:after:bg-[#ED0331]
              "
            />

            <span className="text-[18px] text-[#232323]">
              Student
            </span>
          </label>

          {/* Working Professional */}
          <label className="flex cursor-pointer items-center gap-4">
            <input
              type="radio"
              name="role"
              value="working"
              checked={formData.role === "working"}
              onChange={handleChange}
              onBlur={handleBlur}
              className="peer sr-only"
            />

            <span
              className="
                relative h-5 w-5 rounded-full border-2
                border-[#BDBDBD]
                transition-all
                peer-checked:border-[#ED0331]
                peer-checked:after:absolute
                peer-checked:after:left-1/2
                peer-checked:after:top-1/2
                peer-checked:after:h-2.5
                peer-checked:after:w-2.5
                peer-checked:after:-translate-x-1/2
                peer-checked:after:-translate-y-1/2
                peer-checked:after:rounded-full
                peer-checked:after:bg-[#ED0331]
              "
            />

            <span className="text-[18px] text-[#232323]">
              Working Professional
            </span>
          </label>
        </div>

        {roleError && (
          <p className="mt-2 text-[13px] text-red-500">
            {roleError}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!isFormValid}
        className={`flex h-[44px] w-full mt-8 items-center justify-center rounded-[8px] px-[20px] py-[12px] text-[18px] font-semibold uppercase transition sm:h-[54px] sm:text-[20px] ${
      isFormValid
  ? "cursor-pointer bg-[#ff94aa] text-white hover:bg-[#ffb1c0]"
  : "cursor-not-allowed bg-[#ff829b] hover:bg-[#ffb4c2] text-white"
        }`}
      >
        SIGN UP
      </button>
    </form>
  );
};

export default RegisterForm;