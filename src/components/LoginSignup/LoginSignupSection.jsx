import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function LoginSection() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('login');
  const [userType, setUserType] = useState('customer');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Sync tab with route
  useEffect(() => {
    if (location.pathname === '/register') {
      setActiveTab('register');
    } else if (location.pathname === '/login') {
      setActiveTab('login');
    }
  }, [location.pathname]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    navigate(tab === 'login' ? '/login' : '/register');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    console.log('Registration Data:', {
      fullName,
      username,
      email,
      password,
      userType
    });
    // TODO: Add API call here
    alert(`Registration submitted!\nFull Name: ${fullName}\nUsername: ${username}\nEmail: ${email}\nUser Type: ${userType}`);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-8 py-16">
      <div className="max-w-[500px] mx-auto bg-white rounded-[15px] border border-[#ececec] shadow-sm p-8">
        {/* Tab Headers - Centered */}
        <div className="flex justify-center gap-8 mb-6 border-b border-[#ececec]">
          <button
            onClick={() => handleTabChange('login')}
            className={`font-['Quicksand',sans-serif] font-bold text-[28px] pb-3 transition-colors ${activeTab === 'login'
              ? 'text-[#3bb77e] border-b-2 border-[#3bb77e]'
              : 'text-[#7e7e7e]'
              }`}
          >
            Login
          </button>
          <button
            onClick={() => handleTabChange('register')}
            className={`font-['Quicksand',sans-serif] font-bold text-[28px] pb-3 transition-colors ${activeTab === 'register'
              ? 'text-[#3bb77e] border-b-2 border-[#3bb77e]'
              : 'text-[#7e7e7e]'
              }`}
          >
            Register
          </button>
        </div>

        {/* Login Form */}
        {activeTab === 'login' && (
          <div>
            <p className="font-['Lato',sans-serif] text-[#7e7e7e] text-[14px] leading-[22px] mb-6 text-center">
              If you have an account, sign in with your username or email address.
            </p>

            <form className="space-y-5">
              {/* Username/Email Field */}
              <div>
                <label className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[20px] block mb-2">
                  Username or email address <span className="text-[#3bb77e]">*</span>
                </label>
                <input
                  type="text"
                  className="w-full h-[50px] px-4 border border-[#ececec] rounded-[8px] font-['Lato',sans-serif] text-[14px] text-[#253d4e] focus:border-[#3bb77e] focus:outline-none transition-colors"
                  placeholder="Enter your username or email"
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[20px] block mb-2">
                  Password <span className="text-[#3bb77e]">*</span>
                </label>
                <input
                  type="password"
                  className="w-full h-[50px] px-4 border border-[#ececec] rounded-[8px] font-['Lato',sans-serif] text-[14px] text-[#253d4e] focus:border-[#3bb77e] focus:outline-none transition-colors"
                  placeholder="Enter your password"
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-[18px] h-[18px] border border-[#ececec] rounded-[4px] accent-[#3bb77e] cursor-pointer"
                  />
                  <span className="font-['Lato',sans-serif] text-[#253d4e] text-[13px]">
                    Remember me
                  </span>
                </label>
                <a
                  href="#"
                  className="font-['Lato',sans-serif] text-[#3bb77e] text-[13px] hover:underline"
                >
                  Lost your password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-[50px] bg-[#3bb77e] text-white font-['Quicksand',sans-serif] font-bold text-[16px] rounded-[8px] hover:bg-[#2fa56a] transition-colors"
              >
                Log in
              </button>
            </form>
          </div>
        )}

        {/* Register Form */}
        {activeTab === 'register' && (
          <div>
            <p className="font-['Lato',sans-serif] text-[#7e7e7e] text-[14px] leading-[22px] mb-6 text-center">
              There are many advantages to creating an account: the payment process is faster, shipment tracking is possible and much more.
            </p>

            <form className="space-y-5" onSubmit={handleRegisterSubmit}>
              {/* Full Name Field */}
              <div>
                <label className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[20px] block mb-2">
                  Full Name <span className="text-[#3bb77e]">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-[50px] px-4 border border-[#ececec] rounded-[8px] font-['Lato',sans-serif] text-[14px] text-[#253d4e] focus:border-[#3bb77e] focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Username Field */}
              <div>
                <label className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[20px] block mb-2">
                  Username <span className="text-[#3bb77e]">*</span>
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-[50px] px-4 border border-[#ececec] rounded-[8px] font-['Lato',sans-serif] text-[14px] text-[#253d4e] focus:border-[#3bb77e] focus:outline-none transition-colors"
                  placeholder="Enter your username"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[20px] block mb-2">
                  Email address <span className="text-[#3bb77e]">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-[50px] px-4 border border-[#ececec] rounded-[8px] font-['Lato',sans-serif] text-[14px] text-[#253d4e] focus:border-[#3bb77e] focus:outline-none transition-colors"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="font-['Lato',sans-serif] text-[#253d4e] text-[13px] leading-[20px] block mb-2">
                  Password <span className="text-[#3bb77e]">*</span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-[50px] px-4 border border-[#ececec] rounded-[8px] font-['Lato',sans-serif] text-[14px] text-[#253d4e] focus:border-[#3bb77e] focus:outline-none transition-colors"
                  placeholder="Create a password"
                />
              </div>

              {/* User Type Radio Buttons */}
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="customer"
                    name="userType"
                    value="customer"
                    checked={userType === 'customer'}
                    onChange={(e) => setUserType(e.target.value)}
                    className="h-4 w-4 text-[#3bb77e] border-[#ececec] focus:ring-[#3bb77e] cursor-pointer"
                  />
                  <label
                    htmlFor="customer"
                    className="ml-3 font-['Lato',sans-serif] text-[#253d4e] text-[14px] cursor-pointer"
                  >
                    I am a customer
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="vendor"
                    name="userType"
                    value="vendor"
                    checked={userType === 'vendor'}
                    onChange={(e) => setUserType(e.target.value)}
                    className="h-4 w-4 text-[#3bb77e] border-[#ececec] focus:ring-[#3bb77e] cursor-pointer"
                  />
                  <label
                    htmlFor="vendor"
                    className="ml-3 font-['Lato',sans-serif] text-[#253d4e] text-[14px] cursor-pointer"
                  >
                    I am a vendor
                  </label>
                </div>
              </div>

              {/* Privacy Policy Text */}
              <div className="bg-[#f4f6fa] p-4 rounded-[8px]">
                <p className="font-['Lato',sans-serif] text-[#7e7e7e] text-[12px] leading-[20px]">
                  Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our{' '}
                  <a href="#" className="text-[#3bb77e] hover:underline">
                    privacy policy
                  </a>
                  .
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-[50px] bg-[#3bb77e] text-white font-['Quicksand',sans-serif] font-bold text-[16px] rounded-[8px] hover:bg-[#2fa56a] transition-colors"
              >
                Register
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
