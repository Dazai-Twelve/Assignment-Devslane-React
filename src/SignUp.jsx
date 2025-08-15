import React from 'react';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import axios from 'axios'; 
function SignUp(props) {
    function signupApi(values, { setSubmitting }) {
        axios.post('https://myeasykart.codeyogi.io/signup', {
            fullName: values.username,
            email: values.email,
            password: values.password
        }).then((response) => {
            const { user, token } = response.data;
            localStorage.setItem("token", token);
            if (props.setUser) {
                props.setUser(user);
            }
            setSubmitting(false);
        }).catch((error) => {
            console.log("Signup failed: ", error);
            setSubmitting(false);
        });
    }

    const schema = Yup.object().shape({
        email: Yup.string().email().required(),
        password: Yup.string().min(8).required(),
        username: Yup.string().required()
    });

    const { handleSubmit, values, handleChange, errors, handleBlur, touched, isSubmitting } = useFormik({
        initialValues: {
            email: "",
            password: "",
            username: "",
        },
        onSubmit: signupApi,
        validationSchema: schema,
    });

    return (
        <div className="flex items-center justify-center w-full min-h-screen bg-gray-100">
            <div className="flex flex-col p-8 bg-white rounded-md shadow-md w-full max-w-md">
                <Link to="/" className="flex justify-center mb-4">
                    <img src="/logo.png" alt="SnowDen Logo" className="w-32" />
                </Link>
                <h1 className="self-center mb-6 text-3xl font-bold text-blue-600">Sign Up for SnowDen@Shop</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <input
                            onBlur={handleBlur}
                            name="username"
                            value={values.username}
                            onChange={handleChange}
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                            placeholder="Username"
                        />
                        {touched.username && errors.username && (
                            <div className="mt-1 text-sm text-red-600">{errors.username}</div>
                        )}
                    </div>
                    <div>
                        <input
                            onBlur={handleBlur}
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            id="email"
                            required
                            type="email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                            placeholder="Email"
                        />
                        {touched.email && errors.email && (
                            <div className="mt-1 text-sm text-red-600">{errors.email}</div>
                        )}
                    </div>
                    <div>
                        <input
                            onBlur={handleBlur}
                            name="password"
                            value={values.password}
                            onChange={handleChange}
                            id="password"
                            type="password"
                            required
                            className="w-full px-3 py-2 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                            placeholder="Password"
                        />
                        {touched.password && errors.password && (
                            <div className="mt-1 text-sm text-red-600">{errors.password}</div>
                        )}
                    </div>
                    <button
                        disabled={isSubmitting}
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    >
                        {isSubmitting ? "Signing up..." : "CONTINUE"}
                    </button>
                </form>
                <div className="border-t mt-6 pt-4 text-center">
                    <span className="text-gray-600">Already have an account?</span>
                    <Link to="/login" className="text-blue-500 ml-2 hover:underline font-semibold">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default SignUp;