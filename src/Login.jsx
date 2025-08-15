import React from 'react';
import { Link } from 'react-router-dom';
import { GrCart } from "react-icons/gr";
import { Formik } from 'formik';
import axios from 'axios';
import * as Yup from 'yup';

// The validation schema, providing detailed error messages.
const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

export default function Login(props) {
  // This is the login function from your first file.
  // It's placed inside the component to access 'props' for calling setUser.
  const callLoginApi = (values, { setSubmitting }) => {
    axios.post('https://myeasykart.codeyogi.io/login', {
      email: values.email,
      password: values.password
    }).then((response) => {
      console.log("login successfull");
      const { user, token } = response.data;
      localStorage.setItem("token", token);
      // 'props.setUser' is assumed to be passed from your App component.
      if (props.setUser) {
        props.setUser(user);
      }
      setSubmitting(false);
    }).catch((error) => {
      console.log("login failed: ", error);
      // You can add an alert for the user here, e.g., toast.error("Invalid credentials").
      setSubmitting(false);
    });
  };

  return (
    // The background image and layout from your first file have been applied here.
    <div className="bg-[url(https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/40f57d0a-9e8f-4f16-bb72-6cc6a39d37da.png)] min-h-screen w-full flex flex-col items-center justify-start">
      <GrCart className='text-white font-black text-9xl my-24' />

      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={loginSchema}
        onSubmit={callLoginApi} // The login function is now connected to the form's submit event.
      >
        {({ handleSubmit, handleChange, handleBlur, values, errors, touched, isSubmitting }) => (
          // The form's styling is updated to match the theme of your first file.
          <form
            onSubmit={handleSubmit}
            className='p-10 border border-white rounded-xl flex flex-col'
          >
            {/* Email Input */}
            <div className="mb-4">
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                id='email'
                name="email"
                type="email"
                placeholder="Email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className='min-w-52 px-6 py-3 rounded-xl border-4 border-white placeholder-gray-50 text-white bg-transparent focus:outline-none'
              />
              {touched.email && errors.email && <p className='text-red-400 text-xs mt-1'>{errors.email}</p>}
            </div>

            {/* Password Input */}
            <div className="mb-2">
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id='password'
                name="password"
                type="password"
                placeholder="Password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className='min-w-52 px-6 py-3 rounded-xl border-4 border-white placeholder-gray-50 text-white bg-transparent focus:outline-none'
              />
              {touched.password && errors.password && <p className='text-red-400 text-xs mt-1'>{errors.password}</p>}
            </div>

            <p className='text-gray-300 text-xs font-semibold mb-5 mt-2'>New? <Link to="/signup" className='text-white hover:text-gray-300'>click here to signup.</Link></p>

            <button
              type='submit'
              disabled={isSubmitting}
              className='border border-white py-3 text-white font-semibold hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>

            <Link to="/forgot_password" className='text-white hover:text-gray-300 text-sm font-semibold text-right mt-2'>Forgot Password?</Link>
          </form>
        )}
      </Formik>
    </div>
  );
}