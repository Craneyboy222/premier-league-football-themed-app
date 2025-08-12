import React from 'react';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { loginUser } from '../store/userSlice';
import { useRouter } from 'next/router';

interface LoginFormInputs {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>();
  const dispatch = useDispatch();
  const router = useRouter();

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      await dispatch(loginUser(data));
      router.push('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Head>
        <title>Login - Premier League App</title>
      </Head>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md">
        <h1 className="text-xl font-bold mb-4">Login</h1>
        <div className="mb-4">
          <label className="block mb-2" htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            className="border p-2 w-full"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email && <p className="text-red-600">{errors.email.message}</p>}
        </div>
        <div className="mb-4">
          <label className="block mb-2" htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            className="border p-2 w-full"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && <p className="text-red-600">{errors.password.message}</p>}
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Login</button>
      </form>
    </div>
  );
};

export default Login;