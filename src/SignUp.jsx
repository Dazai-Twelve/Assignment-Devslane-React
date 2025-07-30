import React from 'react'
import { Link } from 'react-router-dom'
import * as Yup from 'yup'
import { useFormik } from 'formik';

function SignUp() {

  function signupApi(values) {
    console.log(values.email, values.password, values.username)
  }

  const schema = Yup.object().shape({
    email: Yup.string().email().required(),
    password: Yup.string().min(8).required(),
    username: Yup.string().required()
  })

  const { handleSubmit, values, handleChange, errors, handleBlur, touched, isValid } = useFormik({
    initialValues: {
      email: "",
      password: "",
      username: "",
    },
    onSubmit: signupApi,
    validationSchema: schema,
  })

  return (
    <div >
      <div className='justify-center flex bg-blue-300'>
        <Link to="/"><img src="../public/logo.png" className="md:w-40 w-32" /></Link>
      </div>
      <div className='md:flex justify-center mb-4 bg-blue-300 shadow-lg p-6'>
        <form onSubmit={handleSubmit} className='md:auto flex flex-col justify-center text-center border-2 border-white rounded-md m-4 items-center'>
          <h1 className='text-4xl'>Username</h1>
          <input 
          onBlur={handleBlur}
           name='username' 
           value={values.username} 
           onChange={handleChange} 
           type='text' 
           autoComplete="username" 
           required className='border-2 border-yellow-400 rounded m-2 font-Qwitcher text-3xl' 
           placeholder='username' />

          <h1 className='text-4xl '>Email</h1>
          <input 
          onBlur={handleBlur} 
          name='email' 
          value={values.email} 
          onChange={handleChange} 
          id='email' 
          autoComplete="email" 
          required type="email" 
          className='border-2 border-yellow-400 rounded m-2 font-Qwitcher text-3xl' 
          placeholder='Email' />

          {touched.email && errors.email && 
          <div className='text-yellow-500 rounded font-Shadows text-2xl p-2' >
            {errors.email}
            </div>}

          <h1 className='text-4xl'>Password</h1>
          <input 
          onBlur={handleBlur} 
          name='password' 
          value={values.password} 
          onChange={handleChange} 
          id='password' 
          autoComplete='current-password' 
          type="password" 
          className='border-2 border-yellow-400 rounded m-2 font-Qwitcher text-3xl' 
          placeholder='password' />

          {touched.password && errors.password && (<div className='text-yellow-500 rounded font-Shadows text-2xl p-2' >{errors.password}</div>)}

          <button disabled={!isValid} type='submit' className='disabled:bg-neutral-700 disabled:hover:none bg-yellow-400 p-2 hover:bg-sky-500 text-2xl font-Dancing rounded-lg m-2'>CONTINUE</button>
        </form >
      </div>

      <div className='border-t-2 border-slate-500 mx-4'></div>

      <div className='flex md:flex-row flex-col justify-center mb-4 items-center'>
        <h1 className='flex md:flex-row flex-col items-center text-3xl text-blue-400 font-Pacifico'>Login</h1>
        <Link to='/log-in' className='text-yellow-400 mx-2 underline font-Shadows text-3xl hover:italic'> <h1>Click Here</h1> </Link>
      </div>
    </div>
  )
}


export default SignUp



