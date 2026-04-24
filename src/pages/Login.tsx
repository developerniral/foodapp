import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export default function Login() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: LoginSchema,
    onSubmit: async (values) => {
      // In a real app, call API
      console.log('Login values:', values);
      // Mock success
      setAuth({ id: '1', name: 'John Doe', email: values.email }, 'fake-token');
      navigate('/');
    },
  });

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 rounded-[1.5rem] mb-4 shadow-lg shadow-orange-600/20">
            <span className="text-white font-black text-3xl">T</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Welcome Back</h2>
          <p className="text-gray-400 font-medium">Please enter your details to sign in.</p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <div className="space-y-5">
            <div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  className={`w-full bg-gray-50 border ${
                    formik.touched.email && formik.errors.email ? 'border-red-300' : 'border-gray-100'
                  } rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-orange-600 outline-none transition-all`}
                />
              </div>
              {formik.touched.email && formik.errors.email ? (
                <div className="text-red-500 text-xs mt-1.5 ml-4 font-bold">{formik.errors.email}</div>
              ) : null}
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  className={`w-full bg-gray-50 border ${
                    formik.touched.password && formik.errors.password ? 'border-red-300' : 'border-gray-100'
                  } rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-orange-600 outline-none transition-all`}
                />
              </div>
              {formik.touched.password && formik.errors.password ? (
                <div className="text-red-500 text-xs mt-1.5 ml-4 font-bold">{formik.errors.password}</div>
              ) : null}
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded" />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-500 font-medium cursor-pointer">Remember me</label>
            </div>
            <div className="text-sm">
              <Link to="#" className="font-bold text-orange-600 hover:text-orange-700 transition-colors">Forgot password?</Link>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95"
          >
            Sign In
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <div className="relative my-8">
           <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
           <div className="relative flex justify-center text-sm uppercase"><span className="px-4 bg-white text-gray-400 font-bold tracking-widest text-[10px]">Or continue with</span></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button className="flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all font-bold text-gray-600">
              <Chrome className="w-5 h-5 text-red-500" /> Google
           </button>
           <button className="flex items-center justify-center gap-2 py-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all font-bold text-gray-600">
              <Github className="w-5 h-5" /> Github
           </button>
        </div>

        <p className="text-center text-sm font-medium text-gray-500 pt-4">
          Don't have an account?{' '}
          <Link to="/register" className="font-black text-orange-600 hover:text-orange-700 transition-colors">Sign up for free</Link>
        </p>
      </motion.div>
    </div>
  );
}
