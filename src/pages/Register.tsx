import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Name too short').required('Full name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

export default function Register() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: RegisterSchema,
    onSubmit: async (values) => {
      // In a real app, call API
      console.log('Register values:', values);
      // Mock success
      setAuth({ id: '1', name: values.name, email: values.email }, 'fake-token');
      navigate('/');
    },
  });

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full space-y-8 bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gray-100"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 rounded-[1.5rem] mb-4 shadow-lg shadow-orange-600/20">
            <span className="text-white font-black text-3xl">T</span>
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">Create Account</h2>
          <p className="text-gray-400 font-medium">Join our community of over <span className="text-orange-600">10k+ foodies</span>.</p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Full Name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  className={`w-full bg-gray-50 border ${
                    formik.touched.name && formik.errors.name ? 'border-red-300' : 'border-gray-100'
                  } rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-orange-600 outline-none transition-all`}
                />
              </div>
              {formik.touched.name && formik.errors.name ? (
                <div className="text-red-500 text-xs mt-1.5 ml-4 font-bold">{formik.errors.name}</div>
              ) : null}
            </div>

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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

            <div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.confirmPassword}
                  className={`w-full bg-gray-50 border ${
                    formik.touched.confirmPassword && formik.errors.confirmPassword ? 'border-red-300' : 'border-gray-100'
                  } rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-orange-600 outline-none transition-all`}
                />
              </div>
              {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
                <div className="text-red-500 text-xs mt-1.5 ml-4 font-bold">{formik.errors.confirmPassword}</div>
              ) : null}
            </div>
          </div>

          <div className="flex items-center px-2">
             <input required id="terms" name="terms" type="checkbox" className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded" />
             <label htmlFor="terms" className="ml-2 block text-sm text-gray-500 font-medium">
                I agree to the <Link to="#" className="text-orange-600 font-bold hover:underline">Terms of Service</Link> and <Link to="#" className="text-orange-600 font-bold hover:underline">Privacy Policy</Link>
             </label>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95"
          >
            Create My Account
            <ArrowRight className="w-6 h-6" />
          </button>
        </form>

        <p className="text-center text-gray-500 font-medium">
          Already a member?{' '}
          <Link to="/login" className="font-black text-orange-600 hover:text-orange-700 transition-colors">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
}
